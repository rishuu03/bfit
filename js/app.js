/**
 * B FIT GYM VELLORE - Kinetic Interactive Engine & WhatsApp AI Assistant
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initMobileMenu();
    initFloorSwitcher();
    initModals();
    initProgramDetails();
    initContactForm();
    initActiveNavLinks();
    initWhatsAppBot();
});

/* -------------------------------------------------------------
 * 1. Navbar Scroll Behaviors
 * ------------------------------------------------------------- */
function initNavbarScroll() {
    const nav = document.getElementById('top-nav');
    if (!nav) return;

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY && currentScrollY > 150) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }

        if (currentScrollY > 50) {
            nav.classList.add('border-primary-container/40');
        } else {
            nav.classList.remove('border-primary-container/40');
        }

        lastScrollY = currentScrollY;
    });
}

/* -------------------------------------------------------------
 * 2. Mobile Drawer Navigation
 * ------------------------------------------------------------- */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const drawerOverlay = document.getElementById('mobile-drawer-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (!toggleBtn || !drawer) return;

    function openMenu() {
        drawer.classList.remove('translate-x-full');
        if (drawerOverlay) drawerOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        drawer.classList.add('translate-x-full');
        if (drawerOverlay) drawerOverlay.classList.add('hidden');
        document.body.style.overflow = '';
    }

    toggleBtn.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

/* -------------------------------------------------------------
 * 3. Interactive 3-Floors Switcher
 * ------------------------------------------------------------- */
const floorData = {
    1: {
        title: "FLOOR 01 — HEAVY IRON & POWER ZONE",
        subtitle: "The Foundation of Strength",
        description: "Raw industrial floor dedicated to heavy compound lifting, powerlifting racks, Olympic weightlifting platforms, dumbbells up to 60kg, and custom Hammer Strength plate-loaded machinery.",
        features: [
            "12 Heavy Power Racks & Olympic Platforms",
            "Dumbbell Racks from 2.5kg to 60kg",
            "Deadlift Platforms with Calibrated Steel Plates",
            "Dedicated Belt Squat & Hack Squat Units",
            "Chalk Stations & High-Performance Rubber Flooring"
        ],
        badge: "STRENGTH & HYPERTROPHY",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBioJj1IAH0uT9YUAx1bM06LqzrL8xQ2av7D74MfJPApAv-ePURyJOV2Sv2V880nyTZM2LyK3jI498zHuXaZfbGQ-E2E0Qz_zCplKTGE-iQdDSreUSIUeMjW3gRTDTnDPSk6znjalSilY7AL2CokNafN1XSoSi32ojxS1BjW7Q6bwGK2JYiwfawoiDFGYTGwuot7VYjBx5UP2JnySIMcs5sQpwP04MW0nb8lBtMrQABdmxzZhX18-3fuQ",
        sqft: "4,500 SQ. FT.",
        temp: "CHILLED AC (18°C)"
    },
    2: {
        title: "FLOOR 02 — METABOLIC ENGINE & CARDIO HUB",
        subtitle: "Unrelenting Conditioning",
        description: "High-intensity cardio grid equipped with curved manual treadmills, Concept2 rowing machines, SkiErgs, Assault Air Bikes, and dynamic HIIT bootcamp zone.",
        features: [
            "15+ Curved Manual Treadmills & Commercial Run Units",
            "Concept2 Rowers, Ergs & Assault Air Bikes",
            "Turf Sprint Track with Heavy Sled Push Area",
            "Heart Rate Monitoring System Integration",
            "Specialized MetCon & Functional Rig"
        ],
        badge: "CARDIO & ENDURANCE",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdUbucvI-jLpZ5Ugmf1vfRqYdTPTelIodShATBWWEChPcCpuV-KeKbrC8NS8yhN97X7dxi7uBT1VbbgKoL0sBhqSUFO7cq12mEGTGpIMbvQ5UUQ9zV0A4hz08qdssKrRrUWow1kwrNgy9BmStbQCFcMDxC24Jrm55mNevk6VMz36IpVyyGfOsXWl9xOyAK9s-xpOwMIriBMCBnrOm6ryufmspgz9EuaVwm7qqEa6hiV8BrWRHDC46mFA",
        sqft: "3,800 SQ. FT.",
        temp: "CLIMATE CONTROLLED AC"
    },
    3: {
        title: "FLOOR 03 — CALISTHENICS, MOBILITY & PHYSIO CLINIC",
        subtitle: "Body Control & Professional Recovery",
        description: "Third-tier specialized floor containing gymnastic ring setups, parallettes, mobility stretch zone, on-site physiotherapy clinic, and private steam room suites.",
        features: [
            "Gymnastic Rings, Pull-Up Station Rigs & Pegboards",
            "Dedicated Physiotherapy Diagnostic Room",
            "Post-Workout Eucalyptus Steam Rooms",
            "Mobility & Active Recovery Stretch Turf",
            "Private Locker Rooms & Cold Shower Suites"
        ],
        badge: "CALISTHENICS & RECOVERY",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_RbVT0V92B6_wiNo17lZCtmS88Nakz0TKf0GpgbzIsUAowpM05Dy1YPcQFawxPcmemw_3JI1loFLOTaf4ipYhnpCNwQssg8LGKoO8uY72PShHAsgT4EUR67KYGiDLPTWshLeSmKuEwn-0JFUf5inoUKm6wUsWRxxXBWYAt892dZpGKaEipppcJX-9TvHpEGy9qzoSiiSQJRy5ezkVfe2bez49c5Qiv4OrjX3mrTT7QWx6g8jVbI1Nmg",
        sqft: "4,000 SQ. FT.",
        temp: "RECOVERY & CLINICAL AMBIENCE"
    }
};

function initFloorSwitcher() {
    const tabs = document.querySelectorAll('.floor-tab-btn');
    const floorTitle = document.getElementById('floor-title');
    const floorSubtitle = document.getElementById('floor-subtitle');
    const floorDesc = document.getElementById('floor-desc');
    const floorFeatures = document.getElementById('floor-features');
    const floorBadge = document.getElementById('floor-badge');
    const floorImage = document.getElementById('floor-img');
    const floorSqft = document.getElementById('floor-sqft');
    const floorTemp = document.getElementById('floor-temp');

    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const floorNum = tab.getAttribute('data-floor');
            const data = floorData[floorNum];

            if (!data) return;

            tabs.forEach(t => {
                t.classList.remove('floor-tab-active', 'bg-primary-container', 'text-white', 'border-primary-container');
                t.classList.add('bg-surface-container', 'text-on-surface-variant', 'border-surface-variant');
            });
            tab.classList.add('floor-tab-active', 'bg-primary-container', 'text-white', 'border-primary-container');
            tab.classList.remove('bg-surface-container', 'text-on-surface-variant', 'border-surface-variant');

            if (floorTitle) floorTitle.textContent = data.title;
            if (floorSubtitle) floorSubtitle.textContent = data.subtitle;
            if (floorDesc) floorDesc.textContent = data.description;
            if (floorBadge) floorBadge.textContent = data.badge;
            if (floorSqft) floorSqft.textContent = data.sqft;
            if (floorTemp) floorTemp.textContent = data.temp;

            if (floorImage) {
                floorImage.style.opacity = '0.3';
                setTimeout(() => {
                    floorImage.src = data.image;
                    floorImage.style.opacity = '0.8';
                }, 150);
            }

            if (floorFeatures) {
                floorFeatures.innerHTML = data.features.map(feat => `
                    <li class="flex items-center gap-3 text-on-surface font-body-md">
                        <span class="w-2 h-2 bg-primary-container flex-shrink-0"></span>
                        <span>${feat}</span>
                    </li>
                `).join('');
            }
        });
    });
}

