
// دماسنج دوم
const fillPath2 = document.getElementById('Union_28_2');

function getColor2(temp) {
    if (temp <= 10) return '#4ab0ff';  // آبی
    if (temp <= 20) return '#ffe55c';   // زرد
    if (temp <= 30) return '#ffa53c';   // نارنجی
    return '#ff3b3b';                    // قرمز
}

function updateTemp2() {
    const temp = Math.floor(Math.random() * 45);
    
    // تغییر رنگ
    fillPath2.setAttribute('fill', getColor2(temp));
    
    // پارامترها
    const maxTemp = 45;
    const width = 10;
    const radius = 5;
    const maxHeight = 63.19;
    const minHeight = 5;
    
    // محاسبه ارتفاع
    const ratio = temp / maxTemp;
    const height = minHeight + (ratio * (maxHeight - minHeight));
    
    const bottomY = maxHeight;
    const topY = maxHeight - height;
    
    // مسیر: بالا صاف، پایین گرد
    const d = `M0,${topY} 
               L0,${bottomY - radius} 
               A${radius},${radius} 0 0 0 ${radius},${bottomY} 
               A${radius},${radius} 0 0 0 ${width},${bottomY - radius} 
               L${width},${topY} 
               Z`;
    
    fillPath2.setAttribute('d', d);
    
    fillPath2.setAttribute('transform', 'translate(5.4, 48)');

    // متن دما (اگه المان جدا داری)
    const tempDisplay2 = document.getElementById('temp-display-2');
    if (tempDisplay2) {
        tempDisplay2.textContent = temp + '°C';
    }
}

// اجرا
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
        text.textContent = '0°C';
        rect157.appendChild(text);
    }
}

setupTempDisplay2();


// دماسنج سوم
const fillPath3 = document.getElementById('Union_28-2');

function getColor3(temp) {
    if (temp <= 10) return '#4ab0ff';  // آبی
    if (temp <= 20) return '#ffe55c';   // زرد
    if (temp <= 30) return '#ffa53c';   // نارنجی
    return '#ff3b3b';                    // قرمز
}

function updateTemp3() {
    const temp = Math.floor(Math.random() * 45);
    
    // تغییر رنگ
    fillPath3.setAttribute('fill', getColor3(temp));
    
    // پارامترها (از مسیر HTML برداشتم)
    const maxTemp = 45;
    const width = 10.16;      // عرض (8.32 + 3.84)
    const radius = 5;       // شعاع گردی پایین
    const maxHeight = 63.076; // ارتفاع ماکزیمم
    const minHeight = 5;      // حداقل ارتفاع
    
    // محاسبه ارتفاع
    const ratio = temp / maxTemp;
    const height = minHeight + (ratio * (maxHeight - minHeight));
    
    const bottomY = maxHeight;
    const topY = maxHeight - height;
    
    // مسیر: بالا صاف، پایین گرد
    const d = `M0,${topY} 
               L0,${bottomY - radius} 
               A${radius},${radius} 0 0 0 ${radius},${bottomY} 
               A${radius},${radius} 0 0 0 ${width},${bottomY - radius} 
               L${width},${topY} 
               Z`;
    
    fillPath3.setAttribute('d', d);
    fillPath3.setAttribute('transform', 'translate(465.5, 288)');

    // متن دما
    const tempDisplay3 = document.getElementById('temp-display-3');
    if (tempDisplay3) {
        tempDisplay3.textContent = temp + '°C';
    }
}

// اجرا
updateTemp3();
setInterval(updateTemp3, 2000);


// ساخت متن برای دماسنج ۳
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
        text.textContent = '0°C';
        
        rect162.parentNode.appendChild(text);
    }
}

setupTempDisplay3();


// دماسنج چهارم
const fillPath4 = document.getElementById('Union_26');

function getColor4(temp) {
    if (temp <= 10) return '#4ab0ff';  // آبی
    if (temp <= 20) return '#ffe55c';   // زرد
    if (temp <= 30) return '#ffa53c';   // نارنجی
    return '#ff3b3b';                    // قرمز
}

