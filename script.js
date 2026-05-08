// ===== MILLIMAX AI - CLEANED & OPTIMIZED SCRIPT =====
// All encoding corruption removed, duplicates eliminated, fully functional v3

function getMillimaxConfig() {
    return window.MILLIMAX_CONFIG || {};
}

async function postWebhook(url, payload) {
    if (!url) return { skipped: true };
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`Webhook error ${response.status}`);
    return response;
}

async function postJson(url, payload) {
    if (!url) throw new Error('Missing API URL');
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`API error ${response.status}`);
    return response.json();
}

// ===== CONTACT FUNCTION (SINGLE DEFINITION - NO DUPLICATES) =====
function contact() {
    const choice = confirm("Voulez-vous ouvrir WhatsApp pour contacter MILLIMAX ?");
    if (choice) {
        window.open("https://wa.me/212600000000", "_blank");
    } else {
        alert("Vous pouvez nous contacter plus tard.");
    }
}

// ===== PAGE LOAD ANIMATION =====
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('page-loaded');
    document.querySelectorAll('.hero-stat').forEach((stat, i) => {
        stat.style.animationDelay = `${0.4 + i * 0.12}s`;
    });
    animateCounters();
    initTypingEffects();
    initRoiCalculator();
    initServicesDatabase();
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;
if (navbar) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        navbar.classList.toggle('scrolled', currentScroll > 30);
        if (currentScroll > 200) {
            if (currentScroll > lastScroll + 5) {
                navbar.style.transform = 'translateY(-100%)';
            } else if (currentScroll < lastScroll - 5) {
                navbar.style.transform = 'translateY(0)';
            }
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    });
}

// ===== MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        menuToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.textContent = '☰';
        });
    });
}

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const siblings = entry.target.parentElement.querySelectorAll('.anim-fade-up');
            let delay = 0;
            siblings.forEach((sib, i) => {
                if (sib === entry.target) delay = i * 0.08;
            });
            entry.target.style.transitionDelay = `${delay}s`;
            entry.target.classList.add('visible');
            animObserver.unobserve(entry.target);
        }
    });
}, observerOptions);
document.querySelectorAll('.anim-fade-up').forEach(el => animObserver.observe(el));

// ===== ANIMATED COUNTERS =====
function animateCounters() {
    document.querySelectorAll('.hero-stat .number').forEach(el => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = el.textContent;
                    const match = text.match(/(\d+)/);
                    if (match) {
                        animateNumber(el, parseInt(match[1]), text, match.index);
                    }
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(el);
    });
}

function animateNumber(el, target, template, numStart) {
    const duration = 1800;
    const start = performance.now();
    const numStr = target.toString();
    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.innerHTML = el.innerHTML.replace(/\d+/, current);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ===== TYPING EFFECT =====
function initTypingEffects() {
    document.querySelectorAll('[data-typing]').forEach(el => {
        const text = el.getAttribute('data-typing');
        el.textContent = '';
        el.style.borderRight = '2px solid var(--cyan)';
        let i = 0;
        const interval = setInterval(() => {
            el.textContent += text[i];
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                setTimeout(() => { el.style.borderRight = 'none'; }, 1500);
            }
        }, 50);
    });
}

// ===== TOAST NOTIFICATION SYSTEM =====
function showToast(message, type = 'info', duration = 4000) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = 'position:fixed;top:88px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:10px;pointer-events:none;';
        document.body.appendChild(container);
    }

    const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
    const colors = {
        success: 'rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.3);color:#4ade80',
        error: 'rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.3);color:#f87171',
        info: 'rgba(0,229,255,0.12);border:1px solid rgba(0,229,255,0.3);color:#00E5FF',
        warning: 'rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.3);color:#fbbf24'
    };
    const toastType = Object.prototype.hasOwnProperty.call(icons, type) ? type : 'info';

    const toast = document.createElement('div');
    toast.style.cssText = `background:${colors[toastType]};backdrop-filter:blur(16px);padding:14px 20px;border-radius:12px;font-size:0.85rem;display:flex;align-items:center;gap:10px;pointer-events:auto;transform:translateX(120%);transition:transform 0.4s cubic-bezier(0.4,0,0.2,1),opacity 0.3s;opacity:0;min-width:280px;box-shadow:0 8px 30px rgba(0,0,0,0.3);`;

    const icon = document.createElement('span');
    icon.style.fontSize = '1.1rem';
    icon.textContent = icons[toastType];

    const text = document.createElement('span');
    text.textContent = String(message ?? '');

    toast.append(icon, text);
    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
    });

    setTimeout(() => {
        toast.style.transform = 'translateX(120%)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 400);
    }, duration);
}

