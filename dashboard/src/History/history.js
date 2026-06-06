const API_URL = 'http://localhost:8000/signal/dga';
const STORAGE_KEY = 'dga_history_log';

// 1. دریافت تاریخچه از LocalStorage (برای حفظ سوابق حتی اگر سرور آخرین دیتا را بدهد)
function getStoredHistory() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

// 2. ذخیره تاریخچه در LocalStorage
function saveToHistory(data) {
    let history = getStoredHistory();
    
    // اضافه کردن داده جدید به ابتدای لیست
    history.unshift(data);
    
    // محدود کردن به 50 رکورد آخر برای جلوگیری از پر شدن حافظه
    if (history.length > 50) {
        history = history.slice(0, 50);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

// 3. دریافت داده از API
async function fetchHistoryData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('📡 New Data from API:', data);
        
        // اگر API یک آرایه از همه تاریخچه را برگرداند:
        if (Array.isArray(data)) {
            // پاک کردن localStorage و جایگزینی با داده‌های سرور
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            renderHistoryTable(data);
        } 
        // اگر API فقط آخرین دیتا را برگرداند (حالت معمول):
        else if (typeof data === 'object' && data !== null) {
            saveToHistory(data);
            const fullHistory = getStoredHistory();
            renderHistoryTable(fullHistory);
        }
        
    } catch (error) {
        console.error('⚠️ Error fetching data:', error);
        // در صورت خطا، فقط تاریخچه لوکال را نمایش بده
        const history = getStoredHistory();
        renderHistoryTable(history);
    }
}

// 4. نمایش جدول
function renderHistoryTable(dataArray) {
    const tbody = document.getElementById('historyTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = ''; 

    dataArray.forEach((record) => {
        const row = document.createElement('tr');

        // 1. Timestamp
        const tdTime = document.createElement('td');
        tdTime.textContent = formatTimestamp(record.latest_timestamp);
        row.appendChild(tdTime);

        // 2. Raw Gases
        const gases = record.raw_gases || {};
        const gasKeys = ['H2', 'CH4', 'C2H2', 'C2H4', 'C2H6', 'CO', 'CO2', 'H2O', 'O2'];
        
        gasKeys.forEach(key => {
            const td = document.createElement('td');
            td.textContent = gases[key] !== undefined ? gases[key] : '-';
            row.appendChild(td);
        });

        // 3. TDCG
        const tdTDCG = document.createElement('td');
        tdTDCG.innerHTML = `<span class="tdcg-val">${(record.tdcg || 0).toFixed(2)}</span>`;
        row.appendChild(tdTDCG);

        // 4. Suggestions
        const sug = record.suggestions || {};
        
        // IEEE Status
        const tdIEEE = document.createElement('td');
        const ieeeText = sug.IEEE_based || 'N/A';
        const statusClass = getStatusClass(ieeeText);
        tdIEEE.innerHTML = `<span class="${statusClass}">${ieeeText}</span>`;
        row.appendChild(tdIEEE);

        // Rogers
        const tdRogers = document.createElement('td');
        tdRogers.textContent = sug.Rogers_IEC_based || 'N/A';
        row.appendChild(tdRogers);

        // Duval
        const tdDuval = document.createElement('td');
        tdDuval.textContent = sug.Duval_based || 'N/A';
        row.appendChild(tdDuval);

        // Doernenburg
        const tdDoernenburg = document.createElement('td');
        tdDoernenburg.textContent = sug.Doernenburg_based || 'N/A';
        row.appendChild(tdDoernenburg);

        tbody.appendChild(row);
    });
}

// Helper: Format timestamp
function formatTimestamp(timestamp) {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp * 1000);
    return date.toLocaleString('en-US');
}

// Helper: Determine status color class
function getStatusClass(ieeeText) {
    if (!ieeeText) return '';
    const text = ieeeText.toLowerCase();
    if (text.includes('normal') || text.includes('routine')) return 'status-normal';
    if (text.includes('abnormal') || text.includes('fault') || text.includes('danger')) return 'status-danger';
    if (text.includes('warning') || text.includes('possible')) return 'status-warning';
    return '';
}

// شروع برنامه
document.addEventListener('DOMContentLoaded', () => {
    fetchHistoryData();
    // بروزرسانی هر 5 ثانیه
    setInterval(fetchHistoryData, 5000);
});