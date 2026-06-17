// ============================================
// MILLIMAX AI — Enhanced JavaScript UX
// ============================================

function getMillimaxConfig() {
    return window.MILLIMAX_CONFIG || {};
}

function contact() {
    const choice = confirm("Voulez-vous nous contacter via WhatsApp ?");
    if (choice) {
        window.open("https://wa.me/212600000000", "_blank");
    } else {
        alert("Merci de votre intérêt pour MILLIMAX INDUSTRIAL SOLUTIONS. Vous pouvez nous envoyer un email via notre page contact.");
    }
}

async function postWebhook(url, payload) {
    if (!url || url.startsWith('/api/')) {
        // Local simulation or missing URL
        console.log('Webhook call (simulated or local):', url, payload);
        return { skipped: true };
    }

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        return response;
    } catch (err) {
        console.error('Webhook fetch error:', err);
        throw err;
    }
}

async function postJson(url, payload) {
    if (!url) throw new Error('Missing API URL');

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(`API error ${response.status}`);
    }

    return response.json();
}

// ===== PAGE LOAD INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('page-loaded');

    // Stagger animate hero stats
    document.querySelectorAll('.hero-stat').forEach((stat, i) => {
        stat.style.animationDelay = `${0.4 + i * 0.12}s`;
    });

    // Animate counters on hero stats
    animateCounters();

    // Init typing effects
    initTypingEffects();

    // Init homepage ROI calculator
    initRoiCalculator();
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;
if (navbar) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        navbar.classList.toggle('scrolled', currentScroll > 30);

        // Hide/show on scroll direction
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
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.textContent = isOpen ? '✕' : '☰';
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.textContent = '☰';
        });
    });
}

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Stagger siblings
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
                        const target = parseInt(match[1]);
                        animateNumber(el, target, text, match.index);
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
        const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
        const current = Math.round(target * eased);

        // Rebuild the text with the animated number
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

    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    const colors = {
        success: 'rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.3);color:#4ade80',
        error: 'rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.3);color:#f87171',
        info: 'rgba(0,229,255,0.12);border:1px solid rgba(0,229,255,0.3);color:#00E5FF',
        warning: 'rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.3);color:#fbbf24'
    };

    const toast = document.createElement('div');
    toast.style.cssText = `background:${colors[type]};backdrop-filter:blur(16px);padding:14px 20px;border-radius:12px;font-size:0.85rem;display:flex;align-items:center;gap:10px;pointer-events:auto;transform:translateX(120%);transition:transform 0.4s cubic-bezier(0.4,0,0.2,1),opacity 0.3s;opacity:0;min-width:280px;box-shadow:0 8px 30px rgba(0,0,0,0.3);`;
    toast.innerHTML = `<span style="font-size:1.1rem;">${icons[type]}</span><span>${message}</span>`;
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

// ===== MILLI ANALYSIS ENHANCED SIMULATION =====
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
                alert.style.animationDelay = `${i * 0.2}s`;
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

function sendAnalysisWebhook(payload) {
    const { analysisWebhookUrl } = getMillimaxConfig();

    postWebhook(analysisWebhookUrl, payload)
        .then((result) => {
            if (result && !result.skipped) {
                showToast('Analyse envoyée au workflow n8n.', 'success', 3000);
            }
        })
        .catch((err) => {
            console.warn('Webhook analyse indisponible:', err);
            showToast('Analyse conservée en local : webhook n8n indisponible.', 'warning', 5000);
        });
}