/* -------------------------------------------------------------
 * 4. Booking & Trial Modals
 * ------------------------------------------------------------- */
function initModals() {
    const bookingModal = document.getElementById('booking-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal-btn');
    const openModalBtns = document.querySelectorAll('[data-open-modal="booking"]');

    if (!bookingModal) return;

    function openBookingModal(type = 'trial', trainerName = '') {
        bookingModal.classList.remove('hidden');
        bookingModal.classList.add('flex');
        document.body.style.overflow = 'hidden';

        const serviceSelect = document.getElementById('modal-service-type');
        if (serviceSelect) {
            if (type === 'physio') serviceSelect.value = 'physio';
            else if (type === 'trainer') serviceSelect.value = 'trainer';
            else if (type === 'trial') serviceSelect.value = 'trial';
            else serviceSelect.value = 'general';
        }

        const notesInput = document.getElementById('modal-notes');
        if (notesInput && trainerName) {
            notesInput.value = `Requesting session with Coach ${trainerName}`;
        }
    }

    function closeBookingModal() {
        bookingModal.classList.add('hidden');
        bookingModal.classList.remove('flex');
        document.body.style.overflow = '';
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const modalType = btn.getAttribute('data-modal-type') || 'trial';
            const trainer = btn.getAttribute('data-trainer') || '';
            openBookingModal(modalType, trainer);
        });
    });

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', closeBookingModal);
    });

    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeBookingModal();
        }
    });

    const bookingForm = document.getElementById('modal-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('modal-name')?.value || 'Athlete';
            const phone = document.getElementById('modal-phone')?.value || '';
            const service = document.getElementById('modal-service-type')?.value || 'Free Trial Workout';

            closeBookingModal();
            showToast(`CONFIRMED: Request logged for ${name}. Opening WhatsApp...`);
            bookingForm.reset();

            setTimeout(() => {
                openWhatsAppDirect(`Hi B FIT Gym Vellore! My name is ${name} (${phone}). I would like to book a ${service} session.`);
            }, 1000);
        });
    }
}

