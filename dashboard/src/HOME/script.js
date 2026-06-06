document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const sidebar = document.querySelector('.sidebar');
  
    if (!menuItems.length) {
        console.warn('هیچ آیتم منویی یافت نشد.');
        return;
    }
  
  
    const handleMenuClick = (clickedItem) => {
  
        const itemName = clickedItem.querySelector('span')?.innerText || 'آیتم';
        console.log(`کاربر روی ${itemName} کلیک کرد.`);
  
        if (itemName === 'Home') {
            window.location.href = '../HOME/index.html';
            //navigateTo('../home/index.html');
        }
        if (itemName === 'Manual') {
            window.location.href = '../DGA_Manual/Dga_Manual.html';
        }
        if (itemName === 'Recorder') {
            window.location.href = '../History/history.html';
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


/*
const postData = {
  userId: 101,
  title: 'My New Post',
  body: 'This is the content of my new post.',
  timestamp: new Date().toISOString() // Example of dynamic data
};
 const response = await fetch(url, {
      method: 'POST', // Specify the method
      headers: {
        'Content-Type': 'application/json' // Indicate that we're sending JSON
        // 'Authorization': 'Bearer YOUR_API_TOKEN' // Uncomment and replace if auth is needed
      },
      body: JSON.stringify(data) // Convert the JavaScript object to a JSON string
    });
*/
//////////////////////////////////////////////////////////////////////////////////////////////////
// ==================== اولین دماسنج ======================
  
const fillPath = document.getElementById('Union_28');
  
function getColor(temp) {
    if (temp <= 28) return '#4ab0ff';   // آبی
    if (temp <= 50) return '#ffe55c';   // زرد
    if (temp <= 90) return '#ffa53c';   // نارنجی
    return '#ff3b3b';                    // قرمز
}
  
async function updateTemp() {
    let temp = 0; // مقدار پیش‌فرض
  
    try {
        const API_URL1 = 'http://localhost:8000/signal/a'; // ← آدرس API خودت را بگذار
        const response = await fetch(API_URL1);
  
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
  
        temp = parseFloat(data.value);
    } catch (error) {
        console.warn('خطا در دریافت دما از API:', error);
    }
  
    const displayTemp = temp;                    // دمای واقعی برای نمایش
    const clampedTemp = Math.max(temp, 0);       // برای محاسبات و رنگ
  
    // تغییر رنگ
    fillPath.setAttribute('fill', getColor(clampedTemp));
  
    // ====================== پارامترهای جدید ======================
    const maxTemp = 120;        // مناسب دماهای بالا
    
    // --- تغییرات برای وسط چین کردن ---
    // ظرف دماسنج از X=1 تا X=27 است (عرض کل 26 پیکسل).
    // مرکز آن X=14 است.
    // عرض میله را 12 پیکسل در نظر می‌گیریم تا در وسط 26 پیکسلی جا شود.
    // 14 - (12/2) = 8. یعنی میله از X=8 شروع می‌شود.
    const width = 12;           // عرض میله آبی (کمی کمتر از ظرف برای فاصله از دیواره‌ها)
    const radius = 6;           // شعاع گردی (نصف عرض میله)
    const maxHeight = 88.821;
    const minHeight = 5;
    const verticalOffset = 15;

    // نقطه شروع X برای وسط چین شدن
    // مرکز ظرف = 13 (نصف 26). میله 12 پیکسل است. پس شروع از 13 - 6 = 7
    const startX = 0.3; 
    
    // نسبت امن
    const ratio = Math.min(clampedTemp / maxTemp, 1);
    const height = minHeight + (ratio * (maxHeight - minHeight));
    
    const bottomY = maxHeight + verticalOffset;
    const topY = maxHeight - height;
  
    // ====================== رسم میله وسط چین ======================
    // تمام مختصات X با startX جمع می‌شوند تا به سمت چپ جابجا شوند و وسط قرار گیرند
    const d = `M${startX},${topY}
               L${startX},${bottomY - radius}
               A${radius},${radius} 100 0 0 ${startX + radius},${bottomY}
               A${radius},${radius} 0 0 0 ${startX + width},${bottomY - radius}
               L${startX + width},${topY} Z`;
               
    fillPath.setAttribute('d', d);

    const tempDisplay = document.getElementById('temp-display');
    if (tempDisplay) {
        tempDisplay.textContent = displayTemp.toFixed(1) + '°C';
    }
}
  
// ساخت المان متن
function setupTempDisplay() {
    if (!document.getElementById('temp-display')) {
        const svg = document.querySelector('svg');
        if (svg) {
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('id', 'temp-display');
            text.setAttribute('x', '52');
            text.setAttribute('y', '243');
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', '#333');
            text.setAttribute('font-size', '14');
            text.setAttribute('font-weight', 'bold');
            svg.appendChild(text);
        }
    }
}
  
// ====================== اجرا ======================
setupTempDisplay();
updateTemp();
setInterval(updateTemp, 2000);
// =====================================================================================================

// ====================== دماسنج دوم ======================

const fillPath2 = document.getElementById('Union_28_2');

function getColor2(temp) {
    if (temp <= 28) return '#4ab0ff';   // آبی
    if (temp <= 50) return '#ffe55c';   // زرد
    if (temp <= 90) return '#ffa53c';   // نارنجی
    return '#ff3b3b';                    // قرمز
}

const API_URL2 = 'http://localhost:8000/signal/b';   // ← آدرس API خودت را بگذار

async function updateTemp2() 

{
    try {
        const response = await fetch(API_URL2);
        if (!response.ok) throw new Error('خطا');

        const data = await response.json();
        //console.log('داده دماسنج دوم:', data);

        let temp = parseFloat(data.value);
        
        const displayTemp = temp;                    // دمای واقعی برای نمایش
        const clampedTemp = Math.max(temp, 0);       // برای محاسبات و رنگ

        // تغییر رنگ
        fillPath2.setAttribute('fill', getColor2(clampedTemp));

        // ====================== تنظیمات جدید ======================
        const maxTemp = 120;        // مناسب برای دماهای بالا (تا ۷۰۰+)
        const width = 10;
        const radius = 4;
        const maxHeight = 63.19;
        const minHeight = 5;
        
        // نسبت امن (میله از محدوده خارج نشود)
        const ratio = Math.min(clampedTemp / maxTemp, 1);
        const height = minHeight + (ratio * (maxHeight - minHeight));
        
        const bottomY = maxHeight;
        const topY = maxHeight - height;
        
        const d = `M0,${topY} 
                   L0,${bottomY - radius} 
                   A${radius},${radius} 0 0 0 ${radius},${bottomY} 
                   A${radius},${radius} 0 0 0 ${width},${bottomY - radius} 
                   L${width},${topY} Z`;
        
        fillPath2.setAttribute('d', d);
        fillPath2.setAttribute('transform', 'translate(5.4, 48)');

        // نمایش دمای واقعی (حتی ۷۰۰ یا بیشتر)
        const tempDisplay2 = document.getElementById('temp-display-2');
        if (tempDisplay2) {
            tempDisplay2.textContent = displayTemp.toFixed(1) + '°C';
        }

    } catch (error) {
        console.error('خطا در دریافت دما (دماسنج دوم):', error);
    }
}

// ====================== راه‌اندازی ======================
updateTemp2();
setInterval(updateTemp2, 2000);

function setupTempDisplay2() {
    const rect157 = document.getElementById('Rectangle_157');
    
    if (!document.getElementById('temp-display-2') && rect157) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('id', 'temp-display-2');
        text.setAttribute('x', '30');
        text.setAttribute('y', '16');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '12');
        text.setAttribute('fill', '#333');
        text.setAttribute('font-weight', 'bold');
        rect157.appendChild(text);
    }
}
setupTempDisplay2();

