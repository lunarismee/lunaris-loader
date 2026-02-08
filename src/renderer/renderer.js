// DOM Elements
const statusCard = document.getElementById('status-card');
const progressCard = document.getElementById('progress-card');
const updateInfoCard = document.getElementById('update-info-card');
const statusMessage = document.getElementById('status-message');
const progressFill = document.getElementById('progress-fill');
const progressPercent = document.getElementById('progress-percent');
const progressLabel = document.getElementById('progress-label');
const progressDetails = document.getElementById('progress-details');
const downloadSpeed = document.getElementById('download-speed');
const newVersionEl = document.getElementById('new-version');
const versionBadge = document.getElementById('version-badge');

// Buttons
const checkBtn = document.getElementById('check-btn');
const downloadBtn = document.getElementById('download-btn');
const installBtn = document.getElementById('install-btn');

// Window controls
const minimizeBtn = document.getElementById('minimize-btn');
const maximizeBtn = document.getElementById('maximize-btn');
const closeBtn = document.getElementById('close-btn');

// State
let currentVersion = '1.0.0';

// Initialize
init();

function init() {
    // Lấy version hiện tại
    window.electronAPI.getVersion();
    window.electronAPI.onAppVersion((version) => {
        currentVersion = version;
        versionBadge.textContent = `v${version}`;
    });

    // Event listeners
    checkBtn.addEventListener('click', checkForUpdates);
    downloadBtn.addEventListener('click', downloadUpdate);
    installBtn.addEventListener('click', installUpdate);

    minimizeBtn.addEventListener('click', () => window.electronAPI.minimizeWindow());
    maximizeBtn.addEventListener('click', () => window.electronAPI.maximizeWindow());
    closeBtn.addEventListener('click', () => window.electronAPI.closeWindow());

    // Lắng nghe update status
    window.electronAPI.onUpdateStatus(handleUpdateStatus);
}

function checkForUpdates() {
    updateStatus('checking', 'Đang kiểm tra cập nhật...');
    checkBtn.disabled = true;
    window.electronAPI.checkUpdate();
}

function downloadUpdate() {
    showProgressCard();
    downloadBtn.classList.add('hidden');
    window.electronAPI.downloadUpdate();
}

function installUpdate() {
    window.electronAPI.installUpdate();
}

function handleUpdateStatus({ event, data }) {
    console.log('Update status:', event, data);

    switch (event) {
        case 'checking':
            updateStatus('checking', data);
            checkBtn.disabled = true;
            break;

        case 'update-available':
            updateStatus('success', data.message);
            showUpdateInfo(data.version);
            downloadBtn.classList.remove('hidden');
            checkBtn.classList.add('hidden');
            checkBtn.disabled = false;
            break;

        case 'update-not-available':
            updateStatus('info', data);
            checkBtn.disabled = false;
            setTimeout(() => {
                resetUI();
            }, 3000);
            break;

        case 'download-progress':
            updateProgress(data);
            break;

        case 'update-downloaded':
            hideProgressCard();
            updateStatus('success', data);
            installBtn.classList.remove('hidden');
            downloadBtn.classList.add('hidden');
            break;

        case 'error':
            updateStatus('error', data);
            checkBtn.disabled = false;
            hideProgressCard();
            downloadBtn.classList.add('hidden');
            break;
    }
}

function updateStatus(type, message) {
    const spinner = statusMessage.querySelector('.spinner');
    const text = statusMessage.querySelector('span');

    // Ẩn/hiện spinner
    if (type === 'checking') {
        spinner.style.display = 'block';
    } else {
        spinner.style.display = 'none';
    }

    // Cập nhật text
    if (typeof message === 'object' && message.message) {
        text.textContent = message.message;
    } else {
        text.textContent = message;
    }

    // Thêm animation
    statusCard.style.animation = 'none';
    setTimeout(() => {
        statusCard.style.animation = 'slideUp 0.4s ease';
    }, 10);
}

function showUpdateInfo(version) {
    newVersionEl.textContent = `Version ${version}`;
    updateInfoCard.classList.remove('hidden');
    updateInfoCard.style.animation = 'slideUp 0.6s ease';
}

function showProgressCard() {
    progressCard.classList.remove('hidden');
    progressCard.style.animation = 'slideUp 0.6s ease';
}

function hideProgressCard() {
    progressCard.classList.add('hidden');
}

function updateProgress(data) {
    const { percent, transferred, total, speed } = data;

    // Update progress bar
    progressFill.style.width = `${percent}%`;
    progressPercent.textContent = `${percent}%`;

    // Update details
    progressDetails.innerHTML = `
        <span>${transferred} MB / ${total} MB</span>
        <span id="download-speed">${speed} MB/s</span>
    `;

    // Update label
    if (percent < 100) {
        progressLabel.textContent = 'Đang tải xuống...';
    } else {
        progressLabel.textContent = 'Hoàn thành';
    }
}

function resetUI() {
    updateInfoCard.classList.add('hidden');
    progressCard.classList.add('hidden');
    downloadBtn.classList.add('hidden');
    installBtn.classList.add('hidden');
    checkBtn.classList.remove('hidden');
    checkBtn.disabled = false;
}

// Animations
function addPulseAnimation(element) {
    element.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Thêm CSS animation cho pulse
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
`;
document.head.appendChild(style);
