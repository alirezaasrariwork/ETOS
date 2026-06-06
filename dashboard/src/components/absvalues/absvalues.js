
// شروع
// abs.js - نسخه کامل با هایلایت ناحیه و توضیحات

let triangleSvg = null;

// =============================================
// تعریف مختصات پلی‌گون‌ها
// =============================================
const polygons = {
    D1: [
        { x: 111.598, y: 393.071 },
        { x: 0.864,   y: 393.120 },
        { x: 189.490, y: 64.171  },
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
        { x: 209.164, y: 29.953  },
        { x: 190.186, y: 62.553  },
        { x: 280.946, y: 223.490 },
        { x: 246.807, y: 284.379 }
    ],

    T1: [
        { x: 211.213, y: 28.250 },   // PD (رأس)
        { x: 280.358, y: 135.82 }    // ابتدای خط
    ],

T2:  [
    { x: 280.358, y: 135.82 },   // ابتدای خط
    { x: 287.524, y: 145.591 },  // انتهای خط (پایان‌ترین نقطه Path_67)
    { x: 328.030, y: 207.674 },  // گوشه راست Path_67
    { x: 319.999, y: 221.562 },  // گوشه راست-پایین Path_67
    { x: 217.855, y: 16.074 }    // گوشه چپ Path_67
],

    T3: [
        { x: 370.782, y: 392.805 },
        { x: 300.182, y: 263.205 },
        { x: 330.000, y: 210.860 },
        { x: 445.812, y: 363.754 }
    ],

       PD: [
        { x: 211.213, y: 28.250 }   // فقط همین یک نقطه
    ]
};

// =============================================
// اطلاعات کامل نواحی (ترتیب tspans در SVG)
// =============================================
const zones = [
    { key: 'D1',  color: '#0096ff' },
    { key: 'D2',  color: '#ff0000' },
    { key: 'T1',  color: '#ff8c00' },
    { key: 'T2',  color: '#00cc00' },
    { key: 'T3',  color: '#00ffff' },
    { key: 'PD',  color: '#ff00ff' },
    { key: 'DT',  color: '#FEBD3B' }
];

// =============================================
// محاسبه Bounding Box
// =============================================
const polygonBounds = {};

function calculateBounds() {
    for (const key in polygons) {
        const poly = polygons[key];
        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;

        for (const pt of poly) {
            minX = Math.min(minX, pt.x);
            maxX = Math.max(maxX, pt.x);
            minY = Math.min(minY, pt.y);
            maxY = Math.max(maxY, pt.y);
        }

        polygonBounds[key] = { minX, maxX, minY, maxY };
    }
}

// =============================================
// بررسی داخل بودن نقطه
// =============================================
function isPointInPolygon(x, y, polygon) {
    let inside = false;
    const n = polygon.length;

    for (let i = 0, j = n - 1; i < n; j = i++) {
        const xi = polygon[i].x, yi = polygon[i].y;
        const xj = polygon[j].x, yj = polygon[j].y;

        const intersect = ((yi > y) !== (yj > y))
            && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);

        if (intersect) inside = !inside;
    }

    for (let i = 0, j = n - 1; i < n; j = i++) {
        const xi = polygon[i].x, yi = polygon[i].y;
        const xj = polygon[j].x, yj = polygon[j].y;

        if (xi === xj && xi === x
            && ((yi <= y && y <= yj) || (yj <= y && y <= yi))) return true;
        if (yi === yj && yi === y
            && ((xi <= x && x <= xj) || (xj <= x && x <= xi))) return true;
    }

    return inside;
}

// =============================================
// تولید نقطه تصادفی
// =============================================
function randomPointInPolygon(key) {
    const bounds = polygonBounds[key];
    let x, y;
    let attempts = 0;
    const maxAttempts = 100;
    const poly = polygons[key];

    if (poly.length === 1) {
        return { x: poly[0].x, y: poly[0].y };
    }

    do {
        x = bounds.minX + Math.random() * (bounds.maxX - bounds.minX);
        y = bounds.minY + Math.random() * (bounds.maxY - bounds.minY);
        attempts++;

        if (attempts > maxAttempts) {
            return {
                x: (bounds.minX + bounds.maxX) / 2,
                y: (bounds.minY + bounds.maxY) / 2
            };
        }
    } while (!isPointInPolygon(x, y, poly));



    return { x, y };
}

