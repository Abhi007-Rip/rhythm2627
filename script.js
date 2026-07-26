/* ==========================================================================
   1. COUNTDOWN TIMER LOGIC
   ========================================================================== */
function updateCountdown() {
    const targetDate = new Date("August 20, 2026 00:00:00").getTime();
    const now = new Date().getTime();
    const timeDifference = targetDate - now;

    if (timeDifference > 0) {
        const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
        
        document.getElementById("days").innerText = String(days).padStart(2, '0');
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    } else {
        document.getElementById("countdown").innerHTML = 
            "<p style='color: var(--gold-light); font-family: Cinzel, serif;'>The Event Has Started!</p>";
    }
}
setInterval(updateCountdown, 1000); 
updateCountdown();

/* ==========================================================================
   2. GLOBAL CONFIGURATION & DATA
   ========================================================================== */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwp_rZPgiG4aCUbqUKNb3rtNNhjabmC2uMv4LCjJU2jCavCwM_KB4XwokeE7uwn2b7hIg/exec";

const events = [
    "TREASURE HUNT", "QUIZ", "HAIR DO", "COOK WITHOUT FIRE", 
    "IPL AUCTION", "RAMP WALK", "MEHANDHI", "CONNECTION", 
    "PENCIL SKETCH", "MEME CREATION", "REEL CREATION", "HEADPHONE PARTY"
];

/* ==========================================================================
   3. SCREEN TRANSITION & EXPERIENCE INITIALIZATION
   ========================================================================== */
function startExperience() {
    const initialScreen = document.getElementById("initial-screen");
    const introScreen = document.getElementById("intro-screen");
    const flyingSword = document.querySelector(".flying-sword");
    const mainContent = document.getElementById("main-content");

    initialScreen.classList.add("blur-out-effect");
    introScreen.style.display = "block";
    
    flyingSword.classList.remove("animate");
    void flyingSword.offsetWidth; 
    flyingSword.classList.add("animate");

    const grid = document.getElementById("grid");
    grid.innerHTML = "";
    events.forEach(event => {
        grid.innerHTML += `
            <div class="card vintage-frame-container"
            style="background: linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.85)), url('${event}.jpg'); background-size:cover; background-position:center;"
            onclick="openModal('${event}')">
                <h3>${event}</h3>
                <p>Click to open registration form</p>
            </div>
        `;
    });

    setTimeout(() => {
        initialScreen.style.display = "none";
        mainContent.classList.add("reveal");
        
        setTimeout(() => {
            document.getElementById("avatarLayer").classList.add("visible");
            initDeviceSpecific3D(); 
            initScrollAnimations();
            triggerWelcomePopup();
        }, 200);
    }, 600); 

    setTimeout(() => {
        introScreen.style.display = "none";
    }, 1250);
}

/* ==========================================================================
   4. INTERACTION & SYSTEM POPUPS
   ========================================================================== */
function triggerWelcomePopup() {
    if (!sessionStorage.getItem('rhythmWelcomeShown')) {
        const popup = document.getElementById('welcome-popup');
        popup.classList.add('show');
        setTimeout(() => { popup.classList.remove('show'); }, 4000);
        sessionStorage.setItem('rhythmWelcomeShown', 'true');
    }
}

