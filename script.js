// ============================================
// MILLIMAX AI  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Enhanced JavaScript UX
// ============================================
function getMillimaxConfig() {
    return window.MILLIMAX_CONFIG || {};
} function contact() {
    alert("Merci de contacter MILLIMAX");
}body {
    margin: 0;
    font - family: Arial, sans - serif;
    background: radial - gradient(circle at top, #0f172a, #020617);
    color: white;
    overflow - x: hidden;
}

/* تحسين العنوان */
.hero {
    padding: 100px 20px;
    animation: fadeIn 1s ease -in -out;
}

h1 {
    color: #38bdf8;
    font - size: 42px;
    letter - spacing: 1px;
}

/* تحسين النص */
p {
    max - width: 650px;
    margin: 20px auto;
    color: #cbd5e1;
    font - size: 18px;
    line - height: 1.6;
}

/* زر احترافي */
button {
    padding: 14px 32px;
    background: linear - gradient(90deg, #38bdf8, #0ea5e9);
    border: none;
    border - radius: 12px;
    font - size: 16px;
    color: white;
    font - weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    box - shadow: 0 10px 25px rgba(56, 189, 248, 0.25);
}

button:hover {
    transform: scale(1.07);
}

/* أنيميشن دخول */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

async function postWebhook(url, payload) {
    if (!url) return { skipped: true };

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(`Webhook error ${response.status}`);
    }

    return response;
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

// ===== PAGE LOAD ANIMATION =====function contact() {
const choice = confirm("Voulez-vous ouvrir WhatsApp pour contacter MILLIMAX ?");

if (choice) {
    window.open("https://wa.me/212600000000", "_blank");
} else {
    alert("Vous pouvez nous contacter plus tard.");
}
}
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
                function contact() {
                    alert("Merci de contacter MILLIMAX INDUSTRIAL");

                    // اختياري: فتح WhatsApp
                    // window.open("https://wa.me/212600000000", "_blank");
                } function contact() {
                    const go = confirm("Voulez-vous nous contacter via WhatsApp ?");

                    if (go) {
                        window.open("https://wa.me/212600000000", "_blank");
                    } else {
                        alert("Vous pouvez nous contacter plus tard.");
                    }
                }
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
        menuToggle.textContent = navLinks.classList.contains('open') ? ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ : ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.textContent = ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢
        });
    });
}

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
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
        const before = template.substring(0, numStart);
        const after = template.substring(numStart + numStr.length);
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
    // Create container if needed
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = 'position:fixed;top:88px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:10px;pointer-events:none;';
        document.body.appendChild(container);
    }

    const icons = {
        success: ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ error: ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ÃƒÆ�    // Phase 1: Importing
    status.textContent = 'Import des fichiers en cours...';�™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ info: ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢Ãƒ        status.textContent = 'Scan IA des documents PDF...';
        if (progressFill) progressFill.style.width = '40%';
        showToast('OCR et extraction des données en cours...', 'info');�‚Â¬Ãƒâ€¦Ã‚Â¡        status.textContent = 'Analyse des 145 lignes de prix...';
        if (progressFill) progressFill.style.width = '65%';�â‚¬Å¾Ã‚Â¢ Ã¢â‚¬â„¢ÃƒÆ�        status.textContent = 'Détection des anomalies de quantités...';
        if (progressFill) progressFill.style.width = '85%';�Â¬Ã‚Â  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ };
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

// ===== MILLI ANALYSIS  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ ENHANCED SIMULATION =====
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
    status.textContent = ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Import des fichiers en cours...';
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
        status.textContent = ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Scan IA des documents PDF...';
        if (progressFill) progressFill.style.width = '40%';
        showToast('OCR et extraction des données en cours...', 'info');
    }, 1200);

    // Phase 3: Analyzing
    setTimeout(() => {
        status.textContent = ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢  Analyse des 145 lignes de prix...';
        if (progressFill) progressFill.style.width = '65%';
    }, 2400);

    // Phase 4: Detecting anomalies
    setTimeout(() => {
        status.textContent = 'étection des anomalies de quantités...';
        if (progressFill) progressFill.style.width = '85%';
    }, 3500);

    // Phase 5: Complete
    setTimeout(() => {
        status.textContent = 'ée ées';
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

        showToast('Analyse complétectées et corrigées.', 'success');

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
            if (!result.skipped) {
                showToast('Analyse envoyée au workflow n8n.', 'success', 3000);
            }
        })
        .catch((err) => {
            console.warn('Webhook analyse indisponible:', err);
            showToast('Analyse conservée en local : webhook n8n indisponible.', 'warning', 5000);
        });
}