// =============================================
// تولید داده گازی بر اساس ناحیه
// =============================================
function generateGasData(zone) {
    const ranges = {
        D1:  { c2h2: [50, 100], ch4: [ 0, 30], c2h4: [ 0, 30] },
        D2:  { c2h2: [ 0, 25], ch4: [30, 100], c2h4: [ 0, 30] },
        DT:  { c2h2: [ 0, 40], ch4: [ 0, 100], c2h4: [ 0, 50] },
        T1: { c2h2: [0, 3],  ch4: [0, 15],  c2h4: [85, 100] },
        T2: { c2h2: [0, 8],  ch4: [15, 35], c2h4: [60, 85]  }, 
        T3:  { c2h2: [ 0, 15], ch4: [ 0, 40], c2h4: [30, 100] },
        PD: { c2h2: [0, 5],  ch4: [0, 5],   c2h4: [0, 5]  }
    };

    const r = ranges[zone] || ranges['D1'];

    const c2h2Pct = r.c2h2[0] + Math.random() * (r.c2h2[1] - r.c2h2[0]);
    const ch4Pct  = r.ch4[0]  + Math.random() * (r.ch4[1]  - r.ch4[0]);
    const c2h4Pct = Math.max(0, 100 - c2h2Pct - ch4Pct);

    return { c2h4Pct, ch4Pct, c2h2Pct };
}



// =============================================
// نمایش درصدها
// =============================================
function displayPercentages(c2h4Pct, ch4Pct, c2h2Pct) {
    const textElement = document.getElementById('_--_--_--');
    if (!textElement) return;

    const tspans = textElement.querySelectorAll('tspan');
    if (tspans.length < 3) return;

    tspans[0].textContent = c2h4Pct.toFixed(1) + '%';
    tspans[1].textContent = ch4Pct.toFixed(1)  + '%';
    tspans[2].textContent = c2h2Pct.toFixed(1) + '%';
}

// =============================================
// 🟡 هایلایت ناحیه و توضیحات
// =============================================
// =============================================
// 🟡 هایلایت ناحیه و توضیحات
// =============================================
function highlightZoneInfo(zoneKey) {
    // بازیابی عنصر نام‌های نواحی
    const nameElement = document.getElementById(
        '_--_D1_D2_T1_T2_T3_PD_DT'
    );

    // بازیابی عنصر توضیحات
    const descElement = document.getElementById(
        'Analysis_not_possible_Low_energy_discharge_High_energy_discharge_' +
        'Thermal_fauit_300_C_Thermal_fault_300-700_C_' +
        'Thermal_fault_700_C_Part_discharge_Thermal_electrical_fault_'
    );

    if (!nameElement || !descElement) {
        console.warn('⚠️ عناصر جدول کناری یافت نشدند.');
        return;
    }

    // پاکسازی هایلایت قبلی
    clearHighlight(nameElement);
    clearHighlight(descElement);

    const nameTspans  = nameElement.querySelectorAll('tspan');
    const descTspans  = descElement.querySelectorAll('tspan');
    const zoneIndex   = zones.findIndex(z => z.key === zoneKey);

    if (zoneIndex === -1) return;

    const color = zones[zoneIndex].color;

    // هایلایت نام ناحیه (zoneIndex + 1 چون tspan[0] = "--")
    if (nameTspans[zoneIndex + 1]) {
        const tspan = nameTspans[zoneIndex + 1];
        tspan.setAttribute('fill', '#ffffff');
        tspan.style.backgroundColor = color;
        tspan.style.padding = '4px 10px';
        tspan.style.borderRadius = '5px';
        tspan.style.fontSize = '20px';               // ← اضافه: فونت بزرگتر
        tspan.style.fontWeight = 'bold';   
        // ← اضافه: درخشش رنگی
        tspan.style.textShadow = `0 0 10px ${color}`;
        // ← اضافه: مستطیل سایه
        nameElement.insertBefore(createShadowBox(tspan, color), tspan);
    }

    // هایلایت توضیح متناظر (zoneIndex + 1 چون tspan[0] = "Analysis not possible")
    if (descTspans[zoneIndex + 1]) {
        const tspan = descTspans[zoneIndex + 1];
        tspan.setAttribute('fill', '#ffffff');
        tspan.style.backgroundColor = color;
        tspan.style.padding = '4px 10px';
        tspan.style.borderRadius = '5px';
        tspan.style.fontSize = '20px';               // ← اضافه: فونت بزرگتر
        tspan.style.fontWeight = 'bold';   
        // ← اضافه: درخشش رنگی
        tspan.style.textShadow = `0 0 10px ${color}`;
        // ← اضافه: مستطیل سایه
        descElement.insertBefore(createShadowBox(tspan, color), tspan);
    }
}

