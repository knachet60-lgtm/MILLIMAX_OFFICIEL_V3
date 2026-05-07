const fs = require('fs');
let content = fs.readFileSync('c:/Users/DELL/Desktop/MILLIMAX_OFFICIEL_V3/script.js', 'utf8');

const replacement = `// ===== MILLI ANALYSIS ENHANCED SIMULATION =====
let milliComplete = false;
let milliRunning = false;
let runMaxAfterMilli = false;

function simulateMilli() {
    if (milliComplete || milliRunning) return;
    milliRunning = true;

    const status = document.getElementById('milli-status');
    const results = document.getElementById('milli-results');
    const details = document.getElementById('milli-details');
    const progress = document.getElementById('milli-progress');
    const progressFill = document.getElementById('milli-progress-fill');
    const btnMax = document.getElementById('btn-max');
    const dropzone = document.getElementById('dropzone');

    if (!status) return;

    // Phase 1: Importing
    status.textContent = 'Import des fichiers en cours...';
    status.classList.add('active');
    dropzone.style.borderColor = 'rgba(0, 229, 255, 0.4)';
    dropzone.style.pointerEvents = 'none';
    showToast('Import de 3 fichiers détectés (DCE, BPU, CCTP)', 'info');

    if (progress) {
        progress.classList.remove('hidden');
        setTimeout(() => { progressFill.style.width = '20%'; }, 100);
    }

    // Phase 2: Scanning
    setTimeout(() => {
        status.textContent = 'Scan IA des documents PDF...';
        if (progressFill) progressFill.style.width = '40%';
        showToast('OCR et extraction des données en cours...', 'info');
    }, 1200);

    // Phase 3: Analyzing
    setTimeout(() => {
        status.textContent = 'Analyse des 145 lignes de prix...';
        if (progressFill) progressFill.style.width = '65%';
    }, 2400);

    // Phase 4: Detecting anomalies
    setTimeout(() => {
        status.textContent = 'Détection des anomalies de quantités...';
        if (progressFill) progressFill.style.width = '85%';
    }, 3500);

    // Phase 5: Complete
    setTimeout(() => {
        status.textContent = 'Analyse terminée';
        if (progressFill) progressFill.style.width = '100%';

        // Show results with staggered animation
        if (results) {
            results.classList.remove('hidden');
            results.querySelectorAll('.alert').forEach((alert, i) => {
                alert.style.animationDelay = \`\${i * 0.2}s\`;
            });
        }

        // Show details table with fade
        if (details) {
            details.classList.remove('hidden');
            details.style.animation = 'fadeInUp 0.5s ease-out 0.6s both';
        }

        // Enable MAX button with animation
        if (btnMax) {
            btnMax.classList.remove('btn-disabled');
            btnMax.classList.add('btn-red');
            btnMax.style.animation = 'pulse-btn 2s ease-in-out infinite';
        }

        // Update dropzone
        dropzone.style.borderColor = 'rgba(34, 197, 94, 0.4)';
        dropzone.style.borderStyle = 'solid';
        dropzone.style.cursor = 'default';

        showToast('Analyse complète ! 12 anomalies détectées et corrigées.', 'success');

        sendAnalysisWebhook({
            source: 'app.html',
            analysedLines: 145,
            anomalies: 12,
            missingUnitPrices: 3,
            dryCost: 108010,
            createdAt: new Date().toISOString()
        });

        milliComplete = true;
        milliRunning = false;

        if (runMaxAfterMilli) {
            runMaxAfterMilli = false;
            setTimeout(simulateMax, 450);
        }
    }, 4500);
}
`;

const startIndex = content.indexOf('// ===== MILLI ANALYSIS');
const endIndex = content.indexOf('// ===== MAX OPTIMIZATION');

if (startIndex !== -1 && endIndex !== -1) {
    const newContent = content.substring(0, startIndex) + replacement + content.substring(endIndex);
    fs.writeFileSync('c:/Users/DELL/Desktop/MILLIMAX_OFFICIEL_V3/script.js', newContent);
    console.log("Replaced successfully!");
} else {
    console.log("Could not find start or end index.");
}