// ===== MAX OPTIMIZATION ENHANCED =====
let maxCalculated = false;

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
        smart: {
            coeff: 1.32,
            toast: 'Mode SMART MAX activé : ajustement au point d\'efficacité optimal.',
            finalToast: 'Optimisation SMART terminée : taux de succès estimé à 92%.'
        },
        creative: {
            coeff: 1.25,
            toast: 'Mode CREATIVE AI activé : variantes techniques innovantes incluses.',
            finalToast: 'Levier créatif détecté : réduction potentielle via phasage alternatif.'
        },
        balanced: {
            coeff,
            toast: 'Mode équilibré activé : marge et compétitivité sont pondérées.',
            finalToast: 'Offre équilibrée calculée.'
        },
        aggressive: {
            coeff: Math.max(1.18, Math.min(coeff, 1.24)),
            toast: 'Mode agressif activé : prix serré pour maximiser le volume.',
            finalToast: 'Offre agressive calculée avec marge surveillée.'
        },
        premium: {
            coeff: Math.max(coeff, 1.50),
            toast: 'Mode Premium activé : forte marge et positionnement haut de gamme.',
            finalToast: 'Offre Premium calculée avec marge renforcée.'
        },
        'expert-manager': {
            coeff: 1.42,
            toast: 'Mode Expert Manager activé : pilotage senior, risques maîtrisés et marge sécurisée.',
            finalToast: 'Expert Manager appliqué : supervision senior intégrée à l\'offre.'
        }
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
        const debourse = 108010;
        let result;

        try {
            const { maxApiUrl } = getMillimaxConfig();
            result = await postJson(maxApiUrl, {
                dryCost: debourse,
                coeff: targetCoeff,
                strategy: stratValue
            });
            showToast('Calcul MAX confirmé par l\'API locale.', 'success', 2500);
        } catch (err) {
            console.warn('API MAX indisponible, calcul local utilisé:', err);
            const totalFallback = Math.round(debourse * targetCoeff);
            result = {
                total: totalFallback,
                margin: Number((((totalFallback - debourse) / totalFallback) * 100).toFixed(1)),
                overhead: Math.round(debourse * 0.12),
                netProfit: totalFallback - debourse - Math.round(debourse * 0.12)
            };
            showToast('API locale indisponible : calcul MAX local utilisé.', 'warning', 4000);
        }

        const total = result.total;
        const margin = Number(result.margin).toFixed(1);
        const fraisGeneraux = result.overhead;
        const benefice = result.netProfit;

        showToast(selectedStrategy.finalToast, 'success', 5000);

        if (offerAmount) {
            animateValue(offerAmount, 0, total, 1200, (val) => {
                return val.toLocaleString('fr-FR') + ',00 EUR';
            });
        }
        if (offerMargin) {
            animateValue(offerMargin, 0, parseFloat(margin) * 10, 1000, (val) => {
                return (val / 10).toFixed(1) + '%';
            });
        }

        const breakdownCards = maxResults.querySelectorAll('[data-value]');
        if (breakdownCards.length >= 3) {
            breakdownCards[0].textContent = debourse.toLocaleString('fr-FR') + ' EUR';
            breakdownCards[1].textContent = fraisGeneraux.toLocaleString('fr-FR') + ' EUR';
            breakdownCards[2].textContent = benefice.toLocaleString('fr-FR') + ' EUR';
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

        const stratName = strategy ? strategy.options[strategy.selectedIndex].text : 'Stratégie standard';
        showToast(`Offre optimisée (${stratName}) : ${total.toLocaleString('fr-FR')} EUR - Marge ${margin}%`, 'success', 5000);

        maxCalculated = true;

        // Auto-save study to localStorage
        saveStudyToLocal({
            strategy: stratValue,
            coeff: targetCoeff,
            debourse,
            total,
            margin,
            fraisGeneraux,
            benefice
        });
    }, 2200);
}

