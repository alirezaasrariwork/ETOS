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


// 1. Select the form element
const form = document.getElementById('form');
  
// 2. Define the API URL
const DGA_API_URL = 'http://localhost:8000/signal/dga-manual';
  
// 3. Add event listener to the form
form.addEventListener('submit', async function (event) {
    event.preventDefault();
  
    // 4. Get the values from the input fields
    const data = {
        H2: parseFloat(document.getElementById('h2').value) || 0,
        CH4: parseFloat(document.getElementById('ch4').value) || 0,
        C2H2: parseFloat(document.getElementById('c2h2').value) || 0,
        C2H4: parseFloat(document.getElementById('c2h4').value) || 0,
        C2H6: parseFloat(document.getElementById('c2h6').value) || 0,
        CO: parseFloat(document.getElementById('co').value) || 0,
        CO2: parseFloat(document.getElementById('co2').value) || 0,
        H2O: parseFloat(document.getElementById('h2o').value) || 0,
        O2: parseFloat(document.getElementById('o2').value) || 0,
    };
  
    console.log('Submitting data to API:', data);
  
    try {
        const result = await sendToAPI(data);
        displayResults(result);
        console.log('✅ Success! Server response:', result);
  
    } catch (error) {
        const errorMsg = `Connection Error: ${error.message}`;
        console.error("❌ Error sending data:", error);
        showError(errorMsg);
    }
});
  
// 7. Function to send POST request
async function sendToAPI(data) {
    try {
        const response = await fetch(DGA_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
  
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
        }
  
        return await response.json();
  
    } catch (error) {
        throw error;
    }
}

// 8. Function to display results
function displayResults(result) {
    if (!result || !result.suggestions) {
        showError("Invalid data structure received from server.");
        return;
    }

    const { suggestions, tdcg } = result;

    // --- Display IEEE Status ---
    const ieeeText = suggestions.IEEE_based || "No IEEE data available";
    const ieeeContainer = document.getElementById('ieee-result');
    
    // تعیین رنگ بر اساس وضعیت (ساده‌سازی شده)
    let statusClass = 'status-normal';
    if (ieeeText.toLowerCase().includes('fault') || ieeeText.toLowerCase().includes('abnormal')) {
        statusClass = 'status-danger';
    } else if (ieeeText.toLowerCase().includes('warning') || ieeeText.toLowerCase().includes('possible')) {
        statusClass = 'status-warning';
    }

    ieeeContainer.innerHTML = `<p class="${statusClass}">${formatText(ieeeText)}</p>`;

    // --- Display Advanced Diagnostics ---
    
    // Duval Triangle
    const duvalText = suggestions.Duval_based || "No Duval data available";
    const duvalContainer = document.getElementById('duval-result');
    // سعی می‌کنیم درصد‌ها را از رشته جدا کنیم و زیبا نمایش دهیم
    // مثال ورودی: "Duval zone: D2. Duval percentages: {'c2h4': 35.7, 'ch4': 31.0, 'c2h2': 33.3}."
    const duvalContent = formatDuvalText(duvalText);
    duvalContainer.innerHTML = duvalContent;

    // Rogers / IEC
    const rogersText = suggestions.Rogers_IEC_based || "No Rogers data available";
    document.getElementById('rogers-result').innerHTML = `<p>${formatText(rogersText)}</p>`;

    // Doernenburg
    const doernenburgText = suggestions.Doernenburg_based || "No Doernenburg data available";
    document.getElementById('doernenburg-result').innerHTML = `<p>${formatText(doernenburgText)}</p>`;

    // --- Display TDCG ---
    const tdcgContainer = document.getElementById('tdcg-result');
    if (tdcg !== undefined && tdcg !== null) {
        tdcgContainer.innerHTML = `
            <span class="tdcg-label">Total Value</span>
            <span class="tdcg-value">${tdcg.toFixed(2)} ppm</span>
        `;
    } else {
        tdcgContainer.innerHTML = `<span class="placeholder-text">N/A</span>`;
    }
}

// Helper: Clean up text (remove newlines, extra spaces)
function formatText(text) {
    if (!text) return "";
    return text.replace(/\n/g, '<br>').replace(/\s+/g, ' ').trim();
}

