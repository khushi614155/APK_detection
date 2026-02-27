// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    if (pageId === 'dashboard') fetchDashboardData();
}

function toggleMobileMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// Single Upload Logic
const singleUploadZone = document.getElementById('singleUploadZone');
const apkInput = document.getElementById('apkFile');

singleUploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.apk')) handleFileSelect(file);
});

async function handleFileSelect(file) {
    // Show progress and trigger scan
    document.getElementById('statusIndicator').classList.remove('hidden');
    startScan(file);
}

async function startScan(file) {
    const formData = new FormData();
    formData.append("apkFile", file);
    try {
        const response = await fetch("/analyze_apk", { method: "POST", body: formData });
        const result = await response.json();
        localStorage.setItem("apkScanResult", JSON.stringify(result));
        displayResultPreview(result);
    } catch (err) {
        console.error("Scan failed", err);
    }
}

function displayResultPreview(result) {
    const scanResult = document.getElementById('scanResult');
    const resultContent = document.getElementById('resultContent');
    scanResult.classList.remove('hidden');
    resultContent.innerHTML = result.malicious ? 
        `<h4 class="text-red-500">Malicious Detected!</h4>` : 
        `<h4 class="text-green-500">Safe APK</h4>`;
}