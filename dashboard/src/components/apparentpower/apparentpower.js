
// گیج سرعت
const needle = document.getElementById('needle');
const valueBox = document.getElementById('valueBox');

function updateSpeedometer() {
    const speed = Math.floor(Math.random() * 106);
    const maxSpeed = 106;
    const angle = -90 + (speed / maxSpeed) * 180;
    
    // موقعیت جدید عقربه
    const moveX = 72;   // راست (مثبت = راست‌تر)
    const moveY = 85;    // پایین (مثبت = پایین‌تر)
    
    if (needle) {
        // اول جابجایی، بعد چرخش
        needle.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${angle}deg)`;
    }
    
    if (valueBox) {
        valueBox.textContent = speed + "MVA";
    }
}


// اجرای اولیه و تکرار
updateSpeedometer();
setInterval(updateSpeedometer, 2000);