// ===================================================================================================

// دماسنج سوم
// ====================== دماسنج سوم - ترانسفورماتور قدرت ======================

const fillPath3 = document.getElementById('Union_28-2');

function getColor3(temp) {
    if (temp <= 28) return '#4ab0ff';   // آبی
    if (temp <= 50) return '#ffe55c';   // زرد
    if (temp <= 90) return '#ffa53c';   // نارنجی
    return '#ff3b3b';                    // قرمز
}

const API_URL3 = 'http://localhost:8000/signal/c';   // ← آدرس API خودت را بگذار

async function updateTemp3() {
    try {
        const response = await fetch(API_URL3);
        if (!response.ok) throw new Error('خطا در دریافت داده');

        const data = await response.json();
        console.log('داده دماسنج سوم:', data);

        // دریافت دما
        let temp = parseFloat(data.value);
        
        const displayTemp = temp;           // دمای واقعی برای نمایش
        temp = parseFloat(temp.toFixed(1)); // برای محاسبات

        // تغییر رنگ
        fillPath3.setAttribute('fill', getColor3(temp));

        // ====================== پارامترهای جدید ======================
        const maxTemp = 120;      // حداکثر مقیاس دماسنج
        const width = 10.16;
        const radius = 5;
        const maxHeight = 63.076;
        const minHeight = 5;
        
        // محاسبه ارتفاع

        const ratio = Math.min(Math.max(temp, 0) / maxTemp, 1);
        const height = minHeight + (ratio * (maxHeight - minHeight));
        
        const bottomY = maxHeight;
        const topY = maxHeight - height;
        
        // مسیر SVG
        const d = `M0,${topY} 
                   L0,${bottomY - radius} 
                   A${radius},${radius} 0 0 0 ${radius},${bottomY} 
                   A${radius},${radius} 0 0 0 ${width},${bottomY - radius} 
                   L${width},${topY} 
                   Z`;
        
        fillPath3.setAttribute('d', d);
        fillPath3.setAttribute('transform', 'translate(465.5, 288)');

        // نمایش دمای واقعی (بدون محدودیت)
        const tempDisplay3 = document.getElementById('temp-display-3');
        if (tempDisplay3) {
            tempDisplay3.textContent = displayTemp.toFixed(1) + '°C';
        }

    } catch (error) {
        console.error('خطا در دریافت دما (دماسنج سوم):', error);
    }
}

