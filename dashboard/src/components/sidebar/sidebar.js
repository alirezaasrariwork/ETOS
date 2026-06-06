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
            window.location.href = 'index.html';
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