// ===== MAX OPTIMIZATION  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ ENHANCED =====
let maxCalculated = false;

function simulateMax() {
    if (!milliComplete) {
        runMaxAfterMilli = true;
        if (!milliRunning) simulateMilli();
        showToast('Analyse MILLI lancee automatiquement avant MAX', 'info');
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
        showToast('Le coefficient doit etre entre 1.00 et 3.00', 'error');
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
            toast: 'Mode SMART MAX active : ajustement au point d efficacite optimal.',
            finalToast: 'Optimisation SMART terminee : taux de succes estime a 92%.'
        },
        creative: {
            coeff: 1.25,
            toast: 'Mode CREATIVE AI active : variantes techniques innovantes incluses.',
            finalToast: 'Levier creatif detecte : reduction potentielle via phasage alternatif.'
        },
        balanced: {
            coeff,
            toast: 'Mode equilibre active : marge et competitivite sont ponderes.',
            finalToast: 'Offre equilibree calculee.'
        },
        aggressive: {
            coeff: Math.max(1.18, Math.min(coeff, 1.24)),
            toast: 'Mode agressif active : prix serre pour maximiser le volume.',
            finalToast: 'Offre agressive calculee avec marge surveillee.'
        },
        premium: {
            coeff: Math.max(coeff, 1.50),
            toast: 'Mode Premium active : forte marge et positionnement haut de gamme.',
            finalToast: 'Offre Premium calculee avec marge renforcee.'
        },
        'expert-manager': {
            coeff: 1.42,
            toast: 'Mode Expert Manager active : pilotage senior, risques maitrises et marge securisee.',
            finalToast: 'Expert Manager applique : supervision senior integree a l offre.'
        }
    };

    const selectedStrategy = strategySettings[stratValue] || strategySettings.balanced;
    let targetCoeff = selectedStrategy.coeff;
    if (coeffInput && targetCoeff !== coeff) coeffInput.value = targetCoeff.toFixed(2);

    showToast('Calcul de l offre optimale en cours...', 'info');
    showToast(selectedStrategy.toast, stratValue === 'creative' ? 'warning' : 'info', 3500);

    setTimeout(() => {
        showToast('Integration des provisions de risques (3%)...', 'info', 2000);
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
            showToast('Calcul MAX confirme par l API locale.', 'success', 2500);
        } catch (err) {
            console.warn('API MAX indisponible, calcul local utilise:', err);
            const totalFallback = Math.round(debourse * targetCoeff);
            result = {
                total: totalFallback,
                margin: Number((((totalFallback - debourse) / totalFallback) * 100).toFixed(1)),
                overhead: Math.round(debourse * 0.12),
                netProfit: totalFallback - debourse - Math.round(debourse * 0.12)
            };
            showToast('API locale indisponible : calcul MAX local utilise.', 'warning', 4000);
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
            btnMax.innerHTML = 'Recalculer l Offre';
            btnMax.classList.remove('btn-disabled');
            btnMax.classList.add('btn-red');
        }

        const stratName = strategy ? strategy.options[strategy.selectedIndex].text : 'Strategie standard';
        showToast(`Offre optimisee (${stratName}) : ${total.toLocaleString('fr-FR')} EUR - Marge ${margin}%`, 'success', 5000);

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

    showToast('Nouvelle étude prée', 'success');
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

        studiesValue.textContent = numberFormatter.format(studiesPerMonth);
        hoursValue.textContent = numberFormatter.format(hoursPerStudy);
        marginValue.textContent = euroFormatter.format(averageMargin);
        hoursSavedValue.textContent = `${numberFormatter.format(hoursSaved)} h`;
        extraStudiesValue.textContent = extraStudies.toLocaleString('fr-FR', {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        });
        monthlyGainValue.textContent = euroFormatter.format(monthlyGain);
        annualGainValue.textContent = euroFormatter.format(annualGain);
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

// ===== COEFFICIENT INPUT  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ LIVE PREVIEW =====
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
                    livePreview.textContent = `Estimation : ${preview.toLocaleString('fr-FR')}  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Marge ${margin}%`;
                    livePreview.classList.remove('hidden');
                }
            }
        } else {
            coeffInput.style.borderColor = 'rgba(239, 68, 68, 0.5)';
        }
    });
}

