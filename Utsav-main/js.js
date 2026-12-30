//More info about this project and the newer optimized version: https://isladjan.com/work/4/
//Author: isladjan - https://isladjan.com/

gsap.registerPlugin(ScrollTrigger);

let speed = 100;
let height = document.querySelector("svg").getBBox().height;
//let svgCord = screenToSVG(document.querySelector("svg"), window.innerWidth / 2, window.innerHeight / 2);

gsap.set("#h2-1", { opacity: 0 });
gsap.set("#bg_grad", { attr: { cy: "-50" } });
gsap.set(["#dinoL", "#dinoR"], { y: 80 });
gsap.set("#dinoL", { x: -10 });

/*  SCENE 1 */
let scene1 = gsap.timeline();
ScrollTrigger.create({
    animation: scene1,
    trigger: ".scrollElement",
    start: "top top",
    end: "45% 100%",
    scrub: 3
});

// fade in parallax sky & hills from the gothic hallway on scroll
scene1.to(["#bg", "#scene1"], { opacity: 1, duration: 0.35 }, 0);

// hills animation
scene1.to("#h1-1", { y: 3 * speed, x: 1 * speed, scale: 0.9, ease: "power1.in" }, 0);
scene1.to("#h1-2", { y: 2.6 * speed, x: -0.6 * speed, ease: "power1.in" }, 0);
scene1.to("#h1-3", { y: 1.7 * speed, x: 1.2 * speed }, 0.03);
scene1.to("#h1-4", { y: 3 * speed, x: 1 * speed }, 0.03);
scene1.to("#h1-5", { y: 2 * speed, x: 1 * speed }, 0.03);
scene1.to("#h1-6", { y: 2.3 * speed, x: -2.5 * speed }, 0);
scene1.to("#h1-7", { y: 5 * speed, x: 1.6 * speed }, 0);
scene1.to("#h1-8", { y: 3.5 * speed, x: 0.2 * speed }, 0);
scene1.to("#h1-9", { y: 3.5 * speed, x: -0.2 * speed }, 0);

//animate text
scene1.to("#info", { y: 8 * speed }, 0);
scene1.to("#collegeNameText", { opacity: 0, y: -2 * speed }, 0);

/* Haunted Replacement: Phantom Raven Flock */
gsap.set("#phantomRavens", { transformOrigin: "50% 50%" });
gsap.fromTo(
    "#phantomRavens",
    { opacity: 0, x: -160, y: 120, scale: 0.85 },
    {
        opacity: 0.95,
        x: 680,
        y: -210,
        scale: 1.08,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".scrollElement",
            start: "12% top",
            end: "62% 100%",
            scrub: 3.2,
            onEnter: function () {
                if (document.body.classList.contains("safe-mode")) return;
                gsap.utils.toArray("#phantomRavens .raven").forEach((raven, i) => {
                    gsap.to(raven, {
                        scaleY: 0.45,
                        yoyo: true,
                        repeat: -1,
                        transformOrigin: "50% 50%",
                        duration: 0.28 + i * 0.04,
                        ease: "sine.inOut"
                    });
                });
            },
            onLeaveBack: function () {
                gsap.killTweensOf("#phantomRavens .raven");
            }
        }
    }
);

/* Haunted Replacement: Drifting Spectral Wisps & Spirit Orbs */
let wispsTl = gsap.timeline();
ScrollTrigger.create({
    animation: wispsTl,
    trigger: ".scrollElement",
    start: "top top",
    end: "75% 100%",
    scrub: 1.6
});

wispsTl.to("#wisp1", { x: 460, opacity: 0.6 }, 0);
wispsTl.to("#wisp2", { x: -480, opacity: 0.68 }, 0);
wispsTl.to("#wisp3", { x: 420, y: 18, opacity: 0.48 }, 0);
wispsTl.to(".spirit-orb", { y: -85, opacity: 0.9, stagger: 0.06 }, 0);

/* Haunted Replacement: Blood-Moon Eclipse Halo Pulse on Scroll */
gsap.fromTo(
    "#bloodMoonHalo",
    { opacity: 0.15, scale: 0.72, rotation: -18, transformOrigin: "375px 215px" },
    {
        opacity: 0.85,
        scale: 1.32,
        rotation: 26,
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: ".scrollElement",
            start: "top top",
            end: "55% 100%",
            scrub: 2
        }
    }
);

