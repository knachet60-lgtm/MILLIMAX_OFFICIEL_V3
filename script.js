// ============================================
// MILLIMAX AI — Enhanced JavaScript UX
// ============================================

// ===== PAGE LOAD ANIMATION =====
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
        navLinks.classList.toggle('open');
        menuToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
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

    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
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

// ===== MILLI ANALYSIS — ENHANCED SIMULATION =====
let milliComplete = false;
let milliRunning = false;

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
    status.textContent = '📂 Import des fichiers en cours...';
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
        status.textContent = '🔍 Scan IA des documents PDF...';
        if (progressFill) progressFill.style.width = '40%';
        showToast('OCR et extraction des données en cours...', 'info');
    }, 1200);

    // Phase 3: Analyzing
    setTimeout(() => {
        status.textContent = '📊 Analyse des 145 lignes de prix...';
        if (progressFill) progressFill.style.width = '65%';
    }, 2400);

    // Phase 4: Detecting anomalies
    setTimeout(() => {
        status.textContent = '🎯 Détection des anomalies de quantités...';
        if (progressFill) progressFill.style.width = '85%';
    }, 3500);

    // Phase 5: Complete
    setTimeout(() => {
        status.textContent = '✅ Analyse terminée — 145 lignes traitées';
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

        milliComplete = true;
        milliRunning = false;
    }, 4500);
}

// ===== MAX OPTIMIZATION — ENHANCED =====
let maxCalculated = false;

function simulateMax() {
    if (!milliComplete) {
        showToast('Veuillez d\'abord lancer l\'analyse MILLI', 'warning');
        return;
    }

    const maxResults = document.getElementById('max-results');
    const btnMax = document.getElementById('btn-max');
    const coeffInput = document.getElementById('coeff-input');
    const offerAmount = document.getElementById('offer-amount');
    const offerMargin = document.getElementById('offer-margin');

    if (!maxResults) return;

    // Validate coefficient
    const coeff = coeffInput ? parseFloat(coeffInput.value) : 1.35;
    if (isNaN(coeff) || coeff < 1.0 || coeff > 3.0) {
        showToast('Le coefficient doit être entre 1.00 et 3.00', 'error');
        return;
    }

    // Animate button
    if (btnMax) {
        btnMax.innerHTML = '<span class="spinner"></span> Optimisation en cours...';
        btnMax.classList.add('btn-disabled');
        btnMax.style.animation = 'none';
    }

    showToast('Calcul de l\'offre optimale en cours...', 'info');

    // Phase 1: Calculating
    setTimeout(() => {
        showToast('Intégration des provisions de risques (3%)...', 'info', 2000);
    }, 600);

    // Logic for "Best and Most Efficient" Strategy
        const strategy = document.getElementById('strategy-select');
        const stratValue = strategy ? strategy.value : 'balanced';
        
        let targetCoeff = coeff;
        if (stratValue === 'smart') {
            targetCoeff = 1.32; // Mathematical optimal point for this simulation
            if (coeffInput) coeffInput.value = "1.32";
            showToast('Mode SMART MAX activé : Ajustement au point d\'efficacité optimal.', 'info');
        } else if (stratValue === 'creative') {
            targetCoeff = 1.25; // Lower price but higher value through innovation
            if (coeffInput) coeffInput.value = "1.25";
            showToast('Mode CREATIVE AI : Suggestion de variantes techniques innovantes incluse.', 'warning');
        }

    // Phase 2: Show results
    setTimeout(() => {
        const debourse = 108010;
        const total = Math.round(debourse * targetCoeff);
        const margin = (((total - debourse) / total) * 100).toFixed(1);
        const fraisGeneraux = Math.round(debourse * 0.12);
        const benefice = total - debourse - fraisGeneraux;

        if (stratValue === 'smart') {
            showToast('OPTIMISATION TERMINÉE : Taux de succès estimé à 92%.', 'success', 5000);
        } else if (stratValue === 'creative') {
            showToast('LEVIER CRÉATIF DÉTECTÉ : -8% de coûts via phasage alternatif.', 'success', 5000);
        }

        // Animate the amount counting up
        if (offerAmount) {
            animateValue(offerAmount, 0, total, 1200, (val) => {
                return val.toLocaleString('fr-FR') + ',00 €';
            });
        }
        if (offerMargin) {
            animateValue(offerMargin, 0, parseFloat(margin) * 10, 1000, (val) => {
                return (val / 10).toFixed(1) + '%';
            });
        }

        // Update breakdown cards
        const breakdownCards = maxResults.querySelectorAll('[data-value]');
        if (breakdownCards.length >= 3) {
            breakdownCards[0].textContent = debourse.toLocaleString('fr-FR') + ' €';
            breakdownCards[1].textContent = fraisGeneraux.toLocaleString('fr-FR') + ' €';
            breakdownCards[2].textContent = benefice.toLocaleString('fr-FR') + ' €';
        }

        maxResults.classList.remove('hidden');
        maxResults.style.animation = 'fadeInUp 0.5s ease-out';

        // Restore button
        if (btnMax) {
            btnMax.innerHTML = '🔄 Recalculer l\'Offre';
            btnMax.classList.remove('btn-disabled');
            btnMax.classList.add('btn-red');
        }

        // Strategy-based toast
        const strategy = document.getElementById('strategy-select');
        const stratName = strategy ? strategy.options[strategy.selectedIndex].text : '';
        showToast(`Offre optimisée : ${total.toLocaleString('fr-FR')} € — Marge ${margin}%`, 'success', 5000);

        maxCalculated = true;
    }, 2200);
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

// ===== COEFFICIENT INPUT — LIVE PREVIEW =====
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
                    livePreview.textContent = `Estimation : ${preview.toLocaleString('fr-FR')} € — Marge ${margin}%`;
                    livePreview.classList.remove('hidden');
                }
            }
        } else {
            coeffInput.style.borderColor = 'rgba(239, 68, 68, 0.5)';
        }
    });
}