// ===== FAQ TOGGLE  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ ENHANCED =====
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

// ===== CONTACT FORM  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ ENHANCED VALIDATION =====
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
        console.warn('Contact local non sauvegarde:', err);
    }

    btn.innerHTML = '<span class="spinner"></span> Envoi en cours...';
    btn.classList.add('btn-disabled');
    btn.disabled = true;

    const { contactWebhookUrl } = getMillimaxConfig();

    postWebhook(contactWebhookUrl, lead)
        .then((result) => {
            if (success) success.classList.remove('hidden');
            btn.innerHTML = result.skipped ? 'Message prepare' : 'Message envoye';

            form.querySelectorAll('input, select, textarea').forEach(f => {
                f.disabled = true;
                f.style.opacity = '0.5';
            });

            if (!result.skipped) {
                showToast('Message envoye au workflow n8n.', 'success', 6000);
                return;
            }

            const mailSubject = encodeURIComponent(`MILLIMAX AI - ${lead.sujet || 'Contact'}`);
            const mailBody = encodeURIComponent(
                `Nom: ${lead.prenom} ${lead.nom}\n` +
                `Email: ${lead.email}\n` +
                `Societe: ${lead.societe || 'Non renseignee'}\n\n` +
                `${lead.message}`
            );

            showToast('Webhook non configure : ouverture du client email.', 'info', 6000);
            window.location.href = `mailto:contact@millimax-ai.fr?subject=${mailSubject}&body=${mailBody}`;
        })
        .catch((err) => {
            console.warn('Webhook contact indisponible:', err);
            btn.innerHTML = 'Reessayer';
            btn.classList.remove('btn-disabled');
            btn.disabled = false;
            showToast('Webhook n8n indisponible. Le message reste sauvegarde localement.', 'warning', 6000);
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
        if (menuToggle) menuToggle.textContent = ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢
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
    btn.innerHTML = ' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢
    btn.style.cssText = 'position:fixed;bottom:30px;right:30px;width:44px;height:44px;border-radius:50%;background:rgba(0,229,255,0.15);border:1px solid rgba(0,229,255,0.3);color:var(--cyan);font-size:1.2rem;cursor:pointer;z-index:999;opacity:0;transform:translateY(20px);transition:all 0.3s ease;backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;';
    document.body.appendChild(btn);

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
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

// ===== ACTIVE NAV LINK HIGHLIGHT ON SCROLL (for index.html) =====
(function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    if (sections.length === 0) return;

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });
        document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
})();

