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

// استاندارد ها 
const DGAManager = {
    
    // آدرس API شما
    baseUrl: 'http://localhost:8000/signal/dga', 
    
    // ساختار پاسخ API: { "suggestions": { "Duval_based": "...", ... } }
    // ما مستقیماً به کلیدهای داخل suggestions دسترسی پیدا می‌کنیم
    
    descriptions: {
        'Rectangle_97-3': {
            // 🔥 تطبیق با کلید JSON: "IEEE_based"
            apiFilterValue: 'IEEE_based', 
            page: '../ABS,VALUES/abs.html',
            color: '#d1e5ff'
        },
        'Rectangle_97-2': {
            // 🔥 تطبیق با کلید JSON: "Rogers_IEC_based"
            apiFilterValue: 'Rogers_IEC_based',
            page: 'rates.html',
            color: '#f1f7ff'
        },
        'Rectangle_97': {
            // 🔥 تطبیق با کلید JSON: "Duval_based"
            apiFilterValue: 'Duval_based',
            page: '../duval/duval.html',
            color: '#d1e5ff'
        },
        'Rectangle_97-4': {
            // 🔥 تطبیق با کلید JSON: "Rogers_IEC_based" (اگر راجرز همان است)
            // اگر API کلید جداگانه‌ای برای Rogers دارد اینجا را تغییر دهید.
            // با توجه به JSON ارسالی، فقط Rogers_IEC_based داریم.
            apiFilterValue: 'Rogers_IEC_based', 
            page: 'rogers.html',
            color: '#f1f7ff'
        },
        'Rectangle_97-5': {
            // 🔥 تطبیق با کلید JSON: "Doernenburg_based"
            apiFilterValue: 'Doernenburg_based',
            page: 'dornenburg.html',
            color: '#d1e5ff'
        },
        'Rectangle_97-6': {
            // 🔥 تطبیق با کلید JSON: "IEEE_based" (اگر IEC همان IEEE است)
            // یا اگر کلید دیگری در API دارید اینجا بنویسید.
            // در JSON ارسالی کلید جداگانه‌ای برای IEC خالص نیست، احتمالاً همان IEEE یا Rogers است.
            // فرض می‌کنیم برای IEC هم از همان IEEE یا Rogers استفاده می‌شود یا کلید دیگری دارد.
            // اگر کلید دیگری مثل "IEC_based" در API دارید، اینجا بنویسید: 'IEC_based'
            apiFilterValue: 'IEEE_based', 
            page: 'iec.html',
            color: '#f1f7ff'
        }
    },
    colors: {
        normal: ['#A5CBFC', '#f1f7ff'],
        hover: '#8BA6FF',
        selected: '#2383ff',
        graphNormal: '#2383ff',
        graphDisabled: '#888888'
    },
    selectedId: null,
    textElement: null,
    graphBtn: null,
    isLoading: false,
    cachedData: null,

    init: function() {
        this.textElement = document.getElementById('You_can_view_the_absolute_values_of_the_dissolved_gas_analysis_here_');
        this.graphBtn = document.getElementById('Component_25_1');
        if (!this.textElement || !this.graphBtn) {
            console.error('Required elements not found');
            return;
        }
        this.setupRectangles();
        this.setGraphButtonState();
        
        this.graphBtn.addEventListener('click', function() {
            const page = DGAManager.descriptions[DGAManager.selectedId]?.page;
            if (page) {
                window.location.href = page;
            }
        });
        console.log('DGA Manager initialized');
    },

    fetchDataAndShow: function(id) {
        const self = this;
        const dataConfig = this.descriptions[id];
        const filterValue = dataConfig.apiFilterValue;

        if (!filterValue) {
            console.error('apiFilterValue not defined for this option');
            return;
        }

        this.isLoading = true;
        if (this.textElement) {
            this.textElement.innerHTML = '<tspan x="0" y="0">Loading...</tspan>';
        }
        this.setGraphButtonState(false);

        if (this.cachedData) {
            this.processAndRenderData(id, this.cachedData);
            return;
        }

        fetch(this.baseUrl)
            .then(response => {
                if (!response.ok) throw new Error('Network response was not ok');
                return response.json();
            })
            .then(data => {
                this.cachedData = data;
                this.processAndRenderData(id, data);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                if (this.textElement) {
                    this.textElement.innerHTML = '<tspan x="0" y="0">Error loading data</tspan>';
                }
                this.setGraphButtonState(true);
            })
            .finally(() => {
                this.isLoading = false;
            });
    },
/////////
         processAndRenderData: function(id, apiData) {
        const filterValue = this.descriptions[id].apiFilterValue;
        let specificText = "";
        
        if (apiData && apiData.suggestions && apiData.suggestions[filterValue]) {
            specificText = apiData.suggestions[filterValue];
        } else {
            specificText = "No data available";
        }

        if (this.textElement) {
            // تنظیمات باکس
            const maxWidth = 320; // عرض باکس شما به پیکسل (این را دقیق تنظیم کنید)
            const lineHeight = 24; // فاصله عمودی بین خطوط
            const words = specificText.split(' ');
            
            let currentLine = '';
            let lines = [];
            
            // 1. تقسیم متن به خطوط بر اساس طول واقعی
            for (let i = 0; i < words.length; i++) {
                // ساخت یک تگ موقت برای سنجش طول
                const tempTspan = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
                tempTspan.textContent = currentLine + words[i] + ' ';
                this.textElement.appendChild(tempTspan);
                
                const length = tempTspan.getComputedTextLength();
                this.textElement.removeChild(tempTspan);
                
                // اگر طول خط از حداکثر عرض بیشتر شد، خط را ذخیره کن و خط جدید شروع کن
                if (length > maxWidth && currentLine !== '') {
                    lines.push(currentLine.trim());
                    currentLine = words[i] + ' ';
                } else {
                    currentLine += words[i] + ' ';
                }
            }
            // اضافه کردن خط آخر
            lines.push(currentLine.trim());

            // 2. ساخت HTML نهایی با tspan و dy
            let finalHtml = '';
            lines.forEach((text, index) => {
                // dy برای هر خط بعدی مقدار lineHeight را اضافه می‌کند
                finalHtml += `<tspan x="0" dy="${index === 0 ? 0 : lineHeight}">${text}</tspan>`;
            });

            this.textElement.innerHTML = finalHtml;
        }
        this.setGraphButtonState(true);
    },
    setupRectangles: function() {
        this.setupOneRectangle('Rectangle_97');
        this.setupOneRectangle('Rectangle_97-2');
        this.setupOneRectangle('Rectangle_97-3');
        this.setupOneRectangle('Rectangle_97-4');
        this.setupOneRectangle('Rectangle_97-5');
        this.setupOneRectangle('Rectangle_97-6');
    },

    setupOneRectangle: function(id) {
        const element = document.getElementById(id);
        const data = this.descriptions[id];
        const self = this;
        if (!element || !data) return;

        element.addEventListener('mouseenter', function() {
            if (self.selectedId !== id) {
                const rect = element.querySelector('rect[stroke="none"]');
                if (rect) rect.setAttribute('fill', self.colors.hover);
            }
        });

        element.addEventListener('mouseleave', function() {
            if (self.selectedId === id) {
                const rect = element.querySelector('rect[stroke="none"]');
                if (rect) rect.setAttribute('fill', self.colors.selected);
            } else {
                const rect = element.querySelector('rect[stroke="none"]');
                if (rect) rect.setAttribute('fill', data.color);
            }
        });

        element.addEventListener('click', function() {
            self.selectOption(id);
        });
    },

    selectOption: function(id) {
        const self = this;

        if (this.selectedId === id) {
            this.selectedId = null;
            this.setGraphButtonState(false);
            const element = document.getElementById(id);
            if (element) {
                const rect = element.querySelector('rect[stroke="none"]');
                if (rect) rect.setAttribute('fill', this.descriptions[id].color);
            }
            if (this.textElement) this.textElement.innerHTML = '';
            return;
        }

        Object.keys(this.descriptions).forEach(function(key) {
            const el = document.getElementById(key);
            if (el) {
                const rect = el.querySelector('rect[stroke="none"]');
                if (rect) rect.setAttribute('fill', self.descriptions[key].color);
            }
        });

        this.selectedId = id;
        const element = document.getElementById(id);
        if (element) {
            const rect = element.querySelector('rect[stroke="none"]');
            if (rect) rect.setAttribute('fill', this.colors.selected);
        }

        this.fetchDataAndShow(id);
    },

    setGraphButtonState: function(enabled) {
        const rect = this.graphBtn.querySelector('rect[stroke="none"]');
        if (rect) {
            rect.setAttribute('fill', enabled ? this.colors.graphNormal : this.colors.graphDisabled);
        }
        this.graphBtn.style.cursor = enabled ? 'pointer' : 'default';
    }
};

document.addEventListener('DOMContentLoaded', function() {
    DGAManager.init();
});