/* -------------------------------------------------------------
 * 5. Program Details Modal / Expander
 * ------------------------------------------------------------- */
const programDetailsMap = {
    weight: {
        title: "WEIGHT TRAINING & POWERLIFTING",
        badge: "FOUNDATION DISCIPLINE",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBs5GzIrOEWm8yzzOcnjwLG_4pupCb6M_DdecXJ5ZONaDOlT4KHAnCQgsSMZzG2yrA5Wk3S2RDJsytnzcTy4UQdCIaMPNiHAxiaspsGgEFGrjGNYFX7LD_gurVRjC4yARpN9o69O8I0L4NJz44njfX1u5815YKvmg6gKyQpuX7L37Fx_dVUGkkct47Ffr2vo-APQsxRyItnD5VNPYQGG0FqgA22CJPL5hnMt3GGKywVMe9bwZpGydI6JQ",
        desc: "Master compound movements (Squat, Bench Press, Deadlift, Overhead Press) through periodized progressive overload. Designed to increase neurological drive, muscular density, and structural bone health.",
        schedule: "Mon, Wed, Fri | 6:00 AM & 6:00 PM",
        intensity: "HIGH / HEAVY TENSION",
        equipment: "Eleiko Olympic Plates, Rogue Power Racks, Calibrated Iron"
    },
    crossfit: {
        title: "CROSSFIT & METABOLIC CONDITIONING",
        badge: "HIGH INTENSITY",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAW0B2HpD_XTWnirf39KFY0cBFlBiIbQaaRpsFitGospSJndcOQ5sz-4-Xpwx8EDfA5J4duFULF8WSfeVvk9nICyZIin20badFo7PRimpiY_8hDZR8y_mIoRw6G1Y3UdK3J57_b278USFUsHJQ6s3JqtQT7vLk58pcaMJ-uvEi-wWkKwhQdpNtpNxjLyPAxvnlxO9RqwrrkLPCqvWI0j1JCWpsQdRHJCFHwV9bQTLrycv6Y7aQXRqrpWw",
        desc: "Constantly varied functional movements executed at high intensity. Combines weightlifting, gymnastics, and monostructural cardio in daily Workouts of the Day (WODs).",
        schedule: "Mon - Sat | Daily WOD Batches",
        intensity: "VERY HIGH",
        equipment: "Rigs, Wall Balls, Plyo Boxes, Kettlebells, Speed Ropes"
    },
    calisthenics: {
        title: "CALISTHENICS & BODYWEIGHT MASTERY",
        badge: "GYMNASTIC POWER",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5MYjJKavlZyLMrVQpQWYV_BTXRxenZMqsGcmVJaxfPa6Ephs-TGm1EaOQEumT4YqtrvR4iCigf2BM0oxL532UuflDYD1CUBu-lidXx2HhmQvAH8sjg_Z_RuxOFujMtMxAx6uee9ElLOBgMKV-VkkN4EUDhs8lel7yq6g1Ej0_3DHe7VgFY80BGoWGgatVSWrQxwaFNlAWwpW0PYLq70W31SjBekrc0H-jcruSRy7MV5C7zbiJN5BY-A",
        desc: "Forge extreme relative strength and core stability through gymnastic ring work, muscle-ups, handstands, lever progressions, and explosive bodyweight mechanics.",
        schedule: "Tue, Thu, Sat | 7:00 AM & 5:00 PM",
        intensity: "MODERATE TO HIGH",
        equipment: "Gymnastic Wooden Rings, Parallettes, Pegboards, Resistance Bands"
    },
    bootcamp: {
        title: "INDUSTRIAL BOOTCAMP & GROUP SHRED",
        badge: "GROUP DISCIPLINE",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzqFC3Ae3C-6NlU9rfiMit96wMdMzQ-nrWV8--sp2lPItoXPLwOBbhZK6p1TW2eHfnoOYkSBqTPga_e4shWDtm1zfxd7TeyR1kQUxwLdg_8ptNg6dWIrrNbnFTj2D_YzadP8Xz_ByjxejBke-3JIbfRHEcWXuqI1WrejJzgruhMc7wQLa3u7H-4Up7OSYtMCgKv1Ol70EgDR2e2QwNXzPGSf0LwEcu7VWGBMCqdHuh_jHdI3CPh8W7vQ",
        desc: "High-energy squad training focusing on kettlebell circuits, battle ropes, sled pushes, and team-based metabolic challenges under relentless coach supervision.",
        schedule: "Mon - Sat | Morning & Evening Batches",
        intensity: "HIGH METABOLIC SHRED",
        equipment: "Heavy Battle Ropes, Competition Kettlebells, Sleds & Turf Track"
    },
    physio: {
        title: "ON-SITE PHYSIOTHERAPY & CLINICAL REHAB",
        badge: "INJURY PREVENTION",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_RbVT0V92B6_wiNo17lZCtmS88Nakz0TKf0GpgbzIsUAowpM05Dy1YPcQFawxPcmemw_3JI1loFLOTaf4ipYhnpCNwQssg8LGKoO8uY72PShHAsgT4EUR67KYGiDLPTWshLeSmKuEwn-0JFUf5inoUKm6wUsWRxxXBWYAt892dZpGKaEipppcJX-9TvHpEGy9qzoSiiSQJRy5ezkVfe2bez49c5Qiv4OrjX3mrTT7QWx6g8jVbI1Nmg",
        desc: "Professional sports physiotherapy led by certified clinicians. Includes joint mobility screening, posture correction, dry needling, cupping therapy, and rehab programming.",
        schedule: "By Appointment | Mon - Sat",
        intensity: "CLINICAL AUDIT / RECOVERY",
        equipment: "Treatment Tables, Diagnostic FMS Kits, Ultrasound & Electrotherapy"
    }
};