// ===== PRELOAD PAGES FOR FASTER NAVIGATION =====
(function prefetchPages() {
    const pages = ['index.html', 'app.html', 'methodologie.html', 'tarifs.html', 'contact.html', 'mentions-legales.html', 'confidentialite.html'];
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Wait until page is idle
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

// ===== COPY TO CLIPBOARD (for offer results) =====
function copyOffer() {
    const amount = document.getElementById('offer-amount');
    const margin = document.getElementById('offer-margin');
    if (amount && margin) {
        const text = `MILLIMAX AI  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Offre Optimale\nMontant: ${amount.textContent}\nMarge: ${margin.textContent}`;
        copyText(text).then(() => {
            showToast('Offre copiée dans le presse-papiers !', 'success', 2500);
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
    const coeffInput = document.getElementById('coeff-input');
    const strategy = document.getElementById('strategy-select');

    if (!amount || !margin || !maxCalculated) {
        showToast('Calculez d\'abord l\'offre MAX avant le téléchargement.', 'warning');
        return;
    }

    showToast('Génération du Mémoire Technique en cours...', 'info');
    setTimeout(() => {
        const memo = [
            'MILLIMAX AI - Mémoire Technique',
            `Date: ${new Date().toLocaleString('fr-FR')}`,
            '',
            'Synth Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ de l\'offre',
            `Montant final: ${amount.textContent}`,
            `Marge sécurisée: ${margin.textContent}`,
            `Coefficient de vente: ${coeffInput ? coeffInput.value : 'N/A'}`,
            `Stratégie: ${strategy ? strategy.options[strategy.selectedIndex].text : 'N/A'}`,
            '',
            'Analyse MILLI',
            '- 145 lignes de prix analysées',
            '- 12 anomalies de quantités détectées et corrigées',
            '- 3 postes sans prix unitaire identifiés pour vérification',
            '',
            'Optimisation MAX',
            '- Déboursé sec: 108 010  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢
            '- Frais généraux: 12% intégrés',
            '- Prix de vente optimisé selon le coefficient et la stratégie sélectionnés',
            '',
            'Note',
            'Document généré localement par l\'interface MILLIMAX AI.'
        ].join('\n');

        const blob = new Blob([memo], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `memoire-technique-millimax-${Date.now()}.txt`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        showToast('Mémoire Technique téléchargé !', 'success', 4000);
    }, 900);
}
// ===== CREATIVE STARFIELD PARTICLES =====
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

// ===== SHARE SITE SYSTEM =====
function shareSite() {
    const shareData = {
        title: 'MILLIMAX AI',
        text: 'Découvrez MILLIMAX AI  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Chiffrage Intelligent pour le BTP',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData)
            .then(() => showToast('Partage réussi !', 'success'))
            .catch((err) => console.log('Erreur de partage:', err));
    } else {
        copyText(window.location.href).then(() => {
            showToast('Lien copié ! Vous pouvez maintenant le partager.', 'success', 5000);
        }).catch(() => {
            showToast('Copie automatique indisponible : copiez l\'URL dans la barre d\'adresse.', 'warning', 6000);
        });
    }
}
// ===== VOICE COMMAND SIMULATION =====
function startVoiceSim() {
    showToast(' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ en cours... Dites "Lancer l\'analyse"', 'info');
    setTimeout(() => {
        showToast(' Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢  Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢  Ã¢â‚¬â„¢ Ã¢â‚¬â„¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ Ã¢â‚¬â„¢  Commande reconnue : "Lancer l\'analyse"', 'success');
        if (typeof simulateMilli === 'function') simulateMilli();
    }, 2500);
}

// ===== SIMULATE DOWNLOAD (Mémoire Technique) =====
function simulateDownload() {
    if (!maxCalculated) {
        showToast('Calculez d\'abord l\'offre avec MAX avant de télécharger.', 'warning');
        return;
    }

    const amount = document.getElementById('offer-amount')?.textContent || '—';
    const margin = document.getElementById('offer-margin')?.textContent || '—';
    const date = new Date().toLocaleDateString('fr-FR');

    const content = `MÉMOIRE TECHNIQUE — MILLIMAX AI
================================================
Date : ${date}
Généré par : MILLIMAX AI v3

RÉSULTATS DE L'ANALYSE MILLI
------------------------------
Lignes analysées     : 145
Anomalies détectées  : 12
Postes sans PU       : 3
Déboursé sec         : 108 010,00 €

RÉSULTATS DE L'OPTIMISATION MAX
--------------------------------
Offre finale         : ${amount}
Marge sécurisée      : ${margin}

DÉCOMPOSITION DU PRIX DE VENTE
--------------------------------
Déboursé sec (CP + FM + PR)
+ Frais généraux (12%)
+ Bénéfice net
= PRIX DE VENTE HT

================================================
Document confidentiel — MILLIMAX AI © 2026
Ce document ne doit pas être communiqué au client.
Seul le prix de vente final est transmis.
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MILLIMAX_Memoire_Technique_${date.replace(/\//g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('📥 Mémoire technique téléchargé !', 'success', 4000);
}

// ===== COPY OFFER TO CLIPBOARD =====
function copyOffer() {
    const amount = document.getElementById('offer-amount')?.textContent;
    const margin = document.getElementById('offer-margin')?.textContent;

    if (!amount || !maxCalculated) {
        showToast('Aucune offre à copier. Lancez d\'abord MAX.', 'warning');
        return;
    }

    const text = `Offre MILLIMAX : ${amount} — Marge : ${margin}`;
    copyText(text).then(() => {
        showToast('📋 Offre copiée dans le presse-papier !', 'success', 3000);
    }).catch(() => {
        showToast('Copie indisponible sur ce navigateur.', 'warning');
    });
}


// ===== COPY TEXT UTILITY =====
function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
    }
    // Fallback for older browsers
    return new Promise((resolve, reject) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        try {
            document.execCommand('copy');
            document.body.removeChild(textarea);
            resolve();
        } catch (err) {
            document.body.removeChild(textarea);
            reject(err);
        }
    });
}

// ===== FAQ TOGGLE (tarifs.html) =====
function toggleFaq(card) {
    const answer = card.querySelector('.faq-answer');
    const arrow = card.querySelector('.faq-arrow');
    if (!answer) return;

    const isOpen = !answer.classList.contains('hidden');

    // Close all open FAQs first
    document.querySelectorAll('.faq-answer').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.faq-arrow').forEach(el => {
        el.style.transform = 'rotate(0deg)';
        el.style.color = 'var(--text-muted)';
    });

    if (!isOpen) {
        answer.classList.remove('hidden');
        if (arrow) {
            arrow.style.transform = 'rotate(180deg)';
            arrow.style.color = 'var(--cyan)';
        }
    }
}

// ===== RESET STUDY (app.html navbar button) =====
function resetStudy(event) {
    // If already on app.html, reset the panels instead of navigating
    if (window.location.pathname.endsWith('app.html') || window.location.pathname === '/app.html') {
        event.preventDefault();

        // Reset MILLI panel
        milliComplete = false;
        milliRunning = false;
        maxCalculated = false;

        const milliStatus = document.getElementById('milli-status');
        const milliProgress = document.getElementById('milli-progress');
        const milliResults = document.getElementById('milli-results');
        const milliDetails = document.getElementById('milli-details');
        const milliProgressFill = document.getElementById('milli-progress-fill');
        const maxResults = document.getElementById('max-results');
        const livePreview = document.getElementById('live-preview');
        const btnMax = document.getElementById('btn-max');

        if (milliStatus) milliStatus.textContent = 'Cliquez ou glissez vos fichiers PDF / Excel ici';
        if (milliProgress) milliProgress.classList.add('hidden');
        if (milliResults) milliResults.classList.add('hidden');
        if (milliDetails) milliDetails.classList.add('hidden');
        if (milliProgressFill) milliProgressFill.style.width = '0%';
        if (maxResults) maxResults.classList.add('hidden');
        if (livePreview) { livePreview.classList.add('hidden'); livePreview.textContent = ''; }
        if (btnMax) { btnMax.disabled = false; btnMax.textContent = "Calculer l'Offre Optimale"; }

        const dropzone = document.getElementById('dropzone');
        if (dropzone) {
            dropzone.style.borderColor = '';
            dropzone.style.background = '';
        }

        showToast('✨ Nouvelle étude initialisée.', 'success', 3000);
    }
    // If on another page, let the default href navigate to app.html normally
}

// ===== LOCALSTORAGE — SAVE / LOAD STUDIES =====
function saveStudyToLocal(studyData) {
    try {
        const studies = JSON.parse(localStorage.getItem('millimax_studies') || '[]');
        studyData.id = Date.now();
        studyData.savedAt = new Date().toISOString();
        studies.unshift(studyData); // Most recent first
        // Keep only last 50 studies
        if (studies.length > 50) studies.splice(50);
        localStorage.setItem('millimax_studies', JSON.stringify(studies));
        return true;
    } catch (e) {
        console.warn('Impossible de sauvegarder l\'étude en local:', e);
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