/* Sun motion Animation  */
let sun = gsap.timeline();
ScrollTrigger.create({
    animation: sun,
    trigger: ".scrollElement",
    start: "1% top",
    end: "45% bottom",
    scrub: 2
});

//sun motion
sun.fromTo("#bg_grad", { attr: { cy: "-50" } }, { attr: { cy: "330" } }, 0);
//bg change - haunted blood moon transition
sun.to("#bg_grad stop:nth-child(2)", { attr: { offset: "0.15" } }, 0);
sun.to("#bg_grad stop:nth-child(3)", { attr: { offset: "0.18" } }, 0);
sun.to("#bg_grad stop:nth-child(4)", { attr: { offset: "0.25" } }, 0);
sun.to("#bg_grad stop:nth-child(5)", { attr: { offset: "0.46" } }, 0);
sun.to("#bg_grad stop:nth-child(6)", { attr: { "stop-color": "#3d0814" } }, 0);

/*   SCENE 2  */
let scene2 = gsap.timeline();
ScrollTrigger.create({
    animation: scene2,
    trigger: ".scrollElement",
    start: "15% top",
    end: "40% 100%",
    scrub: 3
});

scene2.fromTo("#h2-1", { y: 500, opacity: 0 }, { y: 0, opacity: 1 }, 0);
scene2.fromTo("#h2-2", { y: 500 }, { y: 0 }, 0.1);
scene2.fromTo("#h2-3", { y: 700 }, { y: 0 }, 0.1);
scene2.fromTo("#h2-4", { y: 700 }, { y: 0 }, 0.2);
scene2.fromTo("#h2-5", { y: 800 }, { y: 0 }, 0.3);
scene2.fromTo("#h2-6", { y: 900 }, { y: 0 }, 0.3);

/* Bats */
gsap.set("#bats", { transformOrigin: "50% 50%" });
gsap.fromTo(
    "#bats",
    { opacity: 1, y: 400, scale: 0 },
    {
        y: 20,
        scale: 0.8,
        //transformOrigin: "50% 50%",
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".scrollElement",
            start: "40% top",
            end: "70% 100%",
            scrub: 3,
            onEnter: function () {
                gsap.utils.toArray("#bats path").forEach((item, i) => {
                    gsap.to(item, {
                        scaleX: 0.5,
                        yoyo: true,
                        repeat: 9,
                        transformOrigin: "50% 50%",
                        duration: 0.15,
                        delay: 0.7 + i / 10
                    });
                });
                gsap.set("#bats", { opacity: 1 });
            },
            onLeave: function () {
                //gsap.to("#bats", { opacity: 0, delay: 2 });
            }
        }
    }
);

/* Sun increase */
let sun2 = gsap.timeline();
ScrollTrigger.create({
    animation: sun2,
    trigger: ".scrollElement",
    start: "35% top",
    end: "85% bottom",
    scrub: 2
});

sun2.to("#sun", { attr: { offset: "1.4" } }, 0);
sun2.to("#bg_grad stop:nth-child(2)", { attr: { offset: "0.7" } }, 0);
sun2.to("#sun", { attr: { "stop-color": "#b3001b" } }, 0);
sun2.to("#lg4 stop:nth-child(1)", { attr: { "stop-color": "#26050d" } }, 0);
sun2.to("#lg4 stop:nth-child(2)", { attr: { "stop-color": "#090205" } }, 0);
sun2.to("#bg_grad stop:nth-child(6)", { attr: { "stop-color": "#140208" } }, 0);

/* Transition (from Scene2 to Scene3) */
gsap.set("#scene3", { y: height - 40, visibility: "visible" });
let sceneTransition = gsap.timeline();
ScrollTrigger.create({
    animation: sceneTransition,
    trigger: ".scrollElement",
    start: "60% top",
    end: "bottom 100%",
    scrub: 3
});

sceneTransition.to("#h2-1", { y: -height - 100, scale: 1.5, transformOrigin: "50% 50%" }, 0);
sceneTransition.to("#bg_grad", { attr: { cy: "-80" } }, 0.0);
sceneTransition.to("#bg2", { y: 0 }, 0);