function updateTemp4() {
    const temp = Math.floor(Math.random() * 45);
    
    // تغییر رنگ
    fillPath4.setAttribute('fill', getColor4(temp));
    
    // پارامترها
    const maxTemp = 45;
    const width = 10;
    const radius = 6;
    const maxHeight = 63;
    const minHeight = 3;
    
    // محاسبه ارتفاع
    const ratio = temp / maxTemp;
    const height = minHeight + (ratio * (maxHeight - minHeight));
    
    const bottomY = maxHeight;
    const topY = maxHeight - height;
    
    // مسیر: بالا صاف، پایین گرد
    const d = `M0,${topY} 
               L0,${bottomY - radius} 
               A${radius},${radius} 0 0 0 ${radius},${bottomY} 
               A${radius},${radius} 0 0 0 ${width},${bottomY - radius} 
               L${width},${topY} 
               Z`;
    
    fillPath4.setAttribute('d', d);
    fillPath4.setAttribute('transform', 'translate(222.5, 295)');

    // متن دما
    const tempDisplay4 = document.getElementById('temp-display-4');
    if (tempDisplay4) {
        tempDisplay4.textContent = temp + '°C';
    }
}

// اجرا
updateTemp4();
setInterval(updateTemp4, 2000);

// ساخت متن برای دماسنج ۴
function setupTempDisplay4() {
    const rect = document.querySelector('rect[width="61"][height="22"]');
    
    if (!document.getElementById('temp-display-4') && rect) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('id', 'temp-display-4');
        text.setAttribute('x', '30.5');
        text.setAttribute('y', '15');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '11');
        text.setAttribute('fill', '#333');
        text.setAttribute('font-weight', 'bold');
        text.textContent = '0°C';
        
        rect.parentNode.appendChild(text);
    }
}

// فراخوانی
setupTempDisplay4();


// حرکت فن 
function rotateFan() {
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

    function spin() {
        currentRotation = (currentRotation + 1) % 360; 

        rotationOrder.forEach(posDef => {
            const element = document.getElementById(posDef.id);
            if (!element) return;

            const finalAngle = posDef.angleOffset + currentRotation;
            const x = center.x + radius * Math.cos(finalAngle * Math.PI / 180);
            const y = center.y + radius * Math.sin(finalAngle * Math.PI / 180);
            let elementRotation = finalAngle + 90; 

            element.setAttribute(
                'transform',
                `translate(${x} ${y}) rotate(${elementRotation})`
            );
        });
    }

    setInterval(spin, 30); 
}

rotateFan();



// تکست فن

// شناسه عنصر متنی که ایجاد یا به‌روز می‌شود
const TEXT_ID = 'text-in-rect-145';
// شناسه کانتینر مستطیلی که متن در آن قرار می‌گیرد
const RECT_ID = 'Rectangle_145';

// شاخص وضعیت فعلی فن (برای انتخاب از آرایه states)
let currentStateIndex = 0;
// آرایه‌ای از وضعیت‌های ممکن فن (مثلاً سرعت یا حالت)
const states = ['0/1', '0/2', '0/3', '0/4'];

// تابع برای راه‌اندازی اولیه عنصر متن در مستطیل
function initializeFanText() {
    // پیدا کردن کانتینر مستطیل با استفاده از شناسه آن
    const container = document.getElementById(RECT_ID);
    // اگر کانتینر پیدا نشد، خطا نمایش بده و خارج شو
    if (!container) {
        console.error(`Element with id '${RECT_ID}' not found!`);
        return;
    }

    // اگر عنصر متن با شناسه TEXT_ID از قبل وجود نداشت، آن را ایجاد کن
    if (!document.getElementById(TEXT_ID)) {
        // ایجاد یک عنصر SVG 'text' جدید
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');

        // تنظیم ویژگی‌های شناسه و موقعیت متن
        text.setAttribute('id', TEXT_ID);
        text.setAttribute('x', '29.5'); // موقعیت افقی
        text.setAttribute('y', '15');  // موقعیت عمودی
        // تنظیم تراز متن به وسط (برای افقی)
        text.setAttribute('text-anchor', 'middle');
        // تنظیم اندازه فونت
        text.setAttribute('font-size', '11');
        // تنظیم رنگ متن
        text.setAttribute('fill', '#333');
        // تنظیم ضخامت فونت
        text.setAttribute('font-weight', 'bold');

        // تنظیم متن اولیه عنصر با اولین وضعیت موجود در آرایه states
        text.textContent = states[currentStateIndex];
        // اضافه کردن عنصر متن به داخل کانتینر مستطیل
        container.appendChild(text);
    }
}

