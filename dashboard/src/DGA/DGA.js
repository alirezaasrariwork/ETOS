document.addEventListener('DOMContentLoaded', () => {
    // ==================== بخش منو ====================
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
            if (typeof createRipple === 'function') createRipple(e, item);
        });
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateX(-5px)';
            item.style.transition = 'transform 0.2s ease';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateX(0)';
        });
    });

    // ==================== بخش نمودارهای DGA ====================
    console.log('✅ DGA Script Started');

    const gasBars = {
        'Rectangle_90': { key: 'C2H2',max: 100 },
        'Rectangle_91': { key: 'C2H4', max: 300 },
        'Rectangle_92': { key: 'C2H6', max: 500 },
        'Rectangle_93': { key: 'H2',   max: 1000 },
        'Rectangle_94': { key: 'CO',   max: 1000 },
        'Rectangle_95': { key: 'CO2',  max: 5000 },
        'Rectangle_96': { key: 'H2O',  max: 100 },
        'Rectangle_269':{ key: 'CH4',  max: 500 },
        'Rectangle_270':{ key: 'O2',   max: 100 },
    };

    const textPositions = {
        'Rectangle_90': { x: 635, y: 28 },
        'Rectangle_91': { x: 635, y: 28 },
        'Rectangle_92': { x: 635, y: 28 },
        'Rectangle_93': { x: 635, y: 28 },
        'Rectangle_94': { x: 635, y: 28 },
        'Rectangle_95': { x: 635, y: 28 },
        'Rectangle_96': { x: 635, y: 28 },
        'Rectangle_269':{ x: 635, y: 28 },
        'Rectangle_270':{ x: 635, y: 28 },
    };

    let mockData = {
        H2: 0, CH4: 0, C2H6: 0, C2H4: 0, C2H2: 0,
        CO: 0, CO2: 0 ,  O2: 0 , H2O:0 
    };

    function ensureTextElement(group, rectId, value) {
        let text = group.querySelector('.gas-value');
        const pos = textPositions[rectId];
        if (!text) {
            text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("class", "gas-value");
            text.setAttribute("fill", "#ffffff");
            text.setAttribute("font-size", "18");
            text.setAttribute("font-weight", "bold");
            text.setAttribute("text-anchor", "start");
            text.setAttribute("x", pos.x);
            text.setAttribute("y", pos.y);
            group.appendChild(text);
        }
        text.textContent = value;
        return text;
    }

    function updateAllBars() {
        Object.keys(gasBars).forEach(rectId => {
            const config = gasBars[rectId];
            const group = document.getElementById(rectId);
            if (!group) return;

            const rect = group.querySelector('rect');
            if (!rect) return;

            const value = mockData[config.key] || 0;
            const maxWidth = 564;
            const clamped = Math.min(Math.max(value, 0), config.max);
            const fillWidth = (clamped / config.max) * maxWidth;

            rect.setAttribute('width', fillWidth);
            ensureTextElement(group, rectId, clamped.toFixed(1));
        });
    }

    async function fetchDGA() {
        try {
            const response = await fetch('http://localhost:8000/signal/dga');
            if (!response.ok) throw new Error('HTTP error');
            
            const data = await response.json();
            console.log('📡 DGA Data from API:', data);
            
            if (data && typeof data === 'object') {
                mockData = { ...mockData, ...data.raw_gases };
            }
            updateAllBars();
            
        } catch (error) {
            console.error('⚠️ خطا در دریافت داده از سرور:', error);
        }
    }

    fetchDGA();
    setInterval(fetchDGA, 5000);
    console.log('🎉 DGA API System Ready');




