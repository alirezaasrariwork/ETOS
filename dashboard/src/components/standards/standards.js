
// استاندارد ها 

const DGAManager = {
    
    // توضیحات هر استاندارد
    descriptions: {
        'Rectangle_97': {
            text: '<tspan x="0" y="0">You can view the absolute</tspan><tspan x="0" y="33">values of the dissolved gas</tspan><tspan x="0" y="66">analysis here</tspan>',
            page: '../ABS,VALUES/abs.html',
            color: '#d1e5ff'
        },
        'Rectangle_97-2': {
            text: '<tspan x="0" y="0">You can view the rate of</tspan><tspan x="0" y="33">increase of the key gases</tspan><tspan x="0" y="66">here</tspan>',
            page: 'rates.html',
            color: '#f1f7ff'
        },
        'Rectangle_97-3': {
            text: '<tspan x="0" y="0">You can view the Duval</tspan><tspan x="0" y="33">triangle analysis results</tspan><tspan x="0" y="66">here</tspan>',
            page: 'duval.html',
            color: '#d1e5ff'
        },
        'Rectangle_97-4': {
            text: '<tspan x="0" y="0">You can view the Rogers</tspan><tspan x="0" y="33">ratio analysis results</tspan><tspan x="0" y="66">here</tspan>',
            page: 'rogers.html',
            color: '#f1f7ff'
        },
        'Rectangle_97-5': {
            text: '<tspan x="0" y="0">You can view the Dornenburg</tspan><tspan x="0" y="33">ratio analysis results</tspan><tspan x="0" y="66">here</tspan>',
            page: 'dornenburg.html',
            color: '#d1e5ff'
        },
        'Rectangle_97-6': {
            text: '<tspan x="0" y="0">You can view the IEC 60599</tspan><tspan x="0" y="33">analysis results</tspan><tspan x="0" y="66">here</tspan>',
            page: 'iec.html',
            color: '#f1f7ff'
        }
    },
    
    // رنگ‌ها
    colors: {
        normal: ['#A5CBFC', '#f1f7ff'],
        hover: '#8BA6FF',
        selected: '#2383ff',
        graphNormal: '#2383ff',
        graphDisabled: '#888888'
    },
    
    // متغیرها
    selectedId: null,
    textElement: null,
    graphBtn: null,
    
    // مقداردهی اولیه
   // مقداردهی اولیه
init: function() {
    this.textElement = document.getElementById('You_can_view_the_absolute_values_of_the_dissolved_gas_analysis_here_');
    this.graphBtn = document.getElementById('Component_25_1');
    if (!this.textElement || !this.graphBtn) {
        console.error('Required elements not found');
        return;
    }
    this.setupRectangles();
    this.setGraphButtonState();
    
    // ✅ اضافه شد - رویداد کلیک دکمه گراف
    this.graphBtn.addEventListener('click', function() {
        const page = DGAManager.descriptions[DGAManager.selectedId]?.page;
        if (page) {
            window.location.href = page;
        }
    });
    
    console.log('DGA Manager initialized');
},
    // ریست کردن همه رنگ‌ها
    resetAllColors: function() {
        const self = this;
        Object.keys(this.descriptions).forEach(function(id) {
            const element = document.getElementById(id);
            if (element && self.selectedId !== id) {
                const rect = element.querySelector('rect[stroke="none"]');
                if (rect) {
                    rect.setAttribute('fill', self.descriptions[id].color);
                }
            }
        });
    },
    

    
    // تنظیم مستطیل‌ها
    setupRectangles: function() {
        const self = this;
        
        // Rectangle_97
        this.setupOneRectangle('Rectangle_97');
        // Rectangle_97-2
        this.setupOneRectangle('Rectangle_97-2');
        // Rectangle_97-3
        this.setupOneRectangle('Rectangle_97-3');
        // Rectangle_97-4
        this.setupOneRectangle('Rectangle_97-4');
        // Rectangle_97-5
        this.setupOneRectangle('Rectangle_97-5');
        // Rectangle_97-6
        this.setupOneRectangle('Rectangle_97-6');
    },
    
  // تنظیم یک مستطیل
// تنظیم یک مستطیل
setupOneRectangle: function(id) {
    const element = document.getElementById(id);
    const data = this.descriptions[id];
    const self = this;
    
    if (!element || !data) return;
    
    // رویداد موس رفتن روی گزینه
    element.addEventListener('mouseenter', function() {
        
        // اگر این گزینه انتخاب نشده، رنگ هاور بده
        if (self.selectedId !== id) {
            const rect = element.querySelector('rect[stroke="none"]');
            if (rect) {
                rect.setAttribute('fill', self.colors.hover);
            }
        }
        
     
    });
    
    // رویداد موس رفتن از روی گزینه
    element.addEventListener('mouseleave', function() {
        
        // اگر این گزینه انتخاب شده، رنگ آبی بماند
        if (self.selectedId === id) {
            const rect = element.querySelector('rect[stroke="none"]');
            if (rect) {
                rect.setAttribute('fill', self.colors.selected);
            }
        } else {
            // اگر انتخاب نشده، رنگ اصلی برگردد
            const rect = element.querySelector('rect[stroke="none"]');
            if (rect) {
                rect.setAttribute('fill', data.color);
            }
        }
    });
    
    // رویداد کلیک
    element.addEventListener('click', function() {
        self.selectOption(id);

           // توضیحات را نشان بده
        if (self.textElement) {
            self.textElement.innerHTML = data.text;
        }
    });
},
    
    // انتخاب گزینه
    selectOption: function(id) {
        const self = this;
        
        // اگر همان گزینه دوباره کلیک شد
        if (this.selectedId === id) {
            this.selectedId = null;
            this.setGraphButtonState(false);
            // برگرداندن رنگ به حالت عادی
            const element = document.getElementById(id);
            if (element) {
                const rect = element.querySelector('rect[stroke="none"]');
                if (rect) {
                    rect.setAttribute('fill', this.descriptions[id].color);
                }
            }
            return;
        }
        
        // برگرداندن رنگ همه گزینه‌ها
        Object.keys(this.descriptions).forEach(function(key) {
            const el = document.getElementById(key);
            if (el) {
                const rect = el.querySelector('rect[stroke="none"]');
                if (rect) {
                    rect.setAttribute('fill', self.descriptions[key].color);
                }
            }
        });
        
        // انتخاب گزینه جدید
        this.selectedId = id;
        const element = document.getElementById(id);
        if (element) {
            const rect = element.querySelector('rect[stroke="none"]');
            if (rect) {
                rect.setAttribute('fill', this.colors.selected);
            }
        }
        
        // فعال کردن دکمه Graph
        this.setGraphButtonState(true);
    },
    
    // تنظیم وضعیت دکمه Graph
    setGraphButtonState: function(enabled) {
        const rect = this.graphBtn.querySelector('rect[stroke="none"]');
        if (rect) {
            rect.setAttribute('fill', enabled ? this.colors.graphNormal : this.colors.graphDisabled);
        }
        this.graphBtn.style.cursor = enabled ? 'pointer' : 'default';
    }
};

// اجرا در شروع
document.addEventListener('DOMContentLoaded', function() {
    DGAManager.init();
});


// 