// ===== MILLI ANALYSIS SIMULATION =====
let milliComplete = false;
let milliRunning = false;
let runMaxAfterMilli = false;
const MILLI_DRY_COST = 582500;
const MILLI_PROJECT_LINES = [
    { poste: '1.1', designation: 'Terrassement en pleine masse', unit: 'm³', qty: 450, pu: 115, total: 51750 },
    { poste: '1.2', designation: 'Béton armé B25 fondations', unit: 'm³', qty: 120, pu: 1350, total: 162000 },
    { poste: '2.1', designation: 'Maçonnerie agglos 20 cm', unit: 'm²', qty: 680, pu: 215, total: 146200 },
    { poste: '3.1', designation: 'Plancher corps creux complet', unit: 'm²', qty: 420, pu: 445, total: 186900 },
    { poste: '4.1', designation: 'Étanchéité bicouche toiture terrasse', unit: 'm²', qty: 310, pu: 115, total: 35650 }
];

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
    const docActions = document.getElementById('milli-doc-actions');

    if (!status) {
        milliRunning = false;
        return;
    }

    status.textContent = '📥 Import des fichiers en cours...';
    status.classList.add('active');
    if (dropzone) {
        dropzone.style.borderColor = 'rgba(0, 229, 255, 0.4)';
        dropzone.style.pointerEvents = 'none';
    }
    showToast('Import de 3 fichiers détectés (DCE, BPU, CCTP)', 'info');

    if (progress) {
        progress.classList.remove('hidden');
        setTimeout(() => { if (progressFill) progressFill.style.width = '20%'; }, 100);
    }

    setTimeout(() => {
        status.textContent = '🔍 Scan IA des documents PDF...';
        if (progressFill) progressFill.style.width = '40%';
        showToast('OCR et extraction des données en cours...', 'info');
    }, 1200);

    setTimeout(() => {
        status.textContent = '⚙️ Analyse des 145 lignes de prix...';
        if (progressFill) progressFill.style.width = '65%';
    }, 2400);

    setTimeout(() => {
        status.textContent = '⚠️ Détection des anomalies de quantités...';
        if (progressFill) progressFill.style.width = '85%';
    }, 3500);

    setTimeout(() => {
        status.textContent = '✅ Analyse complétée et corrigée';
        if (progressFill) progressFill.style.width = '100%';

        if (results) {
            results.classList.remove('hidden');
            results.querySelectorAll('.alert').forEach((alert, i) => {
                alert.style.animationDelay = `${i * 0.2}s`;
            });
        }

        if (details) {
            details.classList.remove('hidden');
            details.style.animation = 'fadeInUp 0.5s ease-out 0.6s both';
        }
        if (docActions) {
            docActions.classList.remove('hidden');
            docActions.style.animation = 'fadeInUp 0.5s ease-out 0.8s both';
        }

        if (btnMax) {
            btnMax.classList.remove('btn-disabled');
            btnMax.classList.add('btn-red');
            btnMax.style.animation = 'pulse-btn 2s ease-in-out infinite';
        }

        if (dropzone) {
            dropzone.style.borderColor = 'rgba(34, 197, 94, 0.4)';
            dropzone.style.borderStyle = 'solid';
            dropzone.style.cursor = 'default';
        }

        showToast('Analyse complétée avec corrections applicables.', 'success');

        sendAnalysisWebhook({
            source: 'app.html',
            analysedLines: 145,
            anomalies: 12,
            missingUnitPrices: 3,
            dryCost: MILLI_DRY_COST,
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

function sendAnalysisWebhook(payload) {
    const { analysisWebhookUrl } = getMillimaxConfig();
    postWebhook(analysisWebhookUrl, payload)
        .then((result) => {
            if (!result.skipped) {
                showToast('Analyse envoyée au workflow n8n.', 'success', 3000);
            }
        })
        .catch((err) => {
            console.warn('Webhook analyse indisponible:', err);
            showToast('Analyse conservée en local : webhook n8n indisponible.', 'warning', 5000);
        });
}

function downloadMilliDocument(type) {
    if (!milliComplete) {
        showToast('Lancez d\'abord l\'analyse MILLI.', 'warning');
        return;
    }

    const doc = buildMilliDocument(type);
    if (!doc) {
        showToast('Document indisponible.', 'error');
        return;
    }

    downloadTextFile(doc.filename, doc.content, doc.mime);
    showToast(`${doc.label} téléchargé.`, 'success', 2800);
}

function downloadMilliPack() {
    if (!milliComplete) {
        showToast('Lancez d\'abord l\'analyse MILLI.', 'warning');
        return;
    }

    const pack = buildMilliPackDocument();
    downloadTextFile(pack.filename, pack.content, pack.mime);
    showToast('Pack marché généré : CPS, BP et dossier technique.', 'success', 3500);
}

function buildMilliDocument(type) {
    const date = new Date().toLocaleDateString('fr-FR');
    const total = formatMadAmount(MILLI_DRY_COST);

    if (type === 'bp') {
        const header = 'Poste;Désignation;Unité;Quantité;Prix unitaire HT MAD;Total HT MAD';
        const rows = MILLI_PROJECT_LINES.map(line => [
            line.poste,
            line.designation,
            line.unit,
            line.qty,
            line.pu,
            line.total
        ].join(';'));
        return {
            label: 'Bordereau des prix',
            filename: `bp-marche-projet-millimax-${Date.now()}.csv`,
            mime: 'text/csv;charset=utf-8',
            content: [header, ...rows, `TOTAL;;;;;${MILLI_DRY_COST}`].join('\n')
        };
    }

    if (type === 'cps') {
        return {
            label: 'CPS',
            filename: `cps-marche-projet-millimax-${Date.now()}.doc`,
            mime: 'application/msword;charset=utf-8',
            content: buildMilliWordDocument('CPS - Cahier des prescriptions spéciales', buildMilliCpsSections(date, total))
        };
    }

    if (type === 'technique') {
        return {
            label: 'Dossier technique',
            filename: `dossier-technique-marche-millimax-${Date.now()}.doc`,
            mime: 'application/msword;charset=utf-8',
            content: buildMilliWordDocument('Dossier technique marché projet', buildMilliTechniqueSections(date, total))
        };
    }

    return null;
}

function buildMilliPackDocument() {
    const date = new Date().toLocaleDateString('fr-FR');
    const total = formatMadAmount(MILLI_DRY_COST);
    const content = [
        '<h2>1. CPS</h2>',
        ...buildMilliCpsSections(date, total),
        '<h2>2. BP / BPU</h2>',
        buildMilliBpHtmlTable(),
        '<h2>3. Dossier technique</h2>',
        ...buildMilliTechniqueSections(date, total)
    ];

    return {
        label: 'Pack marché',
        filename: `pack-marche-complet-millimax-${Date.now()}.doc`,
        mime: 'application/msword;charset=utf-8',
        content: buildMilliWordDocument('Pack marché projet MILLIMAX', content)
    };
}

function buildMilliCpsSections(date, total) {
    return [
        `<p><strong>Projet :</strong> Marché travaux bâtiment - Maroc<br><strong>Date :</strong> ${escapeHtml(date)}</p>`,
        '<h2>Article 1 - Objet du marché</h2>',
        '<p>Le présent CPS définit les prescriptions administratives et techniques applicables aux travaux analysés par MILLIMAX.</p>',
        '<h2>Article 2 - Pièces contractuelles</h2>',
        '<p>CPS, bordereau des prix, plans BET/architecte, planning, notes de calcul, fiches matériaux et procès-verbaux de réception.</p>',
        '<h2>Article 3 - Consistance des travaux</h2>',
        '<p>Terrassements, fondations, béton armé, maçonnerie, planchers, étanchéité toiture terrasse et sujétions de chantier.</p>',
        '<h2>Article 4 - Provenance et qualité des matériaux</h2>',
        '<p>Les matériaux seront de provenance marocaine lorsque disponibles et conformes aux normes applicables. Les substitutions devront être validées par la maîtrise d’œuvre.</p>',
        '<h2>Article 5 - Contrôle, essais et réception</h2>',
        '<p>Les ouvrages structurels nécessitent validation du ferraillage avant coulage, contrôle béton, réception des supports et levée des réserves.</p>',
        `<p><strong>Montant indicatif du déboursé sec analysé :</strong> ${escapeHtml(total)} HT.</p>`
    ];
}

function buildMilliTechniqueSections(date, total) {
    return [
        `<p><strong>Généré par :</strong> MILLIMAX - Analyse MILLI<br><strong>Date :</strong> ${escapeHtml(date)}</p>`,
        '<h2>Synthèse</h2>',
        '<ul><li>145 lignes de prix analysées</li><li>12 anomalies de quantités détectées et corrigées</li><li>3 postes sans prix unitaire signalés</li><li>Déboursé sec recalculé : ' + escapeHtml(total) + ' HT</li></ul>',
        '<h2>Postes clés</h2>',
        buildMilliBpHtmlTable(),
        '<h2>Risques à contrôler</h2>',
        '<ul><li>Accès chantier et évacuation des déblais</li><li>Validation BET avant bétonnage</li><li>Essais béton à 7 et 28 jours</li><li>Traitement des relevés d’étanchéité</li><li>Révision des prix acier/ciment avant engagement fournisseur</li></ul>',
        '<h2>Recommandation MILLIMAX</h2>',
        '<p>Demander au minimum trois devis détaillés et comparer les prix poste par poste avec la base services Maroc.</p>'
    ];
}

function buildMilliBpHtmlTable() {
    const rows = MILLI_PROJECT_LINES.map(line => `
        <tr>
            <td>${escapeHtml(line.poste)}</td>
            <td>${escapeHtml(line.designation)}</td>
            <td>${escapeHtml(line.unit)}</td>
            <td class="number">${escapeHtml(line.qty)}</td>
            <td class="number">${escapeHtml(formatMadAmount(line.pu))}</td>
            <td class="number">${escapeHtml(formatMadAmount(line.total))}</td>
        </tr>
    `).join('');

    return `
        <table>
            <thead>
                <tr>
                    <th>Poste</th>
                    <th>Désignation</th>
                    <th>Unité</th>
                    <th>Quantité</th>
                    <th>Prix unitaire HT</th>
                    <th>Total HT</th>
                </tr>
            </thead>
            <tbody>${rows}</tbody>
            <tfoot>
                <tr>
                    <td colspan="5" class="number"><strong>Total déboursé sec HT</strong></td>
                    <td class="number"><strong>${escapeHtml(formatMadAmount(MILLI_DRY_COST))}</strong></td>
                </tr>
            </tfoot>
        </table>
    `;
}

function buildMilliWordDocument(title, bodyHtml) {
    return [
        '<!doctype html>',
        '<html>',
        '<head>',
        '<meta charset="utf-8">',
        '<style>',
        'body{font-family:Arial,sans-serif;font-size:11pt;color:#111;line-height:1.45;}',
        'h1{font-size:20pt;margin:0 0 18px;color:#0f172a;text-transform:uppercase;}',
        'h2{font-size:13pt;margin:20px 0 8px;color:#0f766e;}',
        'p{margin:0 0 10px;}',
        'table{width:100%;border-collapse:collapse;margin:10px 0 18px;}',
        'th,td{border:1px solid #cbd5e1;padding:7px 8px;vertical-align:top;}',
        'th{background:#e2f3f3;color:#0f172a;text-align:left;}',
        '.number{text-align:right;}',
        '</style>',
        '</head>',
        '<body>',
        `<h1>${escapeHtml(title)}</h1>`,
        ...bodyHtml,
        '</body>',
        '</html>'
    ].join('\n');
}

function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
    const officeMime = /csv|excel|msword/i.test(mime);
    const payload = officeMime && !content.startsWith('\ufeff') ? `\ufeff${content}` : content;
    const blob = new Blob([payload], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function formatMadAmount(value) {
    return `${Number(value).toLocaleString('fr-FR')} MAD`;
}

// ===== MAX OPTIMIZATION SIMULATION =====
let maxCalculated = false;

function computeDryCostFromServices(priceMode = 'median') {
    try {
        if (!Array.isArray(servicesDataset) || !servicesDataset.length) {
            return MILLI_DRY_COST;
        }

        const keyByMode = {
            min: 'priceMin',
            median: 'priceMedian',
            max: 'priceMax'
        };
        const key = keyByMode[priceMode] || 'priceMedian';

        // Renforcer/corriger: somme robuste (ignore valeurs null/NaN)
        const sum = servicesDataset.reduce((acc, svc) => {
            const v = Number(svc && svc[key]);
            return acc + (Number.isFinite(v) ? v : 0);
        }, 0);

        // Sécurité: éviter total=0 (si base incomplète)
        return sum > 0 ? Math.round(sum) : MILLI_DRY_COST;
    } catch {
        return MILLI_DRY_COST;
    }
}

function simulateMax() {
    if (!milliComplete) {
        runMaxAfterMilli = true;
        if (!milliRunning) simulateMilli();
        showToast('Analyse MILLI lancée automatiquement avant MAX', 'info');
        return;
    }

    const maxResults = document.getElementById('max-results');
    const btnMax = document.getElementById('btn-max');
    const coeffInput = document.getElementById('coeff-input');
    const offerAmount = document.getElementById('offer-amount');
    const offerMargin = document.getElementById('offer-margin');
    const strategy = document.getElementById('strategy-select');
    const priceStatSelect = document.getElementById('price-stat-select');


    if (!maxResults) return;

    const coeff = coeffInput ? parseFloat(coeffInput.value) : 1.35;
    if (isNaN(coeff) || coeff < 1.0 || coeff > 3.0) {
        showToast('Le coefficient doit être entre 1.00 et 3.00', 'error');
        return;
    }

    if (btnMax) {
        btnMax.innerHTML = '<span class="spinner"></span> Optimisation en cours...';
        btnMax.classList.add('btn-disabled');
        btnMax.style.animation = 'none';
    }

    const stratValue = strategy ? strategy.value : 'balanced';
    const strategySettings = {
        smart: { coeff: 1.32, toast: 'Mode SMART MAX activé : ajustement optimal.', finalToast: 'Optimisation SMART terminée : taux 92%.' },
        creative: { coeff: 1.25, toast: 'Mode CREATIVE AI activé : variantes innovantes.', finalToast: 'Levier créatif détecté.' },
        balanced: { coeff, toast: 'Mode équilibré : marge et compétitivité.', finalToast: 'Offre équilibrée calculée.' },
        aggressive: { coeff: Math.max(1.18, Math.min(coeff, 1.24)), toast: 'Mode agressif activé.', finalToast: 'Offre agressive calculée.' },
        premium: { coeff: Math.max(coeff, 1.50), toast: 'Mode Premium : forte marge.', finalToast: 'Offre Premium calculée.' },
        'expert-manager': { coeff: 1.42, toast: 'Expert Manager : risques maîtrisés.', finalToast: 'Expert Manager appliqué.' }
    };

    const selectedStrategy = strategySettings[stratValue] || strategySettings.balanced;
    let targetCoeff = selectedStrategy.coeff;
    if (coeffInput && targetCoeff !== coeff) coeffInput.value = targetCoeff.toFixed(2);

    showToast('Calcul de l\'offre optimale en cours...', 'info');
    showToast(selectedStrategy.toast, stratValue === 'creative' ? 'warning' : 'info', 3500);

    setTimeout(() => {
        showToast('Intégration des provisions de risques (3%)...', 'info', 2000);
    }, 600);

    setTimeout(async () => {
        const priceMode = priceStatSelect ? priceStatSelect.value : 'median';
        const debourse = computeDryCostFromServices(priceMode);
        let result;

        try {
            const { maxApiUrl } = getMillimaxConfig();
            result = await postJson(maxApiUrl, { dryCost: debourse, coeff: targetCoeff, strategy: stratValue });
            showToast('Calcul MAX confirmé par l\'API locale.', 'success', 2500);
        } catch (err) {
            console.warn('API MAX indisponible, calcul local utilisé');
            const totalFallback = Math.round(debourse * targetCoeff);
            result = {
                total: totalFallback,
                margin: Number((((totalFallback - debourse) / totalFallback) * 100).toFixed(1)),
                overhead: Math.round(debourse * 0.12),
                netProfit: totalFallback - debourse - Math.round(debourse * 0.12)
            };
            showToast('API indisponible : calcul local utilisé.', 'warning', 4000);
        }

        const total = result.total;
        const margin = Number(result.margin).toFixed(1);
        const fraisGeneraux = result.overhead;
        const benefice = result.netProfit;

        showToast(selectedStrategy.finalToast, 'success', 5000);

        if (offerAmount) {
            animateValue(offerAmount, 0, total, 1200, (val) => formatMadAmount(val));
        }
        if (offerMargin) {
            animateValue(offerMargin, 0, parseFloat(margin) * 10, 1000, (val) => (val / 10).toFixed(1) + '%');
        }

        const breakdownCards = maxResults.querySelectorAll('[data-value]');
        if (breakdownCards.length >= 3) {
            breakdownCards[0].textContent = formatMadAmount(debourse);
            breakdownCards[1].textContent = formatMadAmount(fraisGeneraux);
            breakdownCards[2].textContent = formatMadAmount(benefice);
        }

        const marginGauge = document.getElementById('margin-gauge');
        if (marginGauge) {
            marginGauge.style.width = Math.min(100, Math.max(0, parseFloat(margin) * 2)).toFixed(0) + '%';
        }

        maxResults.classList.remove('hidden');
        maxResults.style.animation = 'fadeInUp 0.5s ease-out';

        if (btnMax) {
            btnMax.innerHTML = 'Recalculer l\'Offre';
            btnMax.classList.remove('btn-disabled');
            btnMax.classList.add('btn-red');
        }

        const stratName = strategy ? strategy.options[strategy.selectedIndex].text : 'Standard';
        showToast(`Offre optimisée : ${formatMadAmount(total)} - Marge ${margin}%`, 'success', 5000);

        maxCalculated = true;

        saveStudyToLocal({ strategy: stratValue, coeff: targetCoeff, debourse, total, margin, fraisGeneraux, benefice });
    }, 2200);
}

function resetStudy(event) {
    if (event) event.preventDefault();

    milliComplete = false;
    milliRunning = false;
    maxCalculated = false;
    runMaxAfterMilli = false;

    const status = document.getElementById('milli-status');
    const results = document.getElementById('milli-results');
    const details = document.getElementById('milli-details');
    const progress = document.getElementById('milli-progress');
    const progressFill = document.getElementById('milli-progress-fill');
    const btnMax = document.getElementById('btn-max');
    const dropzone = document.getElementById('dropzone');
    const maxResults = document.getElementById('max-results');
    const livePreview = document.getElementById('live-preview');
    const coeffInput = document.getElementById('coeff-input');
    const docActions = document.getElementById('milli-doc-actions');

    if (status) {
        status.textContent = 'Cliquez ou glissez vos fichiers PDF / Excel ici';
        status.classList.remove('active');
    }
    if (results) results.classList.add('hidden');
    if (details) details.classList.add('hidden');
    if (docActions) docActions.classList.add('hidden');
    if (progress) progress.classList.add('hidden');
    if (progressFill) progressFill.style.width = '0%';
    if (maxResults) maxResults.classList.add('hidden');
    if (livePreview) livePreview.classList.add('hidden');
    if (coeffInput) coeffInput.value = '1.35';
    if (btnMax) {
        btnMax.innerHTML = 'Calculer l\'Offre Optimale';
        btnMax.classList.remove('btn-disabled', 'btn-red');
        btnMax.style.animation = 'none';
    }
    if (dropzone) {
        dropzone.style.borderColor = '';
        dropzone.style.borderStyle = '';
        dropzone.style.cursor = '';
        dropzone.style.pointerEvents = '';
        dropzone.style.background = '';
        dropzone.style.transform = '';
    }

    showToast('Nouvelle étude prête', 'success');
}

function animateValue(el, start, end, duration, formatter) {
    const startTime = performance.now();
    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (end - start) * eased);
        el.textContent = formatter(current);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ===== ROI CALCULATOR =====
function initRoiCalculator() {
    const studiesInput = document.getElementById('roi-studies');
    const hoursInput = document.getElementById('roi-hours');
    const marginInput = document.getElementById('roi-margin');

    if (!studiesInput || !hoursInput || !marginInput) return;

    const studiesValue = document.getElementById('roi-studies-value');
    const hoursValue = document.getElementById('roi-hours-value');
    const marginValue = document.getElementById('roi-margin-value');
    const hoursSavedValue = document.getElementById('roi-hours-saved');
    const extraStudiesValue = document.getElementById('roi-extra-studies');
    const monthlyGainValue = document.getElementById('roi-monthly-gain');
    const annualGainValue = document.getElementById('roi-annual-gain');

    const numberFormatter = new Intl.NumberFormat('fr-FR');
    const euroFormatter = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

    function updateRoi() {
        const studiesPerMonth = parseInt(studiesInput.value, 10);
        const hoursPerStudy = parseInt(hoursInput.value, 10);
        const averageMargin = parseInt(marginInput.value, 10);

        const baseHours = studiesPerMonth * hoursPerStudy;
        const hoursSaved = Math.round(baseHours * 0.45);
        const extraStudies = hoursSaved / hoursPerStudy;
        const monthlyGain = Math.round(extraStudies * averageMargin * 0.3);
        const annualGain = monthlyGain * 12;

        studiesValue.textContent = numberFormatter.format(studiesPerMonth);
        hoursValue.textContent = numberFormatter.format(hoursPerStudy);
        marginValue.textContent = euroFormatter.format(averageMargin);
        hoursSavedValue.textContent = `${numberFormatter.format(hoursSaved)} h`;
        extraStudiesValue.textContent = extraStudies.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        monthlyGainValue.textContent = euroFormatter.format(monthlyGain);
        annualGainValue.textContent = euroFormatter.format(annualGain);
    }

    [studiesInput, hoursInput, marginInput].forEach(input => { input.addEventListener('input', updateRoi); });
    updateRoi();
}

// ===== MOROCCAN SERVICES DATABASE =====
let servicesDataset = [];

function initServicesDatabase() {
    const list = document.getElementById('services-list');
    if (!list) return;

    const { servicesDataUrl } = getMillimaxConfig();
    const url = servicesDataUrl || '/data/services-maroc.json';

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error(`Services DB ${response.status}`);
            return response.json();
        })
        .then(data => {
            servicesDataset = Array.isArray(data.services) ? data.services : [];
            hydrateServicesMeta(data);
            populateServiceCategories(servicesDataset);
            renderServices(servicesDataset);
            bindServicesFilters();
        })
        .catch((err) => {
            console.warn('Base services indisponible:', err);
            list.innerHTML = '<div class="services-empty">Base services indisponible pour le moment.</div>';
        });
}

function hydrateServicesMeta(data) {
    const count = document.getElementById('services-count');
    const updated = document.getElementById('services-updated');
    const note = document.getElementById('services-source-note');

    if (count) count.textContent = servicesDataset.length.toString();
    if (updated) updated.textContent = data.updatedAt ? new Date(data.updatedAt).toLocaleDateString('fr-FR') : '—';
    if (note) {
        note.textContent = `${data.baseline || 'Base indicative Maroc.'} ${data.method || ''}`;
    }
}

function populateServiceCategories(services) {
    const select = document.getElementById('service-category');
    if (!select) return;

    const categories = [...new Set(services.map(service => service.category))].sort((a, b) => a.localeCompare(b, 'fr'));
    select.innerHTML = '<option value="all">Tous les lots</option>' + categories
        .map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)
        .join('');
}

function bindServicesFilters() {
    const search = document.getElementById('service-search');
    const select = document.getElementById('service-category');
    const filter = () => {
        const query = search ? search.value.trim().toLowerCase() : '';
        const category = select ? select.value : 'all';
        const filtered = servicesDataset.filter(service => {
            const haystack = [
                service.id,
                service.name,
                service.category,
                service.unit,
                service.includes,
                service.notes,
                ...(service.tags || [])
            ].join(' ').toLowerCase();
            const matchesQuery = !query || haystack.includes(query);
            const matchesCategory = category === 'all' || service.category === category;
            return matchesQuery && matchesCategory;
        });
        renderServices(filtered);
    };

    if (search) search.addEventListener('input', filter);
    if (select) select.addEventListener('change', filter);
}

function renderServices(services) {
    const list = document.getElementById('services-list');
    if (!list) return;

    if (!services.length) {
        list.innerHTML = '<div class="services-empty">Aucun service trouvé.</div>';
        return;
    }

    list.innerHTML = services.map(service => {
        const tags = (service.tags || []).slice(0, 4).map(tag => `<span class="service-tag">${escapeHtml(tag)}</span>`).join('');
        const copyValue = `${service.id} - ${service.name} | ${service.unit} | ${formatMad(service.priceMedian)} HT`;

        return `
            <article class="service-card">
                <div class="service-card-top">
                    <span class="service-code">${escapeHtml(service.id)}</span>
                    <span class="service-category">${escapeHtml(service.category)}</span>
                </div>
                <div class="service-name">${escapeHtml(service.name)}</div>
                <div class="service-price-row">
                    <div class="service-price">
                        <span>Min</span>
                        <strong>${formatMad(service.priceMin)}</strong>
                    </div>
                    <div class="service-price">
                        <span>Médian</span>
                        <strong>${formatMad(service.priceMedian)}</strong>
                    </div>
                    <div class="service-price">
                        <span>Max</span>
                        <strong>${formatMad(service.priceMax)}</strong>
                    </div>
                </div>
                <div class="service-body">
                    <strong>${escapeHtml(service.unit)}</strong> · ${escapeHtml(service.includes || '')}
                    <br>${escapeHtml(service.notes || '')}
                </div>
                <div class="service-tags">${tags}</div>
                <div class="service-card-footer">
                    <span class="service-confidence">Confiance ${escapeHtml(service.confidence || 'indicative')}</span>
                    <button class="service-copy-btn" type="button" data-copy="${escapeHtml(copyValue)}">Copier</button>
                </div>
            </article>
        `;
    }).join('');

    list.querySelectorAll('[data-copy]').forEach(button => {
        button.addEventListener('click', () => {
            copyText(button.dataset.copy)
                .then(() => showToast('Ligne service copiée.', 'success', 2200))
                .catch(() => showToast('Copie indisponible.', 'warning', 3000));
        });
    });
}

function formatMad(value) {
    const amount = Number(value);
    if (Number.isNaN(amount)) return '—';
    return `${amount.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} MAD`;
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// ===== DRAG & DROP VISUAL FEEDBACK =====
const dropzone = document.getElementById('dropzone');
if (dropzone) {
    ['dragenter', 'dragover'].forEach(evt => {
        dropzone.addEventListener(evt, (e) => {
            e.preventDefault();
            if (!milliComplete && !milliRunning) {
                dropzone.style.borderColor = 'rgba(0, 229, 255, 0.6)';
                dropzone.style.background = 'rgba(0, 229, 255, 0.04)';
                dropzone.style.transform = 'scale(1.02)';
            }
        });
    });
    ['dragleave', 'drop'].forEach(evt => {
        dropzone.addEventListener(evt, (e) => {
            e.preventDefault();
            if (!milliComplete) {
                dropzone.style.borderColor = '';
                dropzone.style.background = '';
                dropzone.style.transform = '';
            }
            if (evt === 'drop' && !milliComplete && !milliRunning) {
                simulateMilli();
            }
        });
    });
}

// ===== COEFFICIENT INPUT LIVE PREVIEW =====
const coeffInput = document.getElementById('coeff-input');
if (coeffInput) {
    coeffInput.addEventListener('input', () => {
        const val = parseFloat(coeffInput.value);
        if (!isNaN(val) && val >= 1.0 && val <= 3.0) {
            coeffInput.style.borderColor = 'rgba(255, 0, 51, 0.5)';
            if (maxCalculated) {
                const priceMode = priceStatSelect ? priceStatSelect.value : 'median';
                const debourse = computeDryCostFromServices(priceMode);
                const preview = Math.round(debourse * val);
                const margin = (((preview - debourse) / preview) * 100).toFixed(1);
                const livePreview = document.getElementById('live-preview');
                if (livePreview) {
                    livePreview.textContent = `Estimation : ${formatMadAmount(preview)} - Marge ${margin}%`;
                    livePreview.classList.remove('hidden');
                }
            }
        } else {
            coeffInput.style.borderColor = 'rgba(239, 68, 68, 0.5)';
        }
    });
}

// ===== FAQ TOGGLE =====
function toggleFaq(el) {
    const answer = el.querySelector('.faq-answer');
    const arrow = el.querySelector('.faq-arrow');
    if (!answer) return;

    const isOpen = !answer.classList.contains('hidden');
    document.querySelectorAll('.faq-answer').forEach(a => { if (a !== answer) { a.classList.add('hidden'); a.style.maxHeight = '0'; } });
    document.querySelectorAll('.faq-arrow').forEach(a => { if (a !== arrow) a.style.transform = 'rotate(0deg)'; });

    if (isOpen) {
        answer.style.maxHeight = '0';
        setTimeout(() => answer.classList.add('hidden'), 300);
    } else {
        answer.classList.remove('hidden');
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }

    if (arrow) arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    el.style.borderColor = isOpen ? '' : 'rgba(0, 229, 255, 0.2)';
}

// ===== CONTACT FORM VALIDATION =====
function handleContactSubmit(e) {
    e.preventDefault();

    const btn = document.getElementById('contact-submit-btn');
    const success = document.getElementById('contact-success');
    const form = document.getElementById('contact-form');

    if (!btn || !form) return;

    const email = document.getElementById('contact-email');
    const nom = document.getElementById('contact-nom');
    const prenom = document.getElementById('contact-prenom');
    const societe = document.getElementById('contact-societe');
    const sujet = document.getElementById('contact-sujet');
    const message = document.getElementById('contact-message');

    if (email && !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showToast('Veuillez entrer une adresse email valide', 'error');
        email.style.borderColor = 'rgba(239, 68, 68, 0.5)';
        email.focus();
        return;
    }

    const lead = {
        nom: nom ? nom.value.trim() : '',
        prenom: prenom ? prenom.value.trim() : '',
        email: email ? email.value.trim() : '',
        societe: societe ? societe.value.trim() : '',
        sujet: sujet ? sujet.value : '',
        message: message ? message.value.trim() : '',
        date: new Date().toISOString()
    };

    try {
        const leads = JSON.parse(localStorage.getItem('millimaxContacts') || '[]');
        leads.push(lead);
        localStorage.setItem('millimaxContacts', JSON.stringify(leads));
    } catch (err) {
        console.warn('Contact local non sauvegardé:', err);
    }

    btn.innerHTML = '<span class="spinner"></span> Envoi en cours...';
    btn.classList.add('btn-disabled');
    btn.disabled = true;

    const { contactWebhookUrl } = getMillimaxConfig();

    postWebhook(contactWebhookUrl, lead)
        .then((result) => {
            if (success) success.classList.remove('hidden');
            btn.innerHTML = result.skipped ? 'Message préparé' : 'Message envoyé';

            form.querySelectorAll('input, select, textarea').forEach(f => {
                f.disabled = true;
                f.style.opacity = '0.5';
            });

            if (!result.skipped) {
                showToast('Message envoyé au workflow n8n.', 'success', 6000);
                return;
            }

            const mailSubject = encodeURIComponent(`MILLIMAX AI - ${lead.sujet || 'Contact'}`);
            const mailBody = encodeURIComponent(`Nom: ${lead.prenom} ${lead.nom}\nEmail: ${lead.email}\nSociete: ${lead.societe || 'Non renseignée'}\n\n${lead.message}`);

            showToast('Webhook non configuré : ouverture du client email.', 'info', 6000);
            window.location.href = `mailto:contact@millimax-ai.fr?subject=${mailSubject}&body=${mailBody}`;
        })
        .catch((err) => {
            console.warn('Webhook contact indisponible');
            btn.innerHTML = 'Réessayer';
            btn.classList.remove('btn-disabled');
            btn.disabled = false;
            showToast('Webhook n8n indisponible. Message sauvegardé localement.', 'warning', 6000);
        });
}

// ===== REAL-TIME FORM VALIDATION =====
document.querySelectorAll('.form-input[required]').forEach(input => {
    input.addEventListener('blur', () => {
        input.style.borderColor = input.value.trim() === '' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 197, 94, 0.3)';
    });
    input.addEventListener('input', () => {
        if (input.value.trim() !== '') input.style.borderColor = '';
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 90;
            const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    });
});

// ===== PARALLAX ON AMBIENT GLOWS =====
let rafId = null;
document.addEventListener('mousemove', (e) => {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
        const glows = document.querySelectorAll('.ambient-glow');
        const x = (e.clientX / window.innerWidth - 0.5) * 30;
        const y = (e.clientY / window.innerHeight - 0.5) * 30;
        glows.forEach((glow, i) => {
            const factor = i === 0 ? 1 : -0.7;
            glow.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
        });
        rafId = null;
    });
});