// ===== FAQ TOGGLE — ENHANCED =====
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

// ===== CONTACT FORM — ENHANCED VALIDATION =====
function handleContactSubmit(e) {
    e.preventDefault();

    const btn = document.getElementById('contact-submit-btn');
    const success = document.getElementById('contact-success');
    const form = document.getElementById('contact-form');

    if (!btn || !form) return;

    // Validate fields
    const email = document.getElementById('contact-email');
    if (email && !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showToast('Veuillez entrer une adresse email valide', 'error');
        email.style.borderColor = 'rgba(239, 68, 68, 0.5)';
        email.focus();
        return;
    }

    // Animate button
    btn.innerHTML = '<span class="spinner"></span> Envoi en cours...';
    btn.classList.add('btn-disabled');
    btn.disabled = true;

    showToast('Envoi de votre message...', 'info', 2000);

    setTimeout(() => {
        if (success) success.classList.remove('hidden');
        btn.innerHTML = '✅ Message envoyé !';

        // Disable form
        form.querySelectorAll('input, select, textarea').forEach(f => {
            f.disabled = true;
            f.style.opacity = '0.5';
        });

        showToast('Message envoyé avec succès ! Nous vous répondrons sous 24h.', 'success', 6000);
    }, 2000);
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
    const pages = ['index.html', 'app.html', 'methodologie.html', 'tarifs.html', 'contact.html'];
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
        const text = `MILLIMAX AI — Offre Optimale\nMontant: ${amount.textContent}\nMarge: ${margin.textContent}`;
        navigator.clipboard.writeText(text).then(() => {
            showToast('Offre copiée dans le presse-papiers !', 'success', 2500);
        }).catch(() => {
            showToast('Impossible de copier', 'error');
        });
    }
}

// ===== DOWNLOAD SIMULATION =====
function simulateDownload() {
    showToast('Génération du Mémoire Technique en cours...', 'info');
    setTimeout(() => {
        showToast('Mémoire Technique généré ! (Fonctionnalité démo)', 'success', 4000);
    }, 2000);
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
        text: 'Découvrez MILLIMAX AI — Chiffrage Intelligent pour le BTP',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData)
            .then(() => showToast('Partage réussi !', 'success'))
            .catch((err) => console.log('Erreur de partage:', err));
    } else {
        // Fallback to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('Lien copié ! Vous pouvez maintenant le partager.', 'success', 5000);
        });
    }
}

// ===== VOICE COMMAND SIMULATION =====
function startVoiceSim() {
    showToast('🎤 Écoute en cours... Dites "Lancer l\'analyse"', 'info');
    setTimeout(() => {
        showToast('🔊 Commande reconnue : "Lancer l\'analyse"', 'success');
        if (typeof simulateMilli === 'function') simulateMilli();
    }, 2500);
}