// ====================== راه‌اندازی ======================
updateTemp3();
setInterval(updateTemp3, 2000);

// ساخت متن (اگر وجود نداشته باشد)
function setupTempDisplay3() {
    const rect162 = document.querySelector('#doshbord1 svg g#Rectangle_162 rect[width="60"][height="23"]');
    
    if (!document.getElementById('temp-display-3') && rect162) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('id', 'temp-display-3');
        text.setAttribute('x', '30');
        text.setAttribute('y', '14');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('font-size', '11');
        text.setAttribute('fill', '#333');
        text.setAttribute('font-weight', 'bold');
        rect162.parentNode.appendChild(text);
    }
}
setupTempDisplay3();


// ======================================================================================================
// دماسنج چهارم
// ====================== دماسنج چهارم - ترانسفورماتور ======================
// ====================== دماسنج چهارم - نسخه نهایی ======================

const fillPath4 = document.getElementById('Union_26');

function getColor4(temp) {
    if (temp <= 28) return '#4ab0ff';   // آبی
    if (temp <= 50) return '#ffe55c';   // زرد
    if (temp <= 90) return '#ffa53c';   // نارنجی
    return '#ff3b3b';                    // قرمز
}

const API_URL4 = 'http://localhost:8000/signal/e';

async function updateTemp4() {
    try {
        const response = await fetch(API_URL4);
        if (!response.ok) throw new Error();

        const data = await response.json();
        let temp = parseFloat(data.value);
        
        const displayTemp = temp;                    // دمای واقعی برای نمایش
        const clampedTemp = Math.max(temp, 0);       // فقط برای محاسبات

        // تغییر رنگ
        fillPath4.setAttribute('fill', getColor4(clampedTemp));

        // ====================== تنظیمات نمایش ======================
        const maxTemp = 120;        // ← این را می‌توانی تغییر دهی (700 یا 800)
        const width = 10;
        const radius = 6;
        const maxHeight = 63;
        const minHeight = 3;
        
        // نسبت را حداکثر ۱ نگه دار (جلوگیری از خروج میله)
        const ratio = Math.min(clampedTemp / maxTemp, 1);
        const height = minHeight + (ratio * (maxHeight - minHeight));
        
        // ساخت مسیر SVG
        const d = `M0,${maxHeight - height} 
                   L0,${maxHeight - radius} 
                   A${radius},${radius} 0 0 0 ${radius},${maxHeight} 
                   A${radius},${radius} 0 0 0 ${width},${maxHeight - radius} 
                   L${width},${maxHeight - height} Z`;
        
        fillPath4.setAttribute('d', d);
        fillPath4.setAttribute('transform', 'translate(222.5, 295)');

        // نمایش دمای واقعی (حتی ۷۰۰ یا بیشتر)
        const tempDisplay4 = document.getElementById('temp-display-4');
        if (tempDisplay4) {
            tempDisplay4.textContent = displayTemp.toFixed(1) + '°C';
        }

    } catch (error) {
        console.error('خطا دماسنج ۴:', error);
    }
}

updateTemp4();
setInterval(updateTemp4, 2000);
////////////////////////////////////////////////////////////////////////////////
// گیج سرعت
const needle = document.getElementById('needle');
const valueBox = document.getElementById('valueBox');

const API_URL_SPEED = 'http://localhost:8000/signal/f';   // ← آدرس API گیج سرعت را اینجا بگذار