// ===== GLASS CARD TILT EFFECT =====
document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        if (menuToggle) menuToggle.textContent = '☰';
    }
});

// ===== SCROLL PROGRESS INDICATOR =====
(function initScrollProgress() {
    const bar = document.createElement('div');
    bar.id = 'scroll-progress';
    bar.style.cssText = 'position:fixed;top:72px;left:0;height:2px;background:linear-gradient(90deg,var(--cyan),var(--red));z-index:9999;transition:width 0.1s linear;width:0%;pointer-events:none;';
    document.body.appendChild(bar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = progress + '%';
    });
})();

// ===== BACK TO TOP BUTTON =====
(function initBackToTop() {
    const btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.innerHTML = '↑';
    btn.style.cssText = 'position:fixed;bottom:30px;right:30px;width:44px;height:44px;border-radius:50%;background:rgba(0,229,255,0.15);border:1px solid rgba(0,229,255,0.3);color:var(--cyan);font-size:1.2rem;cursor:pointer;z-index:999;opacity:0;transform:translateY(20px);transition:all 0.3s ease;backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;';
    document.body.appendChild(btn);

    btn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    btn.addEventListener('mouseenter', () => {
        btn.style.background = 'rgba(0,229,255,0.25)';
        btn.style.transform = 'translateY(-2px)';
        btn.style.boxShadow = '0 0 20px rgba(0,229,255,0.3)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.background = 'rgba(0,229,255,0.15)';
        btn.style.transform = 'translateY(0)';
        btn.style.boxShadow = 'none';
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        } else {
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(20px)';
        }
    });
})();