////////////////////////////////////////////////////////////////////

    const gasBars_TDCG = {
        'Rectangle_271':{ key: 'tdcg', max: 2000 }
    };

    const textPositions_TDCG = {

        'Rectangle_271':{ x: 635, y: 28 }
    };

    let mockData_TDCG = {
        tdcg: 0,
    };

    function ensureTextElement_TDCG(group, rectId, value) {
        let text = group.querySelector('.gas-value');
        const pos = textPositions_TDCG[rectId];
        if (!text) {
            text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("class", "gas-value");
            text.setAttribute("fill", "#ffffff");
            text.setAttribute("font-size", "18");
            text.setAttribute("font-weight", "bold");
            text.setAttribute("text-anchor", "start");
            text.setAttribute("x", pos.x);
            text.setAttribute("y", pos.y);
            group.appendChild(text);
        }
        text.textContent = value;
        return text;
    }

    function updateAllBars_TDCG() {
    const rectId = 'Rectangle_271';

    const config = gasBars_TDCG[rectId];
    if (!config) return;

    const group = document.getElementById(rectId);
    if (!group) return;

    const rect = group.querySelector('rect');
    if (!rect) return;

    const value = mockData_TDCG[config.key] || 0;
    const maxWidth = 564;
    const clamped = Math.min(Math.max(value, 0), config.max);
    const fillWidth = (clamped / config.max) * maxWidth;

    rect.setAttribute('width', fillWidth);
    ensureTextElement_TDCG(group, rectId, clamped.toFixed(1));
}



    async function fetchDGA_TDCG() {
        try {
            const response = await fetch('http://localhost:8000/signal/dga');
            if (!response.ok) throw new Error('HTTP error');
            
            const data = await response.json();
            console.log('📡 DGA Data from API:', data);
           if (data && typeof data === 'object') {
                // ✅ اصلاح: اگر data.tdcg عدد است، مستقیم در mockData ذخیره کن
                if (typeof data.tdcg === 'number') {
                    mockData_TDCG.tdcg = data.tdcg;
                } 
                // اگر داده به صورت آبجکت بود (برای پشتیبانی آینده)
                else if (typeof data.tdcg === 'object') {
                    mockData_TDCG = { ...mockData_TDCG, ...data.tdcg };
                }
            }
            updateAllBars_TDCG();
            
        } catch (error) {
            console.error('⚠️ خطا در دریافت داده از سرور:', error);
        }
    }

    fetchDGA_TDCG();
    setInterval(fetchDGA_TDCG, 5000);
    console.log('🎉 DGA API System Ready');
});







// // Rectangle_90 C2H2
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_90');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;
//     const maxWidth = 564;
//     const height = 39;
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
//     text.setAttribute('class', 'gas-value');
//     text.setAttribute('x', maxWidth + 350);
//     text.setAttribute('y', '40');
//     rectGroup.parentElement.appendChild(text);
//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }
//     updateValue();
//     setInterval(updateValue, 1000);
// });

// // Rectangle_91 C2H4
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_91');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;
//     const maxWidth = 564;
//     const height = 39;
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
//     text.setAttribute('class', 'gas-value');
//     text.setAttribute('x', maxWidth + 350);
//     text.setAttribute('y', '90');
//     rectGroup.parentElement.appendChild(text);
//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }
//     updateValue();
//     setInterval(updateValue, 1000);
// });

// // Rectangle_92 C2H6
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_92');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;
//     const maxWidth = 564;
//     const height = 39;
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
//     text.setAttribute('class', 'gas-value');
//     text.setAttribute('x', maxWidth + 350);
//     text.setAttribute('y', '140');
//     rectGroup.parentElement.appendChild(text);
//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }
//     updateValue();
//     setInterval(updateValue, 1000);
// });

// // Rectangle_93 H2
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_93');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;
//     const maxWidth = 564;
//     const height = 39;
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
//     text.setAttribute('class', 'gas-value');
//     text.setAttribute('x', maxWidth + 350);
//     text.setAttribute('y', '245');
//     rectGroup.parentElement.appendChild(text);
//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }
//     updateValue();
//     setInterval(updateValue, 1000);
// });

// // Rectangle_94 Co
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_94');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;
//     const maxWidth = 564;
//     const height = 39;
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
//     text.setAttribute('class', 'gas-value');
//     text.setAttribute('x', maxWidth + 350);
//     text.setAttribute('y', '345');
//     rectGroup.parentElement.appendChild(text);
//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }
//     updateValue();
//     setInterval(updateValue, 1000);
// });

// // Rectangle_95 CO2
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_95');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;
//     const maxWidth = 564;
//     const height = 39;
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
//     text.setAttribute('class', 'gas-value');
//     text.setAttribute('x', maxWidth + 350);
//     text.setAttribute('y', '400');
//     rectGroup.parentElement.appendChild(text);
//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }
//     updateValue();
//     setInterval(updateValue, 1000);
// });