// تابع برای به‌روزرسانی تصادفی متن وضعیت فن
function updateFanText() {
    // پیدا کردن عنصر متن
    const textElement = document.getElementById(TEXT_ID);
    // اگر عنصر متن وجود نداشت، کاری نکن
    if (!textElement) return;

    // انتخاب یک شاخص تصادفی جدید از آرایه states
    let nextIndex = Math.floor(Math.random() * states.length);

    // اگر بیش از یک وضعیت وجود داشته باشد، اطمینان حاصل کن که وضعیت جدید با وضعیت فعلی متفاوت است
    if (states.length > 1) {
        // تا زمانی که شاخص جدید با شاخص فعلی یکی است، شاخص جدید دیگری انتخاب کن
        while (nextIndex === currentStateIndex) {
            nextIndex = Math.floor(Math.random() * states.length);
        }
    }
    // به‌روزرسانی شاخص وضعیت فعلی
    currentStateIndex = nextIndex;
    // به‌روزرسانی محتوای متنی عنصر با وضعیت جدید
    textElement.textContent = states[currentStateIndex];
}




// بوشینگ
// فراخوانی تابع برای ایجاد عنصر متن در صورت عدم وجود
initializeFanText();

setInterval(updateFanText, 1000);

// --- تابع برای راه‌اندازی نمایش جریان ---
function setupCurrent() {
    const rect = document.getElementById('Rectangle_190');
    if (!rect) {
        console.error("Element with id 'Rectangle_190' not found!");
        return;
    }

    // اگر عنصر متن از قبل وجود ندارد، آن را ایجاد کن
    if (!document.getElementById('current-text')) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('id', 'current-text');
        text.setAttribute('x', '34PX');
        text.setAttribute('y', '14PX');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('font-size', '14');
        text.setAttribute('fill', '#333');
        text.setAttribute('font-weight', 'bold');
        rect.appendChild(text); // ابتدا متن را اضافه کن تا در setInterval قابل دسترسی باشد
    }
    // عدد تصادفی را در هر بار فراخوانی (حتی در setInterval) تنظیم کن
    updateCurrent(); // برای اولین بار مقدار را تنظیم کن
}

// --- تابع برای راه‌اندازی نمایش ولتاژ ---
function setupVoltage() {
    const rect = document.getElementById('Rectangle_191');
    if (!rect) {
        console.error("Element with id 'Rectangle_191' not found!");
        return;
    }

    // اگر عنصر متن از قبل وجود ندارد، آن را ایجاد کن
    if (!document.getElementById('voltage-text')) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('id', 'voltage-text');
        text.setAttribute('x', '34');
        text.setAttribute('y', '15');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('font-size', '14');
        text.setAttribute('fill', '#333');
        text.setAttribute('font-weight', 'bold');
        rect.appendChild(text); // ابتدا متن را اضافه کن تا در setInterval قابل دسترسی باشد
    }
     // عدد تصادفی را در هر بار فراخوانی (حتی در setInterval) تنظیم کن
    updateVoltage(); // برای اولین بار مقدار را تنظیم کن
}

// --- تابع جداگانه برای به‌روزرسانی متن جریان ---
function updateCurrent() {
    const currentText = document.getElementById('current-text');
    if (currentText) {
        const randomCurrent = Math.floor(Math.random() * 91) + 10; // 10 تا 100
        currentText.textContent = `${randomCurrent} A`;
    }
}