function resetStudy(event) {
    if (event) event.preventDefault();

    // If on app.html or wanting to reset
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

    if (status) {
        status.textContent = 'Cliquez ou glissez vos fichiers PDF / Excel ici';
        status.classList.remove('active');
    }
    if (results) results.classList.add('hidden');
    if (details) details.classList.add('hidden');
    if (progress) progress.classList.add('hidden');
    if (progressFill) progressFill.style.width = '0%';
    if (maxResults) maxResults.classList.add('hidden');
    if (livePreview) { livePreview.classList.add('hidden'); livePreview.textContent = ''; }
    if (coeffInput) coeffInput.value = '1.35';
    if (btnMax) {
        btnMax.innerHTML = 'Calculer l\'Offre Optimale';
        btnMax.classList.remove('btn-disabled', 'btn-red');
        btnMax.style.animation = 'none';
        btnMax.disabled = false;
    }
    if (dropzone) {
        dropzone.style.borderColor = '';
        dropzone.style.borderStyle = '';
        dropzone.style.cursor = '';
        dropzone.style.pointerEvents = '';
        dropzone.style.background = '';
        dropzone.style.transform = '';
    }

    showToast('Nouvelle étude initialisée', 'success');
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
    const euroFormatter = new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0
    });

    function updateRoi() {
        const studiesPerMonth = parseInt(studiesInput.value, 10);
        const hoursPerStudy = parseInt(hoursInput.value, 10);
        const averageMargin = parseInt(marginInput.value, 10);

        const baseHours = studiesPerMonth * hoursPerStudy;
        const hoursSaved = Math.round(baseHours * 0.45);
        const extraStudies = hoursSaved / hoursPerStudy;
        const monthlyGain = Math.round(extraStudies * averageMargin * 0.3);
        const annualGain = monthlyGain * 12;

        if (studiesValue) studiesValue.textContent = numberFormatter.format(studiesPerMonth);
        if (hoursValue) hoursValue.textContent = numberFormatter.format(hoursPerStudy);
        if (marginValue) marginValue.textContent = euroFormatter.format(averageMargin);
        if (hoursSavedValue) hoursSavedValue.textContent = `${numberFormatter.format(hoursSaved)} h`;
        if (extraStudiesValue) extraStudiesValue.textContent = extraStudies.toLocaleString('fr-FR', {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        });
        if (monthlyGainValue) monthlyGainValue.textContent = euroFormatter.format(monthlyGain);
        if (annualGainValue) annualGainValue.textContent = euroFormatter.format(annualGain);
    }

    [studiesInput, hoursInput, marginInput].forEach(input => {
        input.addEventListener('input', updateRoi);
    });

    updateRoi();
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
            // Show live preview if already calculated
            if (maxCalculated) {
                const debourse = 108010;
                const preview = Math.round(debourse * val);
                const margin = (((preview - debourse) / preview) * 100).toFixed(1);
                const livePreview = document.getElementById('live-preview');
                if (livePreview) {
                    livePreview.textContent = `Estimation : ${preview.toLocaleString('fr-FR')} EUR - Marge ${margin}%`;
                    livePreview.classList.remove('hidden');
                }
            }
        } else {
            coeffInput.style.borderColor = 'rgba(239, 68, 68, 0.5)';
        }
    });
}

// ===== FAQ TOGGLE ENHANCED =====
function toggleFaq(el) {
    const answer = el.querySelector('.faq-answer');
    const arrow = el.querySelector('.faq-arrow');
    if (!answer) return;

    const isOpen = !answer.classList.contains('hidden');

    // Close all others first
    document.querySelectorAll('.faq-answer').forEach(a => {
        if (a !== answer) {
            a.classList.add('hidden');
            a.style.maxHeight = '0';
        }
    });
    document.querySelectorAll('.faq-arrow').forEach(a => {
        if (a !== arrow) a.style.transform = 'rotate(0deg)';
    });

    if (isOpen) {
        answer.style.maxHeight = '0';
        setTimeout(() => answer.classList.add('hidden'), 300);
    } else {
        answer.classList.remove('hidden');
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }

    if (arrow) {
        arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    }

    // Visual feedback
    el.style.borderColor = isOpen ? '' : 'rgba(0, 229, 255, 0.2)';
}

// ===== CONTACT FORM ENHANCED VALIDATION =====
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

    btn.innerHTML = '<span class="spinner"></span> Envoi en cours...';
    btn.classList.add('btn-disabled');
    btn.disabled = true;

    const { contactWebhookUrl } = getMillimaxConfig();

    postWebhook(contactWebhookUrl, lead)
        .then((result) => {
            if (success) success.classList.remove('hidden');
            btn.innerHTML = (result && !result.skipped) ? 'Message envoyé' : 'Message préparé';

            form.querySelectorAll('input, select, textarea').forEach(f => {
                f.disabled = true;
                f.style.opacity = '0.5';
            });

            if (result && !result.skipped) {
                showToast('Message envoyé au workflow n8n.', 'success', 6000);
                return;
            }

            const mailSubject = encodeURIComponent(`MILLIMAX AI - ${lead.sujet || 'Contact'}`);
            const mailBody = encodeURIComponent(
                `Nom: ${lead.prenom} ${lead.nom}\n` +
                `Email: ${lead.email}\n` +
                `Société: ${lead.societe || 'Non renseignée'}\n\n` +
                `${lead.message}`
            );

            showToast('Webhook non configuré : ouverture du client email.', 'info', 6000);
            window.location.href = `mailto:contact@millimax-ai.fr?subject=${mailSubject}&body=${mailBody}`;
        })
        .catch((err) => {
            console.warn('Webhook contact indisponible:', err);
            btn.innerHTML = 'Réessayer';
            btn.classList.remove('btn-disabled');
            btn.disabled = false;
            showToast('Webhook n8n indisponible. Vous pouvez nous envoyer un mail directement.', 'warning', 6000);
        });
}

