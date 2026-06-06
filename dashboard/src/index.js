const form = document.getElementById('loginForm');
const errorMsg = document.getElementById('error');
const passwordInput = document.getElementById('password');
const eyeIconSvg = document.getElementById('eyeIcon'); // گرفتن خود المان SVG
const strikeThroughPath = document.getElementById('strikeThrough'); // گرفتن خط مورب

function togglePasswordVisibility() {
    const isPasswordVisible = passwordInput.getAttribute('type') === 'text';

    // تغییر نوع input
    passwordInput.setAttribute('type', isPasswordVisible ? 'password' : 'text');

    // نمایش/پنهان کردن خط مورب
    strikeThroughPath.style.display = isPasswordVisible ? 'none' : 'block';

    // تغییر آیکن چشم (اگر بخواهیم آیکن متفاوتی نمایش دهیم)
    // فعلا فقط خط رو اضافه/حذف می‌کنیم، خود آیکن چشم ثابت می‌مونه
    // اگر بخوایم آیکن هم عوض شه، باید دو تا SVG جدا داشته باشیم یا از فونت آیکن استفاده کنیم
}

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default form submission

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    errorMsg.textContent = ""; // Clear previous error message

    if (!username || !password) {
        errorMsg.textContent = "Please fill in all fields.";
        return; // Stop if fields are empty
    }

    // --- Dummy Login Logic ---
    if (username === "admin" && password === "admin") {
        window.location.href = "../HOME/index.html"; 
        // Redirect logic here...
    } else {
        errorMsg.textContent = "Incorrect username or password.";
    }
});

// اضافه کردن event listener به کل section مربوط به آیکن چشم
document.querySelector('.password-toggle').addEventListener('click', togglePasswordVisibility);


form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default form submission

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Clear previous error message
    errorMsg.textContent = "";

    if (!username || !password) {
        errorMsg.textContent = "Please fill in all fields.";
        return; // Stop if fields are empty
    }

    // --- Dummy Login Logic ---
    // Replace this with your actual authentication logic (e.g., API call)
    if (username === "admin" && password === "1234") {
        alert("Login successful!");
        // Redirect to dashboard or another page upon successful login
        // window.location.href = "dashboard.html";
    } else {
        errorMsg.textContent = "Incorrect username or password.";
    }
});