// // Rectangle_96 REL H2O
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_96');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;
//     const maxWidth = 564;
//     const height = 39;
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
//     text.setAttribute('class', 'gas-value');
//     text.setAttribute('x', maxWidth + 350);
//     text.setAttribute('y', '505');
//     rectGroup.parentElement.appendChild(text);
//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }
//     updateValue();
//     setInterval(updateValue, 1000);
// });


// // Rectangle_269 CH4
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_269');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;

//     const maxWidth = 564; // اگر واقعاً عرض دینامیک 564px است
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');

//     text.setAttribute('class', 'gas-value');

//     // متن را کنار مستطیل قرار بده (نسبت به خود گروه)
//     text.setAttribute('x', 668);   // 20px بعد از عرض واقعی 200
//     text.setAttribute('y', 30);    // وسط ارتفاع 39px

//     rectGroup.appendChild(text);   // مهم: متن داخل گروه اضافه می‌شود

//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }

//     updateValue();
//     setInterval(updateValue, 1000);
// });




// // Rectangle_270  O2
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_270');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;

//     const maxWidth = 564; // اگر واقعاً عرض دینامیک 564px است
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');

//     text.setAttribute('class', 'gas-value');

//     // متن را کنار مستطیل قرار بده (نسبت به خود گروه)
//     text.setAttribute('x', 668);   // 20px بعد از عرض واقعی 200
//     text.setAttribute('y', 30);    // وسط ارتفاع 39px

//     rectGroup.appendChild(text);   // مهم: متن داخل گروه اضافه می‌شود

//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }

//     updateValue();
//     setInterval(updateValue, 1000);
// });





// // Rectangle_271 TDCG
// document.addEventListener('DOMContentLoaded', function() {
//     const rectGroup = document.getElementById('Rectangle_271');
//     if (!rectGroup) return;
//     const rect = rectGroup.querySelector('rect');
//     if (!rect) return;

//     const maxWidth = 564; // اگر واقعاً عرض دینامیک 564px است
//     const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');

//     text.setAttribute('class', 'gas-value');

//     // متن را کنار مستطیل قرار بده (نسبت به خود گروه)
//     text.setAttribute('x', 668);   // 20px بعد از عرض واقعی 200
//     text.setAttribute('y', 30);    // وسط ارتفاع 39px

//     rectGroup.appendChild(text);   // مهم: متن داخل گروه اضافه می‌شود

//     function updateValue() {
//         const value = Math.floor(Math.random() * 101);
//         const fillWidth = (value / 100) * maxWidth;
//         rect.setAttribute('width', fillWidth);
//         text.textContent = value;
//     }

//     updateValue();
//     setInterval(updateValue, 1000);
// });

// ======================== DGA Real Data Integration ========================
// ======================== DGA Mock Data + Text Fix ========================


    //     // ==================== آپدیت یک بار ====================
    //     function updateBar(rectId) {
    //         const group = document.getElementById(rectId);
    //         if (!group) return;

    //         const rect = group.querySelector('rect');
    //         if (!rect) return;

    //         const config = gasBars[rectId];
    //         let value = mockData[config.key] || 0;

    //         const clamped = Math.min(Math.max(value, 0), config.max);
    //         const maxWidth = 564;
    //         const fillWidth = (clamped / config.max) * maxWidth;

    //         rect.setAttribute('width', fillWidth);

    //         // اطمینان از وجود متن + آپدیت مقدار
    //         const textEl = ensureTextElement(group, rectId);
    //         if (textEl) {
    //             textEl.textContent = clamped.toFixed(1);
    //         }
    //     }

    //     // ==================== آپدیت همه ====================
    //     function updateAllBars() {
    //         Object.keys(gasBars).forEach(rectId => updateBar(rectId));
    //     }

    //     // ==================== اجرا ====================
    //     updateAllBars();

    //     // شبیه‌سازی تغییر داده
    //     setInterval(() => {
    //         mockData.H2 = Math.max(50, Math.min(800, mockData.H2 + (Math.random() * 40 - 20)));
    //         mockData.C2H2 = Math.max(0, Math.min(50, mockData.C2H2 + (Math.random() * 3 - 1.5)));
    //         updateAllBars();
    //     }, 4000);

    //     console.log('🎉 DGA System with Auto Text Ready');
    // });
   