// ===== SCROLL SPY =====
(function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    if (sections.length === 0) return;

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) current = section.getAttribute('id');
        });
        document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active');
        });
    });
})();

// ===== PREFETCH PAGES =====
(function prefetchPages() {
    const pages = ['index.html', 'app.html', 'methodologie.html', 'tarifs.html', 'contact.html', 'mentions-legales.html', 'confidentialite.html'];
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            pages.forEach(page => {
                if (page !== currentPage) {
                    const link = document.createElement('link');
                    link.rel = 'prefetch';
                    link.href = page;
                    document.head.appendChild(link);
                }
            });
        });
    }
})();

// ===== COPY TO CLIPBOARD =====
function copyOffer() {
    const amount = document.getElementById('offer-amount');
    const margin = document.getElementById('offer-margin');
    if (amount && margin) {
        const text = `MILLIMAX AI - Offre Optimale\nMontant: ${amount.textContent}\nMarge: ${margin.textContent}`;
        copyText(text).then(() => {
            showToast('Offre copiée !', 'success', 2500);
        }).catch(() => {
            showToast('Impossible de copier', 'error');
        });
    }
}

function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        try {
            document.execCommand('copy') ? resolve() : reject(new Error('Copy failed'));
        } catch (err) {
            reject(err);
        } finally {
            textarea.remove();
        }
    });
}

