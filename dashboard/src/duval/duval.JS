document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const sidebar = document.querySelector('.sidebar');

    if (!menuItems.length) {
        console.warn('هیچ آیتم منویی یافت نشد.');
        return;
    }

    //    برای کلیک کردن روی home و رفتن به صفحه جدید 

    const handleMenuClick = (clickedItem) => {

        const itemName = clickedItem.querySelector('span')?.innerText || 'آیتم';
        console.log(`کاربر روی ${itemName} کلیک کرد.`);

        if (itemName === 'Home') {
            window.location.href = '../HOME/index.html';
        }
                if (itemName === 'Manual') {
            window.location.href = '../DGA_Manual/Dga_Manual.html';
        }

    };


    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {

            const link = item.querySelector('a');
            if (link && link.getAttribute('href') === '#') {
                e.preventDefault();
            }

            handleMenuClick(item);

            createRipple(e, item);
        });

        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateX(-5px)';
            item.style.transition = 'transform 0.2s ease';
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateX(0)';
        });
    });

});

// شروع
// abs.js - نسخه کامل با نمایش نقطه بر اساس ناحیه تشخیص داده شده

// =============================================
// متغیرهای سراسری
// =============================================
let triangleSvg = null;
let currentZoneKey = null;
let currentPercentages = { c2h4: 0, ch4: 0, c2h2: 0 };

// =============================================
// تعریف مختصات پلی‌گون‌ها (همان کد قبلی)
// =============================================
const polygons = {
    D1: [
        { x: 111.598, y: 393.071 },
        { x: 0.864, y: 393.120 },
        { x: 189.490, y: 64.171 },
        { x: 242.781, y: 193.219 }
    ],
    D2: [
        { x: 305.165, y: 393.000 },
        { x: 114.502, y: 393.128 },
        { x: 244.711, y: 164.169 },
        { x: 277.579, y: 222.238 },
        { x: 243.473, y: 282.549 }
    ],
    DT: [
        { x: 308.194, y: 392.806 },
        { x: 365.632, y: 392.806 },
        { x: 296.310, y: 262.932 },
        { x: 318.722, y: 223.407 },
        { x: 209.164, y: 29.953 },
        { x: 190.186, y: 62.553 },
        { x: 280.946, y: 223.490 },
        { x: 246.807, y: 284.379 }
    ],
    T1: [
        { x: 211.213, y: 28.250 },
        { x: 280.358, y: 135.82 }
    ],
    T2: [
        { x: 280.358, y: 135.82 },
        { x: 287.524, y: 145.591 },
        { x: 328.030, y: 207.674 },
        { x: 319.999, y: 221.562 },
        { x: 217.855, y: 16.074 }
    ],
    T3: [
        { x: 370.782, y: 392.805 },
        { x: 300.182, y: 263.205 },
        { x: 330.000, y: 210.860 },
        { x: 445.812, y: 363.754 }
    ],
    PD: [
        { x: 211.213, y: 28.250 }
    ]
};

// =============================================
// اطلاعات کامل نواحی
// =============================================
const zones = [
    { key: 'D1', color: '#0096ff' },
    { key: 'D2', color: '#ff0000' },
    { key: 'T1', color: '#ff8c00' },
    { key: 'T2', color: '#00cc00' },
    { key: 'T3', color: '#00ffff' },
    { key: 'PD', color: '#ff00ff' },
    { key: 'DT', color: '#FEBD3B' }
];

// =============================================
// محاسبه Bounding Box و مرکز هر ناحیه
// =============================================
const polygonBounds = {};
const polygonCenters = {};

function calculateGeometry() {
    for (const key in polygons) {
        const poly = polygons[key];
        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;
        let sumX = 0, sumY = 0;

        for (const pt of poly) {
            minX = Math.min(minX, pt.x);
            maxX = Math.max(maxX, pt.x);
            minY = Math.min(minY, pt.y);
            maxY = Math.max(maxY, pt.y);
            sumX += pt.x;
            sumY += pt.y;
        }

        polygonBounds[key] = { minX, maxX, minY, maxY };
        // محاسبه مرکز هندسی (Centroid)
        polygonCenters[key] = {
            x: sumX / poly.length,
            y: sumY / poly.length
        };
    }
}

// =============================================
// بررسی داخل بودن نقطه (برای اطمینان)
// =============================================
function isPointInPolygon(x, y, polygon) {
    let inside = false;
    const n = polygon.length;
    for (let i = 0, j = n - 1; i < n; j = i++) {
        const xi = polygon[i].x, yi = polygon[i].y;
        const xj = polygon[j].x, yj = polygon[j].y;
        const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
        if (intersect) inside = !inside;
    }
    return inside;
}