/* Scene 3 */
let scene3 = gsap.timeline();
ScrollTrigger.create({
    animation: scene3,
    trigger: ".scrollElement",
    start: "70% 50%",
    end: "bottom 100%",
    scrub: 3
});

//Hills motion
scene3.fromTo("#h3-1", { y: 300 }, { y: -550 }, 0);
scene3.fromTo("#h3-2", { y: 800 }, { y: -550 }, 0.03);
scene3.fromTo("#h3-3", { y: 600 }, { y: -550 }, 0.06);
scene3.fromTo("#h3-4", { y: 800 }, { y: -550 }, 0.09);
scene3.fromTo("#h3-5", { y: 1000 }, { y: -550 }, 0.12);

//stars
scene3.fromTo("#stars", { opacity: 0 }, { opacity: 0.5, y: -500 }, 0);

// Scroll Back text
scene3.fromTo("#arrow2", { opacity: 0 }, { opacity: 0.7, y: -710 }, 0.25);
scene3.fromTo("#text2", { opacity: 0 }, { opacity: 0.7, y: -710 }, 0.3);

//gradient value change
scene3.to("#bg2-grad", { attr: { cy: 600 } }, 0);
scene3.to("#bg2-grad", { attr: { r: 500 } }, 0);

/*   falling star   */
gsap.set("#fstar", { y: -400 });
let fstarTL = gsap.timeline();
ScrollTrigger.create({
    animation: fstarTL,
    trigger: ".scrollElement",
    start: "65% top",
    end: "bottom bottom",
    scrub: 2,
    onEnter: function () {
        gsap.set("#fstar", { opacity: 1 });
    },
    onLeave: function () {
        gsap.set("#fstar", { opacity: 0 });
    }
});
fstarTL.to("#fstar", { x: -700, y: -250, ease: "power2.out" }, 0);

