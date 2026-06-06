


// Rectangle_90 C2H2
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_90');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;
    const maxWidth = 564;
    const height = 39;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('class', 'gas-value');
    text.setAttribute('x', maxWidth + 350);
    text.setAttribute('y', '40');
    rectGroup.parentElement.appendChild(text);
    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }
    updateValue();
    setInterval(updateValue, 1000);
});

// Rectangle_91 C2H4
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_91');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;
    const maxWidth = 564;
    const height = 39;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('class', 'gas-value');
    text.setAttribute('x', maxWidth + 350);
    text.setAttribute('y', '90');
    rectGroup.parentElement.appendChild(text);
    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }
    updateValue();
    setInterval(updateValue, 1000);
});

// Rectangle_92 C2H6
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_92');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;
    const maxWidth = 564;
    const height = 39;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('class', 'gas-value');
    text.setAttribute('x', maxWidth + 350);
    text.setAttribute('y', '140');
    rectGroup.parentElement.appendChild(text);
    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }
    updateValue();
    setInterval(updateValue, 1000);
});

// Rectangle_93 H2
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_93');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;
    const maxWidth = 564;
    const height = 39;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('class', 'gas-value');
    text.setAttribute('x', maxWidth + 350);
    text.setAttribute('y', '245');
    rectGroup.parentElement.appendChild(text);
    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }
    updateValue();
    setInterval(updateValue, 1000);
});

// Rectangle_94 Co
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_94');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;
    const maxWidth = 564;
    const height = 39;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('class', 'gas-value');
    text.setAttribute('x', maxWidth + 350);
    text.setAttribute('y', '345');
    rectGroup.parentElement.appendChild(text);
    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }
    updateValue();
    setInterval(updateValue, 1000);
});
 
// Rectangle_95 CO2
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_95');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;
    const maxWidth = 564;
    const height = 39;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('class', 'gas-value');
    text.setAttribute('x', maxWidth + 350);
    text.setAttribute('y', '400');
    rectGroup.parentElement.appendChild(text);
    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }
    updateValue();
    setInterval(updateValue, 1000);
});

// Rectangle_96 REL H2O
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_96');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;
    const maxWidth = 564;
    const height = 39;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('class', 'gas-value');
    text.setAttribute('x', maxWidth + 350);
    text.setAttribute('y', '505');
    rectGroup.parentElement.appendChild(text);
    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }
    updateValue();
    setInterval(updateValue, 1000);
});


// Rectangle_269 CH4
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_269');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;

    const maxWidth = 564; // اگر واقعاً عرض دینامیک 564px است
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');

    text.setAttribute('class', 'gas-value');

    // متن را کنار مستطیل قرار بده (نسبت به خود گروه)
    text.setAttribute('x', 668);   // 20px بعد از عرض واقعی 200
    text.setAttribute('y', 30);    // وسط ارتفاع 39px

    rectGroup.appendChild(text);   // مهم: متن داخل گروه اضافه می‌شود

    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }

    updateValue();
    setInterval(updateValue, 1000);
});




// Rectangle_270  O2
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_270');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;

    const maxWidth = 564; // اگر واقعاً عرض دینامیک 564px است
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');

    text.setAttribute('class', 'gas-value');

    // متن را کنار مستطیل قرار بده (نسبت به خود گروه)
    text.setAttribute('x', 668);   // 20px بعد از عرض واقعی 200
    text.setAttribute('y', 30);    // وسط ارتفاع 39px

    rectGroup.appendChild(text);   // مهم: متن داخل گروه اضافه می‌شود

    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }

    updateValue();
    setInterval(updateValue, 1000);
});





// Rectangle_271 TDCG
document.addEventListener('DOMContentLoaded', function() {
    const rectGroup = document.getElementById('Rectangle_271');
    if (!rectGroup) return;
    const rect = rectGroup.querySelector('rect');
    if (!rect) return;

    const maxWidth = 564; // اگر واقعاً عرض دینامیک 564px است
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');

    text.setAttribute('class', 'gas-value');

    // متن را کنار مستطیل قرار بده (نسبت به خود گروه)
    text.setAttribute('x', 668);   // 20px بعد از عرض واقعی 200
    text.setAttribute('y', 30);    // وسط ارتفاع 39px

    rectGroup.appendChild(text);   // مهم: متن داخل گروه اضافه می‌شود

    function updateValue() {
        const value = Math.floor(Math.random() * 101);
        const fillWidth = (value / 100) * maxWidth;
        rect.setAttribute('width', fillWidth);
        text.textContent = value;
    }

    updateValue();
    setInterval(updateValue, 1000);
});