// =============================================
// استخراج ناحیه و درصدها از متن Duval
// =============================================
function parseDuvalText(text) {
    let zone = null;
    let percentages = { c2h4: 0, ch4: 0, c2h2: 0 };

    if (!text) return { zone, percentages };

    const zoneMatch = text.match(/Duval zone: ([A-Z0-9]+)/);
    if (zoneMatch && zoneMatch[1]) {
        zone = zoneMatch[1];
    }

    const pctMatch = text.match(/'c2h4':\s*([\d.]+).*?'ch4':\s*([\d.]+).*?'c2h2':\s*([\d.]+)/);
    if (pctMatch) {
        percentages.c2h4 = parseFloat(pctMatch[2]);
        percentages.ch4 = parseFloat(pctMatch[3]);
        percentages.c2h2 = parseFloat(pctMatch[1]);
    }

    return { zone, percentages };
}

// =============================================
// دریافت داده از API
// =============================================
const DGA_API_URL = 'http://localhost:8000/signal/dga';

async function fetchGasDataFromAPI() {
    try {
        const response = await fetch(DGA_API_URL);
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();
        const duvalText = data.suggestions?.Duval_based;

        if (!duvalText) {
            console.warn("متن Duval_based یافت نشد");
            return false;
        }

        const result = parseDuvalText(duvalText);
        if (result.zone) {
            currentZoneKey = result.zone;
            currentPercentages = result.percentages;
            console.log(`✅ ناحیه: ${currentZoneKey} | درصدها:`, currentPercentages);
            return true;
        }
        return false;
    } catch (error) {
        console.error("❌ خطا در دریافت داده:", error);
        return false;
    }
}

// =============================================
// نمایش درصدها
// =============================================
function displayPercentages() {
    const textElement = document.getElementById('_--_--_--');
    if (!textElement) return;
    const tspans = textElement.querySelectorAll('tspan');
    if (tspans.length < 3) return;
    tspans[0].textContent = currentPercentages.c2h4.toFixed(1) + '%';
    tspans[1].textContent = currentPercentages.ch4.toFixed(1) + '%';
    tspans[2].textContent = currentPercentages.c2h2.toFixed(1) + '%';
}

// =============================================
// 🟡 هایلایت ناحیه و توضیحات
// =============================================
function highlightZoneInfo(zoneKey) {
    const nameElement = document.getElementById('_--_D1_D2_T1_T2_T3_PD_DT');
    const descElement = document.getElementById(
        'Analysis_not_possible_Low_energy_discharge_High_energy_discharge_' +
        'Thermal_fauit_300_C_Thermal_fault_300-700_C_' +
        'Thermal_fault_700_C_Part_discharge_Thermal_electrical_fault_'
    );

    if (!nameElement || !descElement) {
        console.warn('⚠️ عناصر جدول کناری یافت نشدند.');
        return;
    }

    clearHighlight(nameElement);
    clearHighlight(descElement);

    const nameTspans = nameElement.querySelectorAll('tspan');
    const descTspans = descElement.querySelectorAll('tspan');
    const zoneIndex = zones.findIndex(z => z.key === zoneKey);

    if (zoneIndex === -1) return;

    const color = zones[zoneIndex].color;

    if (nameTspans[zoneIndex + 1]) {
        const tspan = nameTspans[zoneIndex + 1];
        tspan.setAttribute('fill', '#ffffff');
        tspan.style.backgroundColor = color;
        tspan.style.padding = '4px 10px';
        tspan.style.borderRadius = '5px';
        tspan.style.fontSize = '20px';
        tspan.style.fontWeight = 'bold';
        tspan.style.textShadow = `0 0 10px ${color}`;
        nameElement.insertBefore(createShadowBox(tspan, color), tspan);
    }

    if (descTspans[zoneIndex + 1]) {
        const tspan = descTspans[zoneIndex + 1];
        tspan.setAttribute('fill', '#ffffff');
        tspan.style.backgroundColor = color;
        tspan.style.padding = '4px 10px';
        tspan.style.borderRadius = '5px';
        tspan.style.fontSize = '20px';
        tspan.style.fontWeight = 'bold';
        tspan.style.textShadow = `0 0 10px ${color}`;
        descElement.insertBefore(createShadowBox(tspan, color), tspan);
    }
}

// =============================================
// ✅ مستطیل سایه زیر متن
// =============================================
function createShadowBox(tspan, color) {
    const bbox = tspan.getBBox();
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('class', 'shadowBox');
    rect.setAttribute('x', bbox.x - 12);
    rect.setAttribute('y', bbox.y - 8);
    rect.setAttribute('width', bbox.width + 24);
    rect.setAttribute('height', bbox.height + 16);
    rect.setAttribute('rx', '6');
    rect.setAttribute('fill', '#1B4AFE');
    rect.setAttribute('opacity', '0.9');
    return rect;
}