gsap.fromTo("#stars path:nth-of-type(1)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 0.8 });
gsap.fromTo("#stars path:nth-of-type(3)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1.8 });
gsap.fromTo("#stars path:nth-of-type(5)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1 });
gsap.fromTo("#stars path:nth-of-type(8)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1.2 });
gsap.fromTo("#stars path:nth-of-type(11)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 0.5 });
gsap.fromTo("#stars path:nth-of-type(15)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 2 });
gsap.fromTo("#stars path:nth-of-type(17)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1.1 });
gsap.fromTo("#stars path:nth-of-type(18)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1.4 });
gsap.fromTo("#stars path:nth-of-type(25)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1.1 });
gsap.fromTo("#stars path:nth-of-type(28)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 0.9 });
gsap.fromTo("#stars path:nth-of-type(30)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1.3 });
gsap.fromTo("#stars path:nth-of-type(35)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 2 });
gsap.fromTo("#stars path:nth-of-type(40)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 0.8 });
gsap.fromTo("#stars path:nth-of-type(45)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1.8 });
gsap.fromTo("#stars path:nth-of-type(48)", { opacity: 0.3 }, { opacity: 1, duration: 0.3, repeat: -1, repeatDelay: 1 });

//reset scrollbar position after refresh
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
};

// function screenToSVG(svg, x, y) {
//     var pt = svg.createSVGPoint();
//     pt.x = x;
//     pt.y = y;
//     var cursorPt = pt.matrixTransform(svg.getScreenCTM().inverse());
//     return { x: Math.floor(cursorPt.x), y: Math.floor(cursorPt.y) }
// }



// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    const isActive = hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', String(isActive));
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }
});

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    const skipBtn = document.getElementById("skipIntro");
    let introFinished = false;

    const finishIntro = () => {
        if (introFinished || !preloader) return;
        introFinished = true;
        gsap.to(preloader, {
            opacity: 0,
            duration: 0.9,
            ease: "power2.inOut",
            onComplete: () => {
                preloader.style.display = "none";
            }
        });
        gsap.fromTo(".hero-focal > *, .hero-cta-group", { y: 24, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out"
        });
    };

    if (skipBtn) {
        skipBtn.addEventListener("click", finishIntro);
    }

    const introTL = gsap.timeline({ onComplete: finishIntro });
    introTL
        .from(".intro-whisper", { opacity: 0, y: 12, duration: 0.7, ease: "power2.out" })
        .to(".intro-whisper", { opacity: 0.85, duration: 0.5 })
        .from(".loader-logo", { scale: 0.75, opacity: 0, duration: 0.9, ease: "power4.out" }, "-=0.3")
        .from(".intro-welcome", { opacity: 0, scale: 0.92, y: 16, duration: 0.8, ease: "back.out(1.4)" }, "-=0.2")
        .to(".intro-flash", { opacity: 0.35, duration: 0.08, yoyo: true, repeat: 3 }, "-=0.4")
        .to({}, { duration: 1.1 });

    // Countdown timer to UTSAV 2027 (1 January 2027) with haunted tick-glitch & blood bar
    const targetDate = new Date("2027-01-01T09:00:00+05:30").getTime();
    const setDigit = (el, val) => {
        if (!el) return;
        const formatted = String(val).padStart(2, "0");
        if (el.textContent !== formatted) {
            el.textContent = formatted;
            if (!document.body.classList.contains("safe-mode")) {
                el.classList.remove("digit-tick");
                void el.offsetWidth;
                el.classList.add("digit-tick");
                if (el.id === "cd-secs") {
                    const secUnit = el.closest(".unit-secs");
                    if (secUnit) {
                        secUnit.classList.remove("creak-jitter");
                        void secUnit.offsetWidth;
                        secUnit.classList.add("creak-jitter");
                    }
                }
            }
        }
    };
    const updateCountdown = () => {
        const dEl = document.getElementById("cd-days");
        const hEl = document.getElementById("cd-hours");
        const mEl = document.getElementById("cd-mins");
        const sEl = document.getElementById("cd-secs");
        const barEl = document.getElementById("cdBloodFill");
        if (!dEl) return;
        const diff = Math.max(0, targetDate - Date.now());
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);
        setDigit(dEl, days);
        setDigit(hEl, hours);
        setDigit(mEl, mins);
        setDigit(sEl, secs);
        if (barEl) {
            barEl.style.width = `${((60 - secs) / 60) * 100}%`;
        }
    };
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Fade hero section smoothly as user scrolls into parallax scenes
    gsap.to(".hero-section", {
        opacity: 0,
        y: -24,
        ease: "none",
        scrollTrigger: {
            trigger: ".scrollElement",
            start: "5% top",
            end: "28% top",
            scrub: true
        }
    });

    // Safe Mode ("Lights On") Toggle
    const safeModeBtn = document.getElementById("safeModeBtn");
    const applySafeMode = (enabled) => {
        document.body.classList.toggle("safe-mode", enabled);
        if (safeModeBtn) {
            safeModeBtn.setAttribute("aria-pressed", String(enabled));
            const icon = safeModeBtn.querySelector(".safe-icon");
            const label = safeModeBtn.querySelector(".safe-label");
            if (icon) icon.textContent = enabled ? "🕯️" : "💡";
            if (label) label.textContent = enabled ? "Haunted Mode" : "Lights On";
        }
    };

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const savedMode = localStorage.getItem("utsavSafeMode");
    const initialSafeMode = savedMode === null ? true : savedMode === "true";
    applySafeMode(prefersReduced || initialSafeMode);

    if (safeModeBtn) {
        safeModeBtn.addEventListener("click", () => {
            const next = !document.body.classList.contains("safe-mode");
            localStorage.setItem("utsavSafeMode", String(next));
            applySafeMode(next);
        });
    }

    // 60fps Torchlight Cursor + Interactive Layered Forest Mouse Parallax
    const rootStyle = document.documentElement.style;
    let targetMx = window.innerWidth * 0.5;
    let targetMy = window.innerHeight * 0.45;
    let curMx = targetMx;
    let curMy = targetMy;
    let normX = 0;
    let normY = 0;

    const hallwayQuickX = gsap.quickTo(".hallway-bg", "x", { duration: 0.7, ease: "power2.out" });
    const hallwayQuickY = gsap.quickTo(".hallway-bg", "y", { duration: 0.7, ease: "power2.out" });
    const hills1QuickX = gsap.quickTo("#hills1", "x", { duration: 0.8, ease: "power2.out" });
    const hills2QuickX = gsap.quickTo("#hills2", "x", { duration: 0.9, ease: "power2.out" });
    const wispsQuickX = gsap.quickTo("#spectralWisps", "x", { duration: 1.0, ease: "power2.out" });
    const ravensQuickX = gsap.quickTo("#phantomRavens", "x", { duration: 0.7, ease: "power2.out" });
    const batsQuickX = gsap.quickTo("#bats", "x", { duration: 0.6, ease: "power2.out" });

    window.addEventListener("pointermove", (e) => {
        targetMx = e.clientX;
        targetMy = e.clientY;
        normX = (e.clientX / window.innerWidth) - 0.5;
        normY = (e.clientY / window.innerHeight) - 0.5;
    }, { passive: true });

    // 60fps Crimson Embers & Ash Canvas
    const canvas = document.getElementById("emberCanvas");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const isMobile = window.innerWidth < 768;
    const emberCount = isMobile ? 20 : 45;
    const embers = [];

    const resizeCanvas = () => {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    if (canvas) {
        for (let i = 0; i < emberCount; i++) {
            embers.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                r: Math.random() * 2.2 + 0.8,
                vy: -(Math.random() * 0.85 + 0.3),
                vx: (Math.random() - 0.5) * 0.4,
                alpha: Math.random() * 0.6 + 0.25,
                crimson: Math.random() > 0.25
            });
        }
    }

    const renderLoop = () => {
        if (!document.hidden && !document.body.classList.contains("safe-mode")) {
            curMx += (targetMx - curMx) * 0.18;
            curMy += (targetMy - curMy) * 0.18;
            rootStyle.setProperty("--mx", `${curMx.toFixed(1)}px`);
            rootStyle.setProperty("--my", `${curMy.toFixed(1)}px`);

            if (!isMobile) {
                hallwayQuickX(normX * -14);
                hallwayQuickY(normY * -10);
                hills1QuickX(normX * -18);
                hills2QuickX(normX * -10);
                wispsQuickX(normX * 16);
                ravensQuickX(normX * -18);
                batsQuickX(normX * -24);
            }

            if (ctx && canvas) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                for (let i = 0; i < embers.length; i++) {
                    const p = embers[i];
                    p.y += p.vy;
                    p.x += p.vx + Math.sin(p.y * 0.02) * 0.25;
                    if (p.y < -10) {
                        p.y = canvas.height + 10;
                        p.x = Math.random() * canvas.width;
                    }
                    if (p.x < -10) p.x = canvas.width + 10;
                    if (p.x > canvas.width + 10) p.x = -10;

                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fillStyle = p.crimson
                        ? `rgba(255, 42, 75, ${p.alpha})`
                        : `rgba(215, 195, 200, ${p.alpha * 0.65})`;
                    ctx.fill();
                }
            }
        }
        requestAnimationFrame(renderLoop);
    };
    requestAnimationFrame(renderLoop);

    // 1. 'Entering the Haunted Woods' Scroll Transition (Hero -> Section 2)
    const smokeSweep = document.getElementById("smokeSweep");
    if (!document.body.classList.contains("safe-mode")) {
        gsap.to(".hero-bg-stage", {
            scale: 1.18,
            ease: "none",
            scrollTrigger: {
                trigger: ".scrollElement",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
        gsap.to("svg.parallax", {
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
                trigger: ".scrollElement",
                start: "25% top",
                end: "bottom top",
                scrub: true
            }
        });
        if (smokeSweep) {
            const smokeTL = gsap.timeline({
                scrollTrigger: {
                    trigger: ".scrollElement",
                    start: "55% top",
                    end: "bottom 20%",
                    scrub: true
                }
            });
            smokeTL
                .to(smokeSweep, { opacity: 0.92, y: "-18%", ease: "power1.inOut" })
                .to(smokeSweep, { opacity: 0, y: "-55%", ease: "power1.inOut" });
        }
    }

    // 2. Eerie Watcher Eyes (fade in, blink, subtly track scroll position)
    const watcherPairs = gsap.utils.toArray(".watcher-pair");
    watcherPairs.forEach((pair) => {
        gsap.fromTo(pair,
            { opacity: 0, y: 24 },
            {
                opacity: 0.85,
                y: -28,
                ease: "none",
                scrollTrigger: {
                    trigger: pair,
                    start: "top 90%",
                    end: "bottom 12%",
                    scrub: true,
                    onUpdate: (self) => {
                        const shiftY = (self.progress - 0.5) * 4;
                        pair.querySelectorAll(".pupil").forEach((pupil) => {
                            pupil.style.transform = `translate(-50%, calc(-50% + ${shiftY.toFixed(1)}px))`;
                        });
                    }
                }
            }
        );
    });

    // 3. Crisp 3D Tombstone / Shadow-Curtain Rise Reveal (replaces blur-to-focus fade)
    gsap.utils.toArray(".reveal-card").forEach((el) => {
        const isSafe = document.body.classList.contains("safe-mode");
        if (isSafe) {
            gsap.set(el, { opacity: 1, clipPath: "none", rotateX: 0, y: 0 });
            return;
        }
        gsap.fromTo(el,
            {
                y: 52,
                opacity: 0,
                rotateX: -14,
                transformPerspective: 900,
                transformOrigin: "50% 100%",
                clipPath: "inset(0% 0% 100% 0%)"
            },
            {
                y: 0,
                opacity: 1,
                rotateX: 0,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.8,
                ease: "power4.out",
                clearProps: "clipPath,transform",
                scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                    onEnter: () => {
                        const heading = el.matches("h2,h3,.section-header")
                            ? el.querySelector(".section-heading, h3") || el
                            : el.querySelector("h3");
                        if (heading && !document.body.classList.contains("safe-mode")) {
                            heading.classList.add("chroma-flash");
                            setTimeout(() => heading.classList.remove("chroma-flash"), 550);
                        }
                    }
                }
            }
        );
    });

    // 4. Shadowy Silhouettes, Dead Branches & Floating Runes Parallax
    gsap.utils.toArray(".depth-parallax-layer [data-speed]").forEach((el) => {
        const speedVal = Number(el.dataset.speed) || -100;
        gsap.to(el, {
            y: speedVal,
            ease: "none",
            scrollTrigger: {
                trigger: ".main-content",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // 5. Subtle Screen Flicker & Lightning Flash at Key Scroll Milestones
    const lightningFlash = document.getElementById("lightningFlash");
    const triggerLightning = () => {
        if (!lightningFlash || document.body.classList.contains("safe-mode")) return;
        gsap.timeline()
            .to(lightningFlash, { opacity: 0.22, duration: 0.07, ease: "power1.in" })
            .to(lightningFlash, { opacity: 0.02, duration: 0.09 })
            .to(lightningFlash, { opacity: 0.16, duration: 0.06 })
            .to(lightningFlash, { opacity: 0, duration: 0.32, ease: "power2.out" });
    };

    ["#competitions", "#schedule"].forEach((sel) => {
        const target = document.querySelector(sel);
        if (target) {
            ScrollTrigger.create({
                trigger: target,
                start: "top 70%",
                once: true,
                onEnter: triggerLightning
            });
        }
    });

    // 6. Haunted Timeline Bleeding Crimson Vein
    const veinFill = document.getElementById("veinFill");
    if (veinFill) {
        gsap.to(veinFill, {
            height: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: ".haunted-timeline",
                start: "top 75%",
                end: "bottom 75%",
                scrub: true
            }
        });

        gsap.utils.toArray(".timeline-item").forEach((item) => {
            ScrollTrigger.create({
                trigger: item,
                start: "top 72%",
                onEnter: () => item.classList.add("is-lit"),
                onLeaveBack: () => item.classList.remove("is-lit")
            });
        });
    }

    // NAVBAR UPWARD SCROLL ANIMATION
    let lastScrollY = window.scrollY;
    const navbar = document.querySelector(".site-header") || document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        const currentScrollY = window.scrollY;

        // Don't hide navbar if mobile menu is active
        if (navLinks.classList.contains('active')) return;

        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // scrolling DOWN → hide navbar upward
            gsap.to(navbar, {
                y: -120,
                duration: 0.4,
                ease: "power2.out"
            });
        } else {
            // scrolling UP → show navbar
            gsap.to(navbar, {
                y: 0,
                duration: 0.4,
                ease: "power2.out"
            });
        }

        lastScrollY = currentScrollY;
    });


});