// Helper: Parse Duval percentages into HTML
function formatDuvalText(text) {
    if (!text) return "";
    
    // Regex to find percentages like '35.7' inside the string
    // This assumes the input format is somewhat consistent as provided
    let html = formatText(text);
    
    // If there are percentages, let's try to highlight them or separate them if possible
    // For now, we just ensure the text is readable. 
    // If you want to parse the JSON string inside the text, it's more complex.
    // Here is a simple visual improvement:
    
    const percentageMatch = text.match(/(\d+\.?\d*)/g);
    if (percentageMatch && percentageMatch.length > 1) {
        // If we found numbers, we can try to create a small visual list
        // But since the text is descriptive, we'll just keep it as text but formatted.
        // To make it "Professional", we can bold the numbers.
        html = html.replace(/(\d+\.?\d*)/g, '<span class="percentage-value">$1</span>');
    }
    
    return html;
}

// Helper: Show Error
function showError(message) {
    const placeholders = document.querySelectorAll('.placeholder-text');
    placeholders.forEach(el => {
        el.innerHTML = `<span style="color:#ff6b6b">${message}</span>`;
    });
}


function toggleForm() {
    const header = document.querySelector('.form-header');
    const body = document.getElementById('formBody');
    
    // تغییر وضعیت کلاس active برای چرخش مثلث
    header.classList.toggle('active');
    
    // تغییر وضعیت باز/بسته بودن محتوا
    if (body.style.maxHeight && body.style.maxHeight !== '0px') {
        // اگر باز است، بسته کن
        body.style.maxHeight = '0px';
        body.classList.remove('open');
    } else {
        // اگر بسته است، باز کن
        // ارتفاع را دقیقاً به اندازه محتوای داخلی + پدینگ‌ها تنظیم می‌کنیم
        // 40 پیکسل برای پدینگ بالا و پایین در نظر گرفته شده است
        body.style.maxHeight = (body.scrollHeight + 40) + "px";
        body.classList.add('open');
    }
}

// --- متغیرهای مربوط به CSV ---
const CSV_API_URL = 'http://localhost:8000/signal/dga-manual'; // اگر API اکسل جداست، آدرسش را اینجا بگذار
const fileInput = document.getElementById('fileInput');
const analyzeBtn = document.getElementById('analyzeBtn');
let parsedCsvData = null; // ذخیره داده‌های خوانده شده

// --- 1. مدیریت آپلود فایل CSV ---
fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (!file) return;
    
    // بررسی پسوند فایل (فقط CSV)
    if (!file.name.toLowerCase().endsWith('.csv')) {
        alert('لطفاً فقط فایل‌های CSV انتخاب کنید.');
        fileInput.value = ''; 
        return;
    }

    // نمایش وضعیت خواندن
    analyzeBtn.textContent = '⏳ در حال خواندن CSV...';
    analyzeBtn.disabled = true;

    // خواندن فایل متنی
    const reader = new FileReader();

    reader.onload = function(e) {
        try {
            const text = e.target.result;
            parsedCsvData = processCsvData(text);
            
            if (parsedCsvData.length === 0) {
                throw new Error("File is empty or has no data rows.");
            }

            // فعال کردن دکمه تحلیل
            analyzeBtn.textContent = `📊 تحلیل ${parsedCsvData.length} ردیف`;
            analyzeBtn.disabled = false;
            
            // ثبت رویداد کلیک برای تحلیل
            analyzeBtn.onclick = () => analyzeCsvData(parsedCsvData);

        } catch (error) {
            console.error("Error parsing CSV:", error);
            alert("Error parsing file: " + error.message);
            analyzeBtn.textContent = '📁 انتخاب فایل CSV';
            analyzeBtn.disabled = false;
            parsedCsvData = null;
        }
    };

    reader.onerror = function() {
        alert("Error reading file.");
        analyzeBtn.textContent = '📁 انتخاب فایل CSV';
        analyzeBtn.disabled = false;
    };

    reader.readAsText(file);
});

// --- 2. پردازش داده‌های CSV ---
function processCsvData(csvText) {
    const rows = csvText.split('\n');
    const csvData = [];

    // ردیف اول معمولاً هدر است (نام ستون‌ها)
    // فرض می‌کنیم هدرها با کاما جدا شده‌اند
    const headers = rows[0].split(',').map(h => h.trim());

    for (let i = 1; i < rows.length; i++) {
        const row = rows[i].trim();
        if (row === '') continue; // ردیف‌های خالی را نادیده بگیر

        const values = row.split(',');
        const record = {};

        headers.forEach((header, index) => {
            const value = values[index];
            const numValue = parseFloat(value);
            // اگر عدد بود، عدد ذخیره کن، اگر نبود (مثلاً متن بود) صفر بگذار
            record[header] = isNaN(numValue) ? 0 : numValue;
        });

        csvData.push(record);
    }

    return csvData;
}