// ===== DOWNLOAD TECHNICAL MEMO =====
function simulateDownload() {
    const amount = document.getElementById('offer-amount');
    const margin = document.getElementById('offer-margin');

    if (!amount || !margin || !maxCalculated) {
        showToast('Calculez l\'offre MAX avant le téléchargement.', 'warning');
        return;
    }

    showToast('Génération du Mémoire Technique...', 'info');
    setTimeout(() => {
        const memo = [
            'MILLIMAX AI - Mémoire Technique',
            `Date: ${new Date().toLocaleString('fr-FR')}`,
            '',
            'SYNTHESE DE L\'OFFRE',
            `Montant final: ${amount.textContent}`,
            `Marge sécurisée: ${margin.textContent}`,
            '',
            'ANALYSE MILLI',
            '- 145 lignes analysées',
            '- 12 anomalies détectées et corrigées',
            '- 3 postes sans prix unitaire',
            '',
            'OPTIMISATION MAX',
            `- Déboursé sec: ${formatMadAmount(MILLI_DRY_COST)}`,
            '- Frais généraux: 12%',
            '- Prix optimisé',
            '',
            'Document MILLIMAX AI.'
        ].join('\n');

        downloadTextFile(`memoire-millimax-${Date.now()}.txt`, memo);

        showToast('Mémoire téléchargé !', 'success', 4000);
    }, 900);
}