// --- تابع جداگانه برای به‌روزرسانی متن ولتاژ ---
function updateVoltage() {
    const voltageText = document.getElementById('voltage-text');
    if (voltageText) {
        const randomVoltage = Math.floor(Math.random() * 60) + 10; // 10 تا 69
        voltageText.textContent = `${randomVoltage} kV`;
    }
}

// --- راه‌اندازی اولیه ---
setupCurrent();
setupVoltage();

// --- به‌روزرسانی دوره‌ای ---
// فعال کردن این بخش باعث می‌شود اعداد هر 5 ثانیه یکبار تغییر کنند
setInterval(() => {
    updateCurrent();
    updateVoltage();
}, 2000); // هر 5 ثانیه یکبار به‌روزرسانی شود


// ///////////////////////////

// تابع کمکی برای تولید عدد تصادفی
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  // --- تابع برای راه‌اندازی نمایش جریان برای بوشینگ دوم ---
  function setupCurrent2() {
      const rect = document.getElementById('Rectangle_192'); // شناسه مستطیل برای جریان بوشینگ دوم
      if (!rect) {
          console.error("Element with id 'Rectangle_192' not found!");
          return;
      }
  
      // اگر عنصر متن از قبل وجود ندارد، آن را ایجاد کن
      if (!document.getElementById('current-text-2')) {
          const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          text.setAttribute('id', 'current-text-2'); // شناسه منحصر به فرد برای متن جریان بوشینگ دوم
          // مختصات جدید برای بوشینگ دوم (مرکز مستطیل 66x23)
          // x: 66 / 2 = 33
          // y: 23 / 2 = 11.5  (یا کمی پایین تر برای خوانایی بهتر، مثلا 14)
          text.setAttribute('x', '33');
          text.setAttribute('y', '14');
          text.setAttribute('text-anchor', 'middle');
          text.setAttribute('dominant-baseline', 'middle');
          text.setAttribute('font-size', '14');
          text.setAttribute('fill', '#333');
          text.setAttribute('font-weight', 'bold');
          rect.appendChild(text);
      }
      updateCurrent2(); // مقدار اولیه را تنظیم کن
  }
  
  // --- تابع برای راه‌اندازی نمایش ولتاژ برای بوشینگ دوم ---
  function setupVoltage2() {
      const rect = document.getElementById('Rectangle_193'); // شناسه مستطیل برای ولتاژ بوشینگ دوم
      if (!rect) {
          console.error("Element with id 'Rectangle_193' not found!");
          return;
      }
  
      // اگر عنصر متن از قبل وجود ندارد، آن را ایجاد کن
      if (!document.getElementById('voltage-text-2')) {
          const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          text.setAttribute('id', 'voltage-text-2'); // شناسه منحصر به فرد برای متن ولتاژ بوشینگ دوم
          // مختصات جدید برای بوشینگ دوم (مرکز مستطیل 66x23)
          text.setAttribute('x', '33');
          text.setAttribute('y', '14');
          text.setAttribute('text-anchor', 'middle');
          text.setAttribute('dominant-baseline', 'middle');
          text.setAttribute('font-size', '14');
          text.setAttribute('fill', '#333');
          text.setAttribute('font-weight', 'bold');
          rect.appendChild(text);
      }
      updateVoltage2(); // مقدار اولیه را تنظیم کن
  }
  
  // --- تابع جداگانه برای به‌روزرسانی متن جریان بوشینگ دوم ---
  function updateCurrent2() {
      const currentText = document.getElementById('current-text-2');
      if (currentText) {
          const randomCurrent = getRandomNumber(10, 100); // 10 تا 100
          currentText.textContent = `${randomCurrent} A`;
      }
  }
  
  // --- تابع جداگانه برای به‌روزرسانی متن ولتاژ بوشینگ دوم ---
  function updateVoltage2() {
      const voltageText = document.getElementById('voltage-text-2');
      if (voltageText) {
          const randomVoltage = getRandomNumber(10, 69); // 10 تا 69
          voltageText.textContent = `${randomVoltage} kV`;
      }
  }
  
  // --- راه‌اندازی اولیه برای بوشینگ دوم ---
  setupCurrent2();
  setupVoltage2();
  
  // --- به‌روزرسانی دوره‌ای برای بوشینگ دوم ---
  // فعال کردن این بخش باعث می‌شود اعداد هر 2 ثانیه یکبار تغییر کنند
  setInterval(() => {
      updateCurrent2();
      updateVoltage2();
  }, 2000); // هر 2 ثانیه یکبار به‌روزرسانی شود
  


  // تابع کمکی برای تولید عدد تصادفی
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  // --- تابع برای راه‌اندازی نمایش جریان برای بوشینگ سوم ---
  function setupCurrent3() {
      const rect = document.getElementById('Rectangle_194'); // شناسه مستطیل برای جریان بوشینگ سوم
      if (!rect) {
          console.error("Element with id 'Rectangle_194' not found!");
          return;
      }
  
      // اگر عنصر متن از قبل وجود ندارد، آن را ایجاد کن
      if (!document.getElementById('current-text-3')) {
          const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          text.setAttribute('id', 'current-text-3'); // شناسه منحصر به فرد برای متن جریان بوشینگ سوم
          // مختصات جدید برای بوشینگ سوم (مرکز مستطیل 65x23)
          // x: 65 / 2 = 32.5
          // y: 23 / 2 = 11.5 (یا 14 برای خوانایی بهتر)
          text.setAttribute('x', '32.5');
          text.setAttribute('y', '14');
          text.setAttribute('text-anchor', 'middle');
          text.setAttribute('dominant-baseline', 'middle');
          text.setAttribute('font-size', '14');
          text.setAttribute('fill', '#333');
          text.setAttribute('font-weight', 'bold');
          rect.appendChild(text);
      }
      updateCurrent3(); // مقدار اولیه را تنظیم کن
  }
  
  // --- تابع برای راه‌اندازی نمایش ولتاژ برای بوشینگ سوم ---
  function setupVoltage3() {
      const rect = document.getElementById('Rectangle_195'); // شناسه مستطیل برای ولتاژ بوشینگ سوم
      if (!rect) {
          console.error("Element with id 'Rectangle_195' not found!");
          return;
      }
  
      // اگر عنصر متن از قبل وجود ندارد، آن را ایجاد کن
      if (!document.getElementById('voltage-text-3')) {
          const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          text.setAttribute('id', 'voltage-text-3'); // شناسه منحصر به فرد برای متن ولتاژ بوشینگ سوم
          // مختصات جدید برای بوشینگ سوم (مرکز مستطیل 65x23)
          text.setAttribute('x', '32.5');
          text.setAttribute('y', '14');
          text.setAttribute('text-anchor', 'middle');
          text.setAttribute('dominant-baseline', 'middle');
          text.setAttribute('font-size', '14');
          text.setAttribute('fill', '#333');
          text.setAttribute('font-weight', 'bold');
          rect.appendChild(text);
      }
      updateVoltage3(); // مقدار اولیه را تنظیم کن
  }
  
  // --- تابع جداگانه برای به‌روزرسانی متن جریان بوشینگ سوم ---
  function updateCurrent3() {
      const currentText = document.getElementById('current-text-3');
      if (currentText) {
          const randomCurrent = getRandomNumber(10, 100); // 10 تا 100
          currentText.textContent = `${randomCurrent} A`;
      }
  }
  
  // --- تابع جداگانه برای به‌روزرسانی متن ولتاژ بوشینگ سوم ---
  function updateVoltage3() {
      const voltageText = document.getElementById('voltage-text-3');
      if (voltageText) {
          const randomVoltage = getRandomNumber(10, 69); // 10 تا 69
          voltageText.textContent = `${randomVoltage} kV`;
      }
  }
  
  // --- راه‌اندازی اولیه برای بوشینگ سوم ---
  setupCurrent3();
  setupVoltage3();
  
  // --- به‌روزرسانی دوره‌ای برای بوشینگ سوم ---
  // فعال کردن این بخش باعث می‌شود اعداد هر 2 ثانیه یکبار تغییر کنند
  setInterval(() => {
      updateCurrent3();
      updateVoltage3();
  }, 2000); // هر 2 ثانیه یکبار به‌روزرسانی شود
  