async function updateSpeedometer() {
    let speed = 0;   // مقدار پیش‌فرض در صورت خطا (می‌تونی تغییر بدی)

    try {
        const response = await fetch(API_URL_SPEED);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        
        // اینجا فیلدهایی که API برمی‌گرداند رو تنظیم کن:
        speed = data.value;

        // محدود کردن مقدار بین 0 تا 106
        speed = Math.min(Math.max(speed, 0), 106);

    } catch (error) {
        console.error('خطا در دریافت داده گیج سرعت:', error);
        // speed همان مقدار پیش‌فرض (45) باقی می‌ماند
        // یا می‌تونی رندوم بذاری برای تست: speed = Math.floor(Math.random() * 106);
    }

    // ================== اعمال تغییرات به عقربه ==================
    const maxSpeed = 106;
    const angle = -90 + (speed / maxSpeed) * 180;
    
    const moveX = 72;
    const moveY = 85;
    
    if (needle) {
        needle.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${angle}deg)`;
    }
    
    if (valueBox) {
        valueBox.textContent = speed.toFixed(3) + "MVA";
    }
}

// اجرای اولیه و تکرار
updateSpeedometer();
setInterval(updateSpeedometer, 2000);


// ==============================================================================================


// ====================== فن با API + ظاهر مرتب در حالت OFF ======================

const rotationOrder = [
    { id: 'Path_104', angleOffset: 0 },
    { id: 'Path_105', angleOffset: 51.4 },
    { id: 'Path_106', angleOffset: 102.8 },
    { id: 'Path_110', angleOffset: 154.2 },
    { id: 'Path_109', angleOffset: 205.6 },
    { id: 'Path_108', angleOffset: 257.0 },
    { id: 'Path_107', angleOffset: 308.4 }
];

const center = { x: 59.789, y: 290 };
const radius = 30;

let currentRotation = 0;
let fanInterval = null;
let isFanOn = false;

// ====================== چرخش فن ======================
function startFanRotation() {
    if (fanInterval) return;

    fanInterval = setInterval(() => {
        currentRotation = (currentRotation + 1.8) % 360;

        rotationOrder.forEach(posDef => {
            const element = document.getElementById(posDef.id);
            if (!element) return;

            const finalAngle = posDef.angleOffset + currentRotation;
            const x = center.x + radius * Math.cos(finalAngle * Math.PI / 180);
            const y = center.y + radius * Math.sin(finalAngle * Math.PI / 180);
            const elementRotation = finalAngle + 90;

            element.setAttribute('transform', 
                `translate(${x} ${y}) rotate(${elementRotation})`
            );
        });
    }, 30);
}

// ====================== توقف + تنظیم موقعیت زیبا ======================
function stopFanRotation() {
    if (fanInterval) {
        clearInterval(fanInterval);
        fanInterval = null;
    }

    // تنظیم پره‌ها در موقعیت اولیه و مرتب (زاویه ۰)
    currentRotation = 0;
    rotationOrder.forEach(posDef => {
        const element = document.getElementById(posDef.id);
        if (!element) return;

        const finalAngle = posDef.angleOffset + 0;
        const x = center.x + radius * Math.cos(finalAngle * Math.PI / 180);
        const y = center.y + radius * Math.sin(finalAngle * Math.PI / 180);
        const elementRotation = finalAngle + 90;

        element.setAttribute('transform', 
            `translate(${x} ${y}) rotate(${elementRotation})`
        );
    });
}

// ====================== متن فن ======================
const TEXT_ID = 'text-in-rect-145';
const RECT_ID = 'Rectangle_145';

function initializeFanText() {
    const container = document.getElementById(RECT_ID);
    if (!container) {
        console.error(`Element with id '${RECT_ID}' not found!`);
        return;
    }

    let textElement = document.getElementById(TEXT_ID);
    if (!textElement) {
        textElement = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        textElement.setAttribute('id', TEXT_ID);
        textElement.setAttribute('x', '29.5');
        textElement.setAttribute('y', '15');
        textElement.setAttribute('text-anchor', 'middle');
        textElement.setAttribute('font-size', '11');
        textElement.setAttribute('font-weight', 'bold');
        container.appendChild(textElement);
    }
}

function updateFanText() {
    const textElement = document.getElementById(TEXT_ID);
    if (!textElement) return;

    if (isFanOn) {
        textElement.textContent = "ON";
        textElement.setAttribute('fill', '#00cc00');
    } else {
        textElement.textContent = "OFF";
        textElement.setAttribute('fill', '#ff4444');
    }
}

// ====================== API ======================
const FAN_API_URL = 'http://localhost:8000/signal/d';   // ← آدرس API فن

async function updateFanFromAPI() {
    try {
        const response = await fetch(FAN_API_URL);
        if (!response.ok) throw new Error();

        const data = await response.json();
        isFanOn = data.value > 20;

    } catch (error) {
        console.warn('خطا در دریافت وضعیت فن → OFF', error);
        isFanOn = false;
    }

    if (isFanOn) {
        startFanRotation();
    } else {
        stopFanRotation();
    }

    updateFanText();
}

// ====================== راه‌اندازی ======================
initializeFanText();
updateFanFromAPI();           // اولین بار
setInterval(updateFanFromAPI, 2000);
// ===================================================================================================
// ====================== تنظیمات بوشینگ‌ها ======================
// در اینجا آدرس دقیق API برای هر سیگنال را وارد می‌کنیم
const bushings = [
    { 
        id: 1, 
        currentRect: 'Rectangle_190', 
        tempRect: 'Rectangle_191', // المان نمایش دما
        currentX: 34, 
        tempX: 34, 
        y: 14,
        currentUrl: 'http://localhost:8000/signal/g', // آدرس سیگنال g
        tempUrl: 'http://localhost:8000/signal/j'     // آدرس سیگنال j
    },
    { 
        id: 2, 
        currentRect: 'Rectangle_192', 
        tempRect: 'Rectangle_193', 
        currentX: 33, 
        tempX: 33, 
        y: 14,
        currentUrl: 'http://localhost:8000/signal/h', // آدرس سیگنال h
        tempUrl: 'http://localhost:8000/signal/k'     // آدرس سیگنال k
    },
    { 
        id: 3, 
        currentRect: 'Rectangle_194', 
        tempRect: 'Rectangle_195', 
        currentX: 32.5, 
        tempX: 32.5, 
        y: 14,
        currentUrl: 'http://localhost:8000/signal/i', // آدرس سیگنال i
        tempUrl: 'http://localhost:8000/signal/l'     // آدرس سیگنال l
    }
];

// ====================== ساخت المان‌های متن ======================
function setupBushing(b) {
    const currRect = document.getElementById(b.currentRect);
    const tempRect = document.getElementById(b.tempRect);

    if (!currRect || !tempRect) {
        console.warn(`Bushing ${b.id} rectangles not found!`);
        return;
    }

    // متن جریان (Current)
    if (!document.getElementById(`curr-${b.id}`)) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('id', `curr-${b.id}`);
        text.setAttribute('x', b.currentX);
        text.setAttribute('y', b.y);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('font-size', '14');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('fill', '#1e40af'); // رنگ آبی برای جریان
        currRect.appendChild(text);
    }

    // متن دما (Temperature)
    if (!document.getElementById(`temp-${b.id}`)) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('id', `temp-${b.id}`);
        text.setAttribute('x', b.tempX);
        text.setAttribute('y', b.y);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('font-size', '14');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('fill', '#dc2626'); // رنگ قرمز برای دما
        tempRect.appendChild(text);
    }
}

// ====================== آپدیت نمایش ======================
function updateBushingUI(id, current, temperature) {
    const currEl = document.getElementById(`curr-${id}`);
    const tempEl = document.getElementById(`temp-${id}`);
    
    if (currEl) currEl.textContent = `${current} A`;
    if (tempEl) tempEl.textContent = `${temperature} °C`;
}

// ====================== دریافت داده از API ======================
async function fetchAllBushingsData() {
    try {
        const promises = bushings.map(async (b) => {
            // 1. دریافت جریان
            try {
                const resCurrent = await fetch(b.currentUrl);
                if (!resCurrent.ok) throw new Error(`Current fetch failed for ${b.id}`);
                const dataCurrent = await resCurrent.json();
                // فرض می‌کنیم خروجی JSON به صورت { value: 12.5 } یا مستقیما عدد است.
                // اگر خروجی مستقیما عدد است، خط زیر را به dataCurrent تبدیل کنید.
                const currentVal = parseFloat(dataCurrent.value); 

                // 2. دریافت دما
                const resTemp = await fetch(b.tempUrl);
                if (!resTemp.ok) throw new Error(`Temp fetch failed for ${b.id}`);
                const dataTemp = await resTemp.json();
                const tempVal = parseFloat(dataTemp.value);

                // 3. آپدیت UI
                updateBushingUI(b.id, currentVal.toFixed(1), tempVal.toFixed(1));

            } catch (err) {
                console.error(`Error fetching data for Bushing ${b.id}:`, err);
            }
        });
        await Promise.all(promises);
    } catch (error) {
        console.error("Error fetching bushings data:", error);
    }
}

// ====================== راه‌اندازی ======================
function initBushings() {
    bushings.forEach(b => setupBushing(b));
    fetchAllBushingsData();
    // به‌روزرسانی هر ۲ ثانیه
    setInterval(fetchAllBushingsData, 2000);
}

// اجرا
initBushings();