// --- 3. ارسال داده‌های CSV به API ---
async function analyzeCsvData(dataArray) {
    analyzeBtn.textContent = '⏳ در حال تحلیل...';
    analyzeBtn.disabled = true;

    try {
        const results = await sendCsvToAPI(dataArray);
        
        // نمایش نتایج
        displayCsvResults(results);
        
        analyzeBtn.textContent = '✅ تحلیل کامل شد';
        setTimeout(() => {
             analyzeBtn.textContent = `📊 تحلیل ${dataArray.length} ردیف`;
             analyzeBtn.disabled = false;
        }, 3000);

    } catch (error) {
        console.error("Error analyzing CSV:", error);
        alert("Analysis Failed: " + error.message);
        analyzeBtn.textContent = '📁 انتخاب فایل CSV';
        analyzeBtn.disabled = false;
    }
}

// --- 4. تابع ارسال به API ---
async function sendCsvToAPI(dataArray) {
    try {
        const response = await fetch(CSV_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dataArray)
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
}

// --- 5. نمایش نتایج CSV (مشابه اکسل) ---
function displayCsvResults(results) {
    const resultsContainer = document.getElementById('results-container');
    resultsContainer.innerHTML = ''; // پاک کردن نتایج قبلی

    if (!Array.isArray(results) || results.length === 0) {
        showError("No results returned from server.");
        return;
    }

    // ایجاد کارت‌های نتیجه برای هر ردیف
    results.forEach((result, index) => {
        const card = document.createElement('div');
        card.className = 'result-card excel-result-card';
        card.innerHTML = `
            <h3>Row ${index + 1}</h3>
            <div id="ieee-row-${index}" class="result-content"></div>
            <div class="diagnostics-grid">
                <div class="diag-item">
                    <h4>Duval</h4>
                    <div id="duval-row-${index}" class="diag-content"></div>
                </div>
                <div class="diag-item">
                    <h4>Rogers/IEC</h4>
                    <div id="rogers-row-${index}" class="diag-content"></div>
                </div>
                <div class="diag-item">
                    <h4>Doernenburg</h4>
                    <div id="doernenburg-row-${index}" class="diag-content"></div>
                </div>
            </div>
            <div id="tdcg-row-${index}" class="tdcg-content"></div>
        `;
        resultsContainer.appendChild(card);

        displaySingleResult(result, index);
    });
}

// تابع کمکی برای نمایش نتیجه یک ردیف خاص (همان تابع قبلی)
function displaySingleResult(result, index) {
    const { suggestions, tdcg } = result;

    const ieeeText = suggestions?.IEEE_based || "No IEEE data";
    const ieeeContainer = document.getElementById(`ieee-row-${index}`);
    let statusClass = 'status-normal';
    if (ieeeText.toLowerCase().includes('fault') || ieeeText.toLowerCase().includes('abnormal')) statusClass = 'status-danger';
    else if (ieeeText.toLowerCase().includes('warning')) statusClass = 'status-warning';
    
    ieeeContainer.innerHTML = `<p class="${statusClass}">${formatText(ieeeText)}</p>`;

    const duvalText = suggestions?.Duval_based || "No Duval data";
    document.getElementById(`duval-row-${index}`).innerHTML = formatDuvalText(duvalText);

    const rogersText = suggestions?.Rogers_IEC_based || "No Rogers data";
    document.getElementById(`rogers-row-${index}`).innerHTML = `<p>${formatText(rogersText)}</p>`;

    const doernenburgText = suggestions?.Doernenburg_based || "No Doernenburg data";
    document.getElementById(`doernenburg-row-${index}`).innerHTML = `<p>${formatText(doernenburgText)}</p>`;

    const tdcgContainer = document.getElementById(`tdcg-row-${index}`);
    if (tdcg !== undefined && tdcg !== null) {
        tdcgContainer.innerHTML = `
            <span class="tdcg-label">TDCG</span>
            <span class="tdcg-value">${tdcg.toFixed(2)} ppm</span>
        `;
    } else {
        tdcgContainer.innerHTML = `<span class="placeholder-text">N/A</span>`;
    }
}