function initProgramDetails() {
    const modal = document.getElementById('program-modal');
    const openBtns = document.querySelectorAll('[data-program-key]');
    const closeBtns = document.querySelectorAll('.close-program-modal');

    if (!modal) return;

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const key = btn.getAttribute('data-program-key');
            const data = programDetailsMap[key];

            if (!data) return;

            document.getElementById('prog-modal-title').textContent = data.title;
            document.getElementById('prog-modal-badge').textContent = data.badge;
            document.getElementById('prog-modal-desc').textContent = data.desc;
            document.getElementById('prog-modal-schedule').textContent = data.schedule;
            document.getElementById('prog-modal-intensity').textContent = data.intensity;
            document.getElementById('prog-modal-equipment').textContent = data.equipment;
            document.getElementById('prog-modal-img').src = data.image;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        });
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        }
    });
}

/* -------------------------------------------------------------
 * 6. Contact Form Submission
 * ------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('inquiry-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const interestSelect = document.getElementById('interest');

        const name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : '';
        const interest = interestSelect ? interestSelect.value : 'General Membership';

        if (!name || !phone) {
            showToast('PLEASE ENTER YOUR NAME AND PHONE NUMBER.', 'error');
            return;
        }

        form.reset();
        showToast(`COMMAND RECEIVED, ${name.toUpperCase()}! Opening WhatsApp to connect directly with Katpadi HQ...`);

        setTimeout(() => {
            openWhatsAppDirect(`Hi B FIT Gym Vellore! My name is ${name} (${phone}). I am interested in ${interest}. Please send me details.`);
        }, 1000);
    });
}

/* -------------------------------------------------------------
 * 7. Active Link Scroll Highlighting
 * ------------------------------------------------------------- */
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.desktop-nav-link');

    if (!sections.length || !navLinks.length) return;

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}`) {
                link.classList.add('text-primary-container', 'border-b-2', 'border-primary-container', 'pb-1');
                link.classList.remove('text-on-surface-variant');
            } else {
                link.classList.remove('text-primary-container', 'border-b-2', 'border-primary-container', 'pb-1');
                link.classList.add('text-on-surface-variant');
            }
        });
    });
}

/* -------------------------------------------------------------
 * 8. WhatsApp AI Chatbot & Clean Redirection Engine
 * ------------------------------------------------------------- */
const GYM_WHATSAPP_NUMBER = "917418531231";

/**
 * Strips raw emojis and handles clean URL encoding ONCE to avoid %F0%9F%8F... percent-encoding glitches.
 */
function cleanTextForWhatsApp(text) {
    if (!text) return "";
    let clean = text;
    try {
        if (clean.includes('%')) {
            clean = decodeURIComponent(clean);
        }
    } catch(e) {}
    
    // Remove complex emoji unicode surrogate pairs to ensure 100% clean plain text
    clean = clean.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');
    return clean.replace(/\s+/g, ' ').trim();
}

function openWhatsAppDirect(customText = "") {
    const defaultMsg = "Hi B FIT Gym Vellore! I want to inquire about gym membership, 3 floors facility, and booking a trial.";
    const rawText = customText ? cleanTextForWhatsApp(customText) : defaultMsg;
    const textToSend = encodeURIComponent(rawText);
    const whatsappUrl = `https://wa.me/${GYM_WHATSAPP_NUMBER}?text=${textToSend}`;
    window.open(whatsappUrl, '_blank');
}