function initDeviceSpecific3D() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    let currentOS = 'Desktop';
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) currentOS = 'iOS';
    else if (/android/i.test(userAgent)) currentOS = 'Android';

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        if (currentOS === 'iOS') {
            card.addEventListener('touchstart', () => { 
                card.style.transform = `perspective(1000px) translateZ(-30px) rotateX(-8deg) scale(0.95)`; 
                card.style.boxShadow = `0 5px 15px rgba(0,0,0,0.8)`; 
            }, {passive: true});
            card.addEventListener('touchend', () => { 
                card.style.transform = `perspective(1000px) translateZ(0px) rotateX(0deg) scale(1)`; 
                card.style.boxShadow = `none`; 
            });
        } else if (currentOS === 'Android') {
            card.addEventListener('touchstart', () => { 
                card.style.transform = `perspective(1000px) translateZ(60px) translateY(-10px) rotateX(5deg) scale(1.05)`; 
                card.style.boxShadow = `0 30px 50px rgba(225, 179, 67, 0.4)`; 
            }, {passive: true});
            card.addEventListener('touchend', () => { 
                card.style.transform = `perspective(1000px) translateZ(0px) translateY(0px) rotateX(0deg) scale(1)`; 
                card.style.boxShadow = `none`; 
            });
        } else {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; 
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2; 
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -18; 
                const rotateY = ((x - centerX) / centerX) * 18;
                
                card.style.setProperty('--mouseX', `${x}px`); 
                card.style.setProperty('--mouseY', `${y}px`);
                
                const shadowX = (centerX - x) / 8; 
                const shadowY = (centerY - y) / 8;
                
                card.style.transition = 'none'; 
                card.style.boxShadow = `${shadowX}px ${shadowY}px 40px rgba(225, 179, 67, 0.45)`;
                card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.06, 1.06, 1.06)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease';
                card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`; 
                card.style.boxShadow = `none`;
            });
        }
    });

    document.addEventListener('mousemove', (e) => {
        if(currentOS !== 'Desktop') return;
        const avatar = document.getElementById('background-avatar');
        if(avatar && document.getElementById('avatarLayer').classList.contains('visible')) {
            const x = (window.innerWidth / 2 - e.pageX) / 50; 
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            avatar.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
        }
    });
}

function initScrollAnimations() {
    const cards = document.querySelectorAll('.card');
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { 
                entry.target.classList.add('scroll-visible'); 
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);
    cards.forEach(card => { observer.observe(card); });
}

if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (event) => {
        if (event.gamma !== null) {
            const titleElement = document.querySelector('.rhythm-title');
            const subtitleElement = document.querySelector('.rhythm-subtitle');
            if (titleElement && subtitleElement) {
                titleElement.classList.add('tilt-active'); 
                subtitleElement.classList.add('tilt-active');
                let tiltAngle = event.gamma;
                if (tiltAngle < -45) tiltAngle = -45; 
                if (tiltAngle > 45) tiltAngle = 45;
                const dynamicShinePosition = ((tiltAngle + 45) / 90) * 200;
                titleElement.style.setProperty('--shine-pos', `${dynamicShinePosition}%`);
                subtitleElement.style.setProperty('--shine-pos', `${dynamicShinePosition}%`);
            }
        }
    }, true);
}

/* ==========================================================================
   5. MODAL MANAGEMENT (OPEN / CLOSE / WINDOW LTR)
   ========================================================================== */
function openModal(eventName){
    document.getElementById("modalTitle").innerText = eventName;
    document.getElementById("hiddenEventField").value = eventName;
    
    const teamInput = document.querySelector('input[name="teamMembers"]');
    if (eventName === "PENCIL SKETCH" || eventName === "MEME CREATION") { 
        teamInput.style.display = "none"; 
        teamInput.value = ""; 
    } else { 
        teamInput.style.display = "block"; 
    }
    
    const wrapper = document.getElementById("modalWrapper");
    wrapper.style.backgroundImage = `linear-gradient(rgba(10,10,10,.7),rgba(0,0,0,.95)),url('${eventName}.jpg')`;
    wrapper.classList.remove("unroll-animation"); 
    void wrapper.offsetWidth; 
    wrapper.classList.add("unroll-animation");
    
    document.getElementById("regModal").style.display = "block";
}

function closeModal(){ 
    document.getElementById("regModal").style.display = "none"; 
}

window.onclick = function(e){ 
    if(e.target == document.getElementById("regModal")) closeModal(); 
}
document.addEventListener("keydown", function(e){ 
    if(e.key === "Escape"){ closeModal(); } 
});

/* ==========================================================================
   6. VISUAL SUCCESS EFFECT (CONFETTI SYSTEM)
   ========================================================================== */
function triggerPartyPoppers() {
    if (typeof confetti !== "function") return;
    var count = 200; 
    var defaults = { origin: { y: 0.7 } };
    function fire(particleRatio, opts) { 
        confetti(Object.assign({}, defaults, opts, { particleCount: Math.floor(count * particleRatio) })); 
    }
    fire(0.25, { spread: 26, startVelocity: 55 }); 
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 }); 
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}

/* ==========================================================================
   7. ASYNCHRONOUS FORM SUBMISSION HANDLER
   ========================================================================== */
const form = document.getElementById("regForm");
let submitting = false;

form.addEventListener("submit", function(e){
    e.preventDefault(); 
    if (submitting) return; 
    submitting = true;
    
    const submitBtn = form.querySelector("button[type='submit']");
    const originalBtnText = submitBtn.innerText;
    const successAudio = document.getElementById("successAudio");
    
    submitBtn.innerText = "⏳ Saving..."; 
    submitBtn.disabled = true; 
    submitBtn.style.cursor = "not-allowed"; 
    submitBtn.style.opacity = "0.7";
    
    const formData = new FormData(form); 
    
    fetch(GOOGLE_SCRIPT_URL, { method: "POST", body: formData, mode: "no-cors" })
    .then(() => {
        closeModal(); 
        triggerPartyPoppers(); 
        
        if(successAudio) {
            successAudio.currentTime = 0;
            successAudio.play().catch(err => console.log("Audio playback blocked/prevented by browser:", err));
        }
        
        setTimeout(() => { 
            alert("🎉 REGISTRATION IS SUCCESSFUL!"); 
            form.reset(); 
        }, 300);
    })
    .catch(error => { 
        console.error("Submission error path caught:", error); 
        alert("❌ Network Error. Please try registering again."); 
    })
    .finally(() => { 
        submitBtn.innerText = originalBtnText; 
        submitBtn.disabled = false; 
        submitBtn.style.cursor = "pointer"; 
        submitBtn.style.opacity = "1"; 
        submitting = false; 
    });
});

window.addEventListener("load", () => { 
    events.forEach(event => { 
        const img = new Image(); 
        img.src = `${event}.jpg`; 
    }); 
});