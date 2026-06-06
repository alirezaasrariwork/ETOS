

//دماسنج
// انتخاب المان‌ها
const fillPath = document.getElementById('Union_28');

function getColor(temp) {
    if (temp <= 10) return '#4ab0ff';
    if (temp <= 20) return '#ffe55c';
    if (temp <= 30) return '#ffa53c';
    return '#ff3b3b';
}
function updateTemp() {
    const temp = Math.floor(Math.random() * 45);
    const fillPath = document.getElementById('Union_28');
    
    // تغییر رنگ
    fillPath.setAttribute('fill', getColor(temp));
    
    // پارامترها
    const maxTemp = 45;
    const width = 15;
    const radius = 9;
    const maxHeight = 88.821;
    const minHeight = 5;
    
    // محاسبه ارتفاع
    const ratio = temp / maxTemp;
    const height = minHeight + (ratio * (maxHeight - minHeight));
    
    // موقعیت‌ها
    const bottomY = maxHeight;
    const topY = maxHeight - height;
    
    // مسیر: بالا صاف، پایین گرد
    const d = `M0,${topY} 
               L0,${bottomY - radius} 
               A${radius},${radius} 0 0 0 ${radius},${bottomY} 
               A${radius},${radius} 0 0 0 ${width},${bottomY - radius} 
               L${width},${topY} 
               Z`;
    
    fillPath.setAttribute('d', d);



    // متن دما
    const tempDisplay = document.getElementById('temp-display');
    if (tempDisplay) {
        tempDisplay.textContent = temp + '°C';
    }
}

// ساخت المان متن اگر وجود ندارد
function setupTempDisplay() {
    if (!document.getElementById('temp-display')) {
        const svg = document.querySelector('svg');
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('id', 'temp-display');
        text.setAttribute('x', '52');
        text.setAttribute('y', '243');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('fill', '#333');
        text.setAttribute('font-size', '14');
        text.setAttribute('font-weight', 'bold');
        svg.appendChild(text);
        console.log('المان ساخته شد!');

    }
}

// اجرا
setupTempDisplay();
updateTemp();
setInterval(updateTemp, 2000);
