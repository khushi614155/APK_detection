let safetyChartInstance = null;

async function fetchDashboardData() {
    try {
        const response = await fetch("/api/dashboard-data");
        const data = await response.json();
        updateDashboard(data);
    } catch (error) {
        console.warn("API not found, using placeholder data.");
        updateDashboard({
            totalApksScanned: 150,
            maliciousDetected: 12,
            safetyDistribution: { safe: 100, warning: 30, malicious: 20 }
        });
    }
}

function updateDashboard(data) {
    document.getElementById("totalApksScanned").innerText = data.totalApksScanned;
    document.getElementById("maliciousDetected").innerText = data.maliciousDetected;
    renderSafetyChart(data.safetyDistribution);
}

function renderSafetyChart(safetyData) {
    const ctx = document.getElementById("safetyChart").getContext("2d");
    if (safetyChartInstance) safetyChartInstance.destroy();
    safetyChartInstance = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Safe", "Warning", "Malicious"],
            datasets: [{
                data: [safetyData.safe, safetyData.warning, safetyData.malicious],
                backgroundColor: ["#44ff44", "#ffaa00", "#ff4444"]
            }]
        }
    });
}