function initWhatsAppBot() {
    const waTrigger = document.getElementById('whatsapp-widget-btn');
    const waWidget = document.getElementById('whatsapp-chat-widget');
    const waClose = document.getElementById('whatsapp-chat-close');
    const waInput = document.getElementById('whatsapp-user-input');
    const waSend = document.getElementById('whatsapp-send-btn');
    const waMessages = document.getElementById('whatsapp-messages-container');
    const waDirectBtn = document.getElementById('whatsapp-direct-link');
    const quickChips = document.querySelectorAll('.wa-quick-chip');

    if (!waTrigger || !waWidget) return;

    waTrigger.addEventListener('click', () => {
        waWidget.classList.toggle('hidden');
        if (!waWidget.classList.contains('hidden')) {
            if (waInput) waInput.focus();
        }
    });

    if (waClose) {
        waClose.addEventListener('click', () => {
            waWidget.classList.add('hidden');
        });
    }

    if (waDirectBtn) {
        waDirectBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openWhatsAppDirect("Hi B FIT Gym Vellore! I want to inquire about your 3-floor membership plans.");
        });
    }

    function getBotResponse(userMsg) {
        const msg = userMsg.toLowerCase();

        if (msg.includes('trial') || msg.includes('free') || msg.includes('book')) {
            return "Absolutely! We offer a **Free Trial Session** for new athletes. You can test all 3 floors including Heavy Iron and Cardio engines. Click below to confirm directly on WhatsApp!";
        } else if (msg.includes('trainer') || msg.includes('coach') || msg.includes('jothi') || msg.includes('deva')) {
            return "Our Lead Coaches are **Coach Jothi** (Strength & Powerlifting) and **Coach Deva** (Physio & MetCon). We provide 1-on-1 personalized transformation blueprints!";
        } else if (msg.includes('physio') || msg.includes('injury') || msg.includes('rehab')) {
            return "We have a dedicated **On-Site Physiotherapy Clinic** on Floor 03. Every new member receives a Diagnostic Pre-Assessment for joint mobility and injury prevention!";
        } else if (msg.includes('timing') || msg.includes('time') || msg.includes('hour') || msg.includes('open')) {
            return "Operational Hours: Monday to Saturday, 6:00 AM to 9:00 PM. Sundays are reserved for active recovery.";
        } else if (msg.includes('location') || msg.includes('where') || msg.includes('address') || msg.includes('katpadi')) {
            return "Katpadi HQ, Vellore (Coordinates: 12.9684° N, 79.1325° E). Located right in Katpadi with 3 dedicated specialized floors!";
        } else if (msg.includes('price') || msg.includes('cost') || msg.includes('fee') || msg.includes('plan')) {
            return "We have Monthly, Quarterly, and Annual Elite Membership tiers. Contact our Katpadi HQ team directly on WhatsApp for today's active plan offers!";
        } else {
            return "Thanks for reaching out! B Fit Gym Vellore features 3 floors of pure power, on-site physiotherapy, and elite strength coaches. Let's get you connected directly with our team on WhatsApp!";
        }
    }

    function appendMessage(sender, text) {
        if (!waMessages) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = sender === 'user'
            ? 'self-end bg-primary-container text-white px-3.5 py-2 max-w-[85%] text-xs font-body-md sharp animate-fade-in'
            : 'self-start bg-surface-container-high border border-surface-variant text-on-surface px-3.5 py-2 max-w-[85%] text-xs font-body-md sharp animate-fade-in';
        
        msgDiv.innerHTML = text;
        waMessages.appendChild(msgDiv);
        waMessages.scrollTop = waMessages.scrollHeight;
    }

    function handleSend(userText) {
        const text = userText || (waInput ? waInput.value.trim() : '');
        if (!text) return;

        appendMessage('user', text);
        if (waInput) waInput.value = '';

        setTimeout(() => {
            const botReply = getBotResponse(text);
            appendMessage('bot', botReply);

            // Clean topic string for WhatsApp action button
            const topic = cleanTextForWhatsApp(text);

            setTimeout(() => {
                const actionDiv = document.createElement('div');
                actionDiv.className = 'self-start my-1 max-w-[90%]';
                actionDiv.innerHTML = `
                    <button data-[#25D366] onclick="openWhatsAppDirect('Hi B FIT Gym Vellore! I would like to inquire about: ${topic}')" class="bg-[#25D366] hover:bg-[#20bd5a] text-black font-label-sm font-bold text-[11px] px-3 py-2 uppercase tracking-wider flex items-center gap-1.5 sharp shadow-md transition-all">
                        <span class="material-symbols-outlined text-sm">chat</span> Continue on WhatsApp (+91 74185 31231)
                    </button>
                `;
                waMessages.appendChild(actionDiv);
                waMessages.scrollTop = waMessages.scrollHeight;
            }, 300);

        }, 600);
    }

    if (waSend) {
        waSend.addEventListener('click', () => handleSend());
    }

    if (waInput) {
        waInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

    quickChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const chipText = chip.textContent.trim();
            handleSend(chipText);
        });
    });
}

/* -------------------------------------------------------------
 * Toast Notification System
 * ------------------------------------------------------------- */
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'fixed bottom-24 right-6 z-50 flex flex-col gap-3 max-w-md w-full px-4 pointer-events-none';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const borderColor = type === 'error' ? 'border-error' : 'border-primary-container';
    const textColor = type === 'error' ? 'text-error' : 'text-primary-container';

    toast.className = `pointer-events-auto bg-surface-container-lowest border-2 ${borderColor} p-4 shadow-2xl flex items-start gap-4 animate-fade-in sharp`;
    toast.innerHTML = `
        <span class="material-symbols-outlined ${textColor} text-2xl" data-weight="fill">
            ${type === 'error' ? 'warning' : 'check_circle'}
        </span>
        <div class="flex-1">
            <p class="font-label-sm text-xs ${textColor} uppercase tracking-widest mb-1">
                ${type === 'error' ? 'ALERT' : 'STATUS UPDATE'}
            </p>
            <p class="font-body-md text-sm text-on-surface leading-tight">${message}</p>
        </div>
        <button class="text-on-surface-variant hover:text-white" onclick="this.parentElement.remove()">
            <span class="material-symbols-outlined text-sm">close</span>
        </button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}
