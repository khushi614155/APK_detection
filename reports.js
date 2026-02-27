document.addEventListener("DOMContentLoaded", () => {
    const reportData = {
        title: "APK Guardian Security Report",
        score: "85/100",
        threats: ["Excessive permissions", "Unencrypted network calls"],
    };

    // PDF Export
    window.downloadPDF = () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        doc.text(reportData.title, 20, 20);
        doc.text(`Score: ${reportData.score}`, 20, 30);
        doc.save("Security_Report.pdf");
    };

    // CSV Export
    window.downloadCSV = () => {
        let csv = "Section,Details\nTitle," + reportData.title + "\nScore," + reportData.score;
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Report.csv";
        a.click();
    };
});