// ===== VOICE COMMAND SIMULATION =====
function startVoiceSim() {
    showToast('Commande vocale en cours... Dites "Lancer l\'analyse"', 'info');

    setTimeout(() => {
        showToast('Commande reconnue : "Lancer l\'analyse"', 'success');
        if (typeof simulateMilli === 'function') {
            simulateMilli();
        }
    }, 1800);
}

// ===== STARFIELD PARTICLES =====
(function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'starfield-canvas';
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.6;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let dots = [];
    const count = 100;

    function init() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        dots = [];
        for (let i = 0; i < count; i++) {
            dots.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                v: 0.1 + Math.random() * 0.4,
                s: 0.8 + Math.random() * 1.5,
                o: 0.1 + Math.random() * 0.8
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dots.forEach(d => {
            ctx.fillStyle = `rgba(0, 229, 255, ${d.o})`;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.s, 0, Math.PI * 2);
            ctx.fill();
            d.y -= d.v;
            if (d.y < 0) d.y = canvas.height;
        });
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', init);
    init();
    draw();
})();

// ===== SHARE SYSTEM =====
function shareSite() {
    const shareData = {
        title: 'MILLIMAX AI',
        text: 'Découvrez MILLIMAX AI - Chiffrage Intelligent pour le BTP',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData)
            .then(() => showToast('Partage réussi !', 'success'))
            .catch((err) => console.log('Erreur:', err));
    } else {
        copyText(window.location.href).then(() => {
            showToast('Lien copié !', 'success', 5000);
        }).catch(() => {
            showToast('Copiez l\'URL manuellement.', 'warning', 6000);
        });
    }
}

// ===== LOCALSTORAGE FUNCTIONS =====
function saveStudyToLocal(studyData) {
    try {
        const studies = JSON.parse(localStorage.getItem('millimax_studies') || '[]');
        studyData.id = Date.now();
        studyData.savedAt = new Date().toISOString();
        studies.unshift(studyData);
        if (studies.length > 50) studies.splice(50);
        localStorage.setItem('millimax_studies', JSON.stringify(studies));
        return true;
    } catch (e) {
        console.warn('Sauvegarde impossible:', e);
        return false;
    }
}

function loadStudiesFromLocal() {
    try {
        return JSON.parse(localStorage.getItem('millimax_studies') || '[]');
    } catch (e) {
        return [];
    }
}

function deleteStudyFromLocal(id) {
    try {
        const studies = loadStudiesFromLocal().filter(s => s.id !== id);
        localStorage.setItem('millimax_studies', JSON.stringify(studies));
        return true;
    } catch (e) {
        return false;
    }
}
