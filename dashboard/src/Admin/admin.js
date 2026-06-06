// --- Initial Setup ---
const userNameElement = document.getElementById('user-name');
const lastLoginElement = document.getElementById('last-login');
const currentIpElement = document.getElementById('current-ip');
const loginLogTableBody = document.querySelector('#login-log-table tbody');
const signOutButton = document.getElementById('signOutBtn');
const homeButton = document.getElementById('homeBtn');
const userInitialElement = document.getElementById('user-initial');

// Page URLs
const loginPageUrl = '../Login/Login.html';
const homePageUrl = '../HOME/index.html'; // <-- آدرس صفحه هوم

// --- Helper Functions ---
function getFormattedDateTime(date) {
    if (!date) return '--';
    const options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };
    return new Date(date).toLocaleString('en-US', options);
}

function getIpAddress() {
    return '192.168.1.100';
}

function saveLoginLog(ip, loginTime, logoutTime = null, status = 'Login') {
    let logs = JSON.parse(localStorage.getItem('loginLogs')) || [];
    const newLog = {
        id: Date.now(),
        ip: ip,
        loginTime: loginTime ? loginTime.toISOString() : new Date().toISOString(),
        logoutTime: logoutTime ? logoutTime.toISOString() : null,
        status: status
    };
    logs.push(newLog);
    localStorage.setItem('loginLogs', JSON.stringify(logs));
    renderLoginLogs();
}

function updateLogoutTime(logId) {
    let logs = JSON.parse(localStorage.getItem('loginLogs')) || [];
    const logIndex = logs.findIndex(log => log.id === logId);

    if (logIndex !== -1 && logs[logIndex].logoutTime === null) {
        const now = new Date();
        logs[logIndex].logoutTime = now.toISOString();
        localStorage.setItem('loginLogs', JSON.stringify(logs));
        renderLoginLogs();
        return { ...logs[logIndex], logoutTimestamp: now };
    }
    return null;
}

function renderLoginLogs() {
    let logs = JSON.parse(localStorage.getItem('loginLogs')) || [];
    loginLogTableBody.innerHTML = '';

    logs.sort((a, b) => new Date(b.loginTime) - new Date(a.loginTime));

    logs.forEach(log => {
        const row = loginLogTableBody.insertRow();
        row.setAttribute('data-log-id', log.id);

        const loginCell = row.insertCell();
        loginCell.textContent = getFormattedDateTime(log.loginTime);

        const logoutCell = row.insertCell();
        logoutCell.textContent = getFormattedDateTime(log.logoutTime);

        const ipCell = row.insertCell();
        ipCell.innerHTML = `<span class="ip-address">${log.ip}</span>`;

        const statusCell = row.insertCell();
        statusCell.textContent = log.status;

        const actionCell = row.insertCell();
        if (log.logoutTime === null && log.status === 'Login') {
            const logoutBtnInTable = document.createElement('button');
            logoutBtnInTable.textContent = 'Log Out';
            logoutBtnInTable.className = 'sign-out-button';
            logoutBtnInTable.style.backgroundColor = '#f39c12';
            logoutBtnInTable.style.padding = '5px 10px';
            logoutBtnInTable.style.fontSize = '0.9em';
            logoutBtnInTable.style.marginTop = '0';
            logoutBtnInTable.style.alignSelf = 'auto';
            logoutBtnInTable.style.width = 'auto';

            logoutBtnInTable.onclick = (e) => {
                e.stopPropagation();
                const updatedLogInfo = updateLogoutTime(log.id);
                if (updatedLogInfo) {
                    lastLoginElement.textContent = getFormattedDateTime(updatedLogInfo.logoutTimestamp);
                    renderLoginLogs();
                }
            };
            actionCell.appendChild(logoutBtnInTable);
        } else {
            actionCell.textContent = log.logoutTime ? 'Logged Out' : '';
        }
    });
}

// --- Main Functions ---
function initializeDashboard() {
    const currentUserName = "Sarah";
    userNameElement.textContent = currentUserName;
    userInitialElement.textContent = currentUserName.charAt(0);

    const currentIp = getIpAddress();
    currentIpElement.textContent = currentIp;

    let logs = JSON.parse(localStorage.getItem('loginLogs')) || [];
    const activeLogin = logs.find(log => log.ip === currentIp && log.logoutTime === null && log.status === 'Login');

    const now = new Date();
    const formattedNow = getFormattedDateTime(now);

    if (activeLogin) {
        lastLoginElement.textContent = getFormattedDateTime(activeLogin.loginTime);
        signOutButton.disabled = false;
    } else {
        saveLoginLog(currentIp, now);
        lastLoginElement.textContent = formattedNow;
        signOutButton.disabled = false;
    }

    renderLoginLogs();
}

// --- Event Listeners ---
homeButton.addEventListener('click', () => {
    window.location.href = homePageUrl;
});

signOutButton.addEventListener('click', () => {
    const currentIp = getIpAddress();
    let logs = JSON.parse(localStorage.getItem('loginLogs')) || [];
    const activeLogIndex = logs.findIndex(log => log.ip === currentIp && log.logoutTime === null && log.status === 'Login');

    if (activeLogIndex !== -1) {
        const updatedLogInfo = updateLogoutTime(logs[activeLogIndex].id);
        if (updatedLogInfo) {
            console.log("User signed out successfully.");
            window.location.href = loginPageUrl;
        } else {
            console.error("Error recording logout time.");
            window.location.href = loginPageUrl;
        }
    } else {
        console.warn("No active login found.");
        window.location.href = loginPageUrl;
    }
});

document.addEventListener('DOMContentLoaded', initializeDashboard);