// =============================================
// ✅ مستطیل سایه زیر متن
// =============================================
function createShadowBox(tspan, color) {
    const bbox = tspan.getBBox();

    const rect = document.createElementNS(
        'http://www.w3.org/2000/svg', 'rect'
    );
    rect.setAttribute('class', 'shadowBox');
    rect.setAttribute('x', bbox.x - 12);
    rect.setAttribute('y', bbox.y - 8);
    rect.setAttribute('width',  bbox.width  + 24);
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
    // ← اضافه: حذف مستطیل‌های سایه
    element.querySelectorAll('.shadowBox').forEach(r => r.remove());

    const tspans = element.querySelectorAll('tspan');
    const defaultColor = '#082182';

    tspans.forEach(tspan => {
        tspan.setAttribute('fill', defaultColor);
        tspan.style.backgroundColor = 'transparent';
        tspan.style.padding = '0px';
        tspan.style.borderRadius = '0px';
        // ← اضافه: حذف درخشش
        tspan.style.textShadow = 'none';
        tspan.style.fontSize = '';      // برگشت به اندازه اصلی
        tspan.style.fontWeight = '';    // برگشت به وزن اصلی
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
    animateTransform.setAttribute(
        'from', `0 ${x.toFixed(2)} ${y.toFixed(2)}`
    );
    animateTransform.setAttribute(
        'to', `360 ${x.toFixed(2)} ${y.toFixed(2)}`
    );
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
// انتخاب رندوم ناحیه
// =============================================
function getRandomZone() {
    const index = Math.floor(Math.random() * zones.length);
    return zones[index];
}

// =============================================
// شروع شبیه‌سازی
// =============================================
function startSimulation() {
    setInterval(() => {
        const zone = getRandomZone();

        const { c2h4Pct, ch4Pct, c2h2Pct } = generateGasData(zone.key);

        displayPercentages(c2h4Pct, ch4Pct, c2h2Pct);

        highlightZoneInfo(zone.key);  // 🟡 هایلایت جدول کناری

        const { x, y } = randomPointInPolygon(zone.key);

        drawFaultPoint(x, y, zone.key, zone.color);

    }, 2000);

    // --- اجرای اولیه ---
    const initialZone = getRandomZone();
    const initialData = generateGasData(initialZone.key);

    displayPercentages(
        initialData.c2h4Pct,
        initialData.ch4Pct,
        initialData.c2h2Pct
    );

    highlightZoneInfo(initialZone.key);  // 🟡 هایلایت اولیه

    const { x, y } = randomPointInPolygon(initialZone.key);
    drawFaultPoint(x, y, initialZone.key, initialZone.color);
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
    calculateBounds();
    startSimulation();
}

// =============================================
// اجرا
// =============================================
document.addEventListener('DOMContentLoaded', init);