// =============================================
// پاکسازی هایلایت‌های قبلی
// =============================================
function clearHighlight(element) {
    element.querySelectorAll('.shadowBox').forEach(r => r.remove());
    const tspans = element.querySelectorAll('tspan');
    const defaultColor = '#082182';
    tspans.forEach(tspan => {
        tspan.setAttribute('fill', defaultColor);
        tspan.style.backgroundColor = 'transparent';
        tspan.style.padding = '0px';
        tspan.style.borderRadius = '0px';
        tspan.style.textShadow = 'none';
        tspan.style.fontSize = '';
        tspan.style.fontWeight = '';
    });
}

// =============================================
// رسم نقطه خطا با انیمیشن
// =============================================
function drawFaultPoint(x, y, zoneName, color) {
    if (!triangleSvg) return;

    const existing = document.getElementById('faultPoint');
    if (existing) existing.remove();

    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('id', 'faultPoint');
    group.style.opacity = '0';
    group.style.transition = 'opacity 0.4s ease-in-out';
    triangleSvg.appendChild(group);

    // --- Ring چرخشی ---
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    ring.setAttribute('cx', x.toFixed(2));
    ring.setAttribute('cy', y.toFixed(2));
    ring.setAttribute('r', '20');
    ring.setAttribute('fill', 'none');
    ring.setAttribute('stroke', color);
    ring.setAttribute('stroke-width', '2.5');
    ring.setAttribute('stroke-dasharray', '6,4');
    group.appendChild(ring);

    const animateTransform = document.createElementNS(
        'http://www.w3.org/2000/svg', 'animateTransform'
    );
    animateTransform.setAttribute('attributeName', 'transform');
    animateTransform.setAttribute('attributeType', 'XML');
    animateTransform.setAttribute('type', 'rotate');
    animateTransform.setAttribute('from', `0 ${x.toFixed(2)} ${y.toFixed(2)}`);
    animateTransform.setAttribute('to', `360 ${x.toFixed(2)} ${y.toFixed(2)}`);
    animateTransform.setAttribute('dur', '3s');
    animateTransform.setAttribute('repeatCount', 'indefinite');
    ring.appendChild(animateTransform);

    // --- دایره مرکزی ---
    const circle = document.createElementNS(
        'http://www.w3.org/2000/svg', 'circle'
    );
    circle.setAttribute('cx', x.toFixed(2));
    circle.setAttribute('cy', y.toFixed(2));
    circle.setAttribute('r', '10');
    circle.setAttribute('fill', color);
    circle.setAttribute('stroke', '#ffffff');
    circle.setAttribute('stroke-width', '2');
    group.appendChild(circle);

    // --- لیبل ---
    const label = document.createElementNS(
        'http://www.w3.org/2000/svg', 'text'
    );
    label.setAttribute('x', x.toFixed(2));
    label.setAttribute('y', (y - 28).toFixed(2));
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('font-size', '14');
    label.setAttribute('font-weight', 'bold');
    label.setAttribute('fill', '#ffffff');
    label.setAttribute('stroke', color);
    label.setAttribute('stroke-width', '0.4');
    label.textContent = zoneName;
    group.appendChild(label);

    requestAnimationFrame(() => {
        group.style.opacity = '1';
    });
}

// =============================================
// شروع شبیه‌سازی
// =============================================
async function startSimulation() {
    const runStep = async () => {
        const success = await fetchGasDataFromAPI();

        if (!success) {
            console.log("⏳ خطا در دریافت داده، تلاش مجدد...");
            return;
        }

        displayPercentages();

        if (currentZoneKey) {
            highlightZoneInfo(currentZoneKey);
        }

        // استفاده از مرکز ناحیه به جای نقطه تصادفی
        if (polygonCenters[currentZoneKey]) {
            const center = polygonCenters[currentZoneKey];
            
            const zoneInfo = zones.find(z => z.key === currentZoneKey);
            const color = zoneInfo ? zoneInfo.color : '#ffffff';
            
            drawFaultPoint(center.x, center.y, currentZoneKey, color);
        } else {
            console.warn(`⚠️ مرکز ناحیه "${currentZoneKey}" یافت نشد.`);
        }
    };

    await runStep();
    setInterval(runStep, 2000);
}

// =============================================
// پیدا کردن SVG و راه‌اندازی
// =============================================
function init() {
    const polygonGroup = document.getElementById('Polygon_20');
    triangleSvg = polygonGroup ? polygonGroup.closest('svg') : null;

    if (!triangleSvg) {
        console.error('❌ SVG پیدا نشد!');
        return;
    }

    console.log('✅ SVG پیدا شد');
    calculateGeometry(); // محاسبه مرزها و مرکزها
    startSimulation();
}

// =============================================
// اجرا
// =============================================
document.addEventListener('DOMContentLoaded', init);