// ===== REAL-TIME FORM VALIDATION =====
document.querySelectorAll('.form-input[required]').forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim() === '') {
            input.style.borderColor = 'rgba(239, 68, 68, 0.4)';
        } else {
            input.style.borderColor = 'rgba(34, 197, 94, 0.3)';
        }
    });
    input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
            input.style.borderColor = '';
        }
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 90; // navbar height + spacing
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
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // ESC closes mobile menu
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

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    btn.addEventListener('mouseenter', () => {
        btn.style.background = 'rgba(0, 229, 255, 0.25)';
        btn.style.transform = 'translateY(-2px)';
        btn.style.boxShadow = '0 0 20px rgba(0, 229, 255, 0.3)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.background = 'rgba(0, 229, 255, 0.15)';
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

// ===== COPY TO CLIPBOARD UTILITY =====
async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
        const successful = document.execCommand('copy');
        if (!successful) throw new Error('Copy failed');
    } catch (err) {
        console.error('Copy to clipboard failed:', err);
        throw err;
    } finally {
        textarea.remove();
    }
}

function copyOffer() {
    const amount = document.getElementById('offer-amount');
    const margin = document.getElementById('offer-margin');
    if (amount && margin && maxCalculated) {
        const text = `MILLIMAX AI - Offre Optimale\nMontant: ${amount.textContent}\nMarge: ${margin.textContent}`;
        copyText(text).then(() => {
            showToast('Offre copiée !', 'success', 2500);
        }).catch(() => {
            showToast('Erreur de copie', 'error');
        });
    } else {
        showToast('Calculez d\'abord une offre.', 'warning');
    }
}

// ===== SIMULATE DOWNLOAD =====
function simulateDownload() {
    if (!maxCalculated) {
        showToast('Calculez d\'abord l\'offre avec MAX.', 'warning');
        return;
    }

    const amount = document.getElementById('offer-amount')?.textContent || '—';
    const margin = document.getElementById('offer-margin')?.textContent || '—';
    const date = new Date().toLocaleDateString('fr-FR');

    const content = `MÉMOIRE TECHNIQUE — MILLIMAX AI\n` +
        `================================================\n` +
        `Date : ${date}\n` +
        `Généré par : MILLIMAX AI v3\n\n` +
        `RÉSULTATS DE L'ANALYSE MILLI\n` +
        `------------------------------\n` +
        `Lignes analysées     : 145\n` +
        `Anomalies détectées  : 12\n` +
        `Postes sans PU       : 3\n` +
        `Déboursé sec         : 108 010,00 €\n\n` +
        `RÉSULTATS DE L'OPTIMISATION MAX\n` +
        `--------------------------------\n` +
        `Offre finale         : ${amount}\n` +
        `Marge sécurisée      : ${margin}\n\n` +
        `================================================\n` +
        `Document confidentiel — MILLIMAX AI © 2026\n`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MILLIMAX_Memoire_Technique_${date.replace(/\//g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Mémoire technique téléchargé !', 'success', 4000);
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
        for(let i=0; i<count; i++) {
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
            ctx.arc(d.x, d.y, d.s, 0, Math.PI*2);
            ctx.fill();
            d.y -= d.v;
            if(d.y < 0) d.y = canvas.height;
        });
        requestAnimationFrame(draw);
    }
    
    window.addEventListener('resize', init);
    init();
    draw();
})();

// ===== SHARE SITE =====
function shareSite() {
    const shareData = {
        title: 'MILLIMAX AI',
        text: 'Découvrez MILLIMAX AI - Chiffrage Intelligent pour le BTP',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData)
            .then(() => showToast('Partage réussi !', 'success'))
            .catch((err) => console.log('Erreur de partage:', err));
    } else {
        copyText(window.location.href).then(() => {
            showToast('Lien copié !', 'success', 5000);
        }).catch(() => {
            showToast('Erreur de copie', 'warning');
        });
    }
}

// ===== VOICE COMMAND SIMULATION =====
function startVoiceSim() {
    showToast('Reconnaissance vocale en cours... Dites "Lancer l\'analyse"', 'info');
    setTimeout(() => {
        showToast('Commande reconnue : "Lancer l\'analyse"', 'success');
        simulateMilli();
    }, 2500);
}

// ===== LOCALSTORAGE STUDIES =====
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
        console.warn('LocalStorage save error:', e);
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
