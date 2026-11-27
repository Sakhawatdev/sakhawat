(() => {
  "use strict";

  /*
    Sakhawat Portfolio
    -------------------
    Main fixes:
    - Social cards never depend on CSS opacity: 0.
    - ScrollTrigger animations use immediateRender:false.
    - GSAP starts after DOM + fonts are ready.
    - Layout is refreshed after fonts/images settle.
    - Mobile menu is stable and closes automatically.
    - Language switching works without reloading the page.
    - Reduced-motion users get a clean static page.
  */

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const state = {
    lang: localStorage.getItem("portfolio-language") === "bn" ? "bn" : "en",
    gsapReady: false,
    animationsStarted: false
  };

  const langData = {
    en: {
      titleSkills: "Technical Skills",
      titleExp: "Experience",
      titleProj: "Projects",
      titleProg: "Projects in Progress",
      titleEdu: "Education",
      titleCert: "Certifications",
      titleContact: "Get in Touch",
      heroTitle: `Hello, I'm <span>Sakhawat</span>`,
      heroSubtitle: `CSE Instructor <b>•</b> Software Developer <b>•</b> AI Enthusiast`,
      heroDesc:
        "A Computer Science professional with experience in software development, web application development, and technology education. Skilled in Python, Django, React.js, Node.js, and MySQL, with hands-on experience in developing modern, user-friendly web applications and management systems. Currently serving as the Acting Head of the Department of Computer Science and Technology at Confidence Polytechnic Institute, with responsibilities spanning academic leadership, administration, and technical activities. Alongside my professional responsibilities, I am working on Machine Learning and AI-driven solutions and smart features for e-commerce and public-service platforms. I am passionate about leveraging technical expertise, teaching experience, and problem-solving skills to develop effective and innovative technology-driven solutions.",
      cv: "Download CV",
      switchLabel: "Switch to Bangla"
    },
    bn: {
      titleSkills: "টেকনিক্যাল স্কিলসমূহ",
      titleExp: "অভিজ্ঞতা",
      titleProj: "প্রজেক্টসমূহ",
      titleProg: "চলমান প্রজেক্ট",
      titleEdu: "শিক্ষাগত যোগ্যতা",
      titleCert: "সার্টিফিকেশন",
      titleContact: "যোগাযোগ করুন",
      heroTitle: `হ্যালো, আমি <span>সাখাওয়াত</span>`,
      heroSubtitle: `ইন্সট্রাক্টর (কম্পিউটার সাইন্স) <b>•</b> সফটওয়্যার ডেভেলপার <b>•</b> AI ও ML অনুরাগী`,
      heroDesc:
        "কম্পিউটার সায়েন্স ও সফটওয়্যার ডেভেলপমেন্টে অভিজ্ঞ একজন পেশাজীবী, যার দক্ষতার মূল ক্ষেত্র হলো সফটওয়্যার ডেভেলপমেন্ট, ওয়েব অ্যাপ্লিকেশন এবং প্রযুক্তি শিক্ষা। Python, Django, React.js, Node.js ও MySQL-এর মাধ্যমে আধুনিক ও ব্যবহারবান্ধব ওয়েব অ্যাপ্লিকেশন এবং ম্যানেজমেন্ট সিস্টেম ডেভেলপমেন্টে বাস্তব অভিজ্ঞতা রয়েছে। বর্তমানে Confidence Polytechnic Institute-এর Computer Science and Technology বিভাগের ভারপ্রাপ্ত বিভাগীয় প্রধান হিসেবে একাডেমিক, প্রশাসনিক ও প্রযুক্তিগত দায়িত্ব পালন করছি। পাশাপাশি ই-কমার্স ও জনসেবা-ভিত্তিক প্ল্যাটফর্মে Machine Learning ও AI-নির্ভর সমাধান এবং স্মার্ট ফিচার নিয়ে কাজ করছি। প্রযুক্তিগত দক্ষতা, শিক্ষাদানের অভিজ্ঞতা এবং সমস্যা সমাধানের সক্ষমতাকে কাজে লাগিয়ে কার্যকর ও উদ্ভাবনী প্রযুক্তি-ভিত্তিক সমাধান তৈরি করতে আগ্রহী।",
      cv: "ডাউনলোড CV",
      switchLabel: "Switch to English"
    }
  };

  function updateYear() {
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  function updateLanguage(lang, animate = false) {
    state.lang = lang === "bn" ? "bn" : "en";
    localStorage.setItem("portfolio-language", state.lang);

    const data = langData[state.lang];
    document.documentElement.lang = state.lang;
    document.body.classList.toggle("lang-bn", state.lang === "bn");

    // Update all elements that have data-en + data-bn.
    $$('[data-en][data-bn]').forEach((element) => {
      if (["hero-title", "hero-subtitle", "hero-desc"].includes(element.id)) return;
      element.textContent = element.dataset[state.lang];
    });

    // Section headings.
    const headings = {
      "#title-skills": data.titleSkills,
      "#title-exp": data.titleExp,
      "#title-proj": data.titleProj,
      "#title-prog": data.titleProg,
      "#title-edu": data.titleEdu,
      "#title-cert": data.titleCert,
      "#title-contact": data.titleContact
    };

    Object.entries(headings).forEach(([selector, text]) => {
      const element = $(selector);
      if (element) element.textContent = text;
    });

    const heroTitle = $("#hero-title");
    const heroSubtitle = $("#hero-subtitle");
    const heroDesc = $("#hero-desc");
    const cvButton = $("#btn-cv");

    if (heroTitle) heroTitle.innerHTML = data.heroTitle;
    if (heroSubtitle) heroSubtitle.innerHTML = data.heroSubtitle;
    if (heroDesc) heroDesc.textContent = data.heroDesc;

    if (cvButton) {
      const cvText = $("span", cvButton);
      if (cvText) cvText.textContent = data.cv;
    }

    const toggle = $("#langToggle");
    const current = $("#langCurrent");

    if (current) current.textContent = state.lang === "en" ? "BN" : "EN";
    if (toggle) toggle.setAttribute("aria-label", data.switchLabel);

    if (animate && state.gsapReady) {
      gsap.fromTo(
        [heroTitle, heroSubtitle, heroDesc].filter(Boolean),
        { opacity: 0.35, y: 5 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.035,
          ease: "power2.out",
          overwrite: true
        }
      );
    }
  }

  function initLanguage() {
    updateLanguage(state.lang, false);

    const toggle = $("#langToggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      updateLanguage(state.lang === "en" ? "bn" : "en", true);
    });
  }

  function initMobileMenu() {
    const toggle = $("#menuToggle");
    const links = $("#navLinks");

    if (!toggle || !links) return;

    const setMenu = (open) => {
      links.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );

      const icon = $("i", toggle);
      if (icon) icon.className = open ? "fas fa-xmark" : "fas fa-bars";

      document.body.classList.toggle("menu-open", open);
    };

    toggle.addEventListener("click", () => {
      setMenu(!links.classList.contains("open"));
    });

    $$("a", links).forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("click", (event) => {
      if (
        links.classList.contains("open") &&
        !links.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) setMenu(false);
    });
  }

  function initNavbar() {
    const navbar = $("#navbar");
    if (!navbar) return;

    const update = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 18);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initActiveNavigation() {
    const links = $$(".nav-links a");
    const sections = $$("main section[id]");

    if (!links.length || !sections.length || !("IntersectionObserver" in window)) return;

    const linkMap = new Map(
      links.map((link) => [link.getAttribute("href").slice(1), link])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          links.forEach((link) => link.classList.remove("active"));
          const activeLink = linkMap.get(entry.target.id);
          if (activeLink) activeLink.classList.add("active");
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initGSAP() {
    // Graceful fallback: content stays fully visible even if CDN fails.
    if (!window.gsap || !window.ScrollTrigger) return;

    state.gsapReady = true;

    if (state.animationsStarted) return;
    state.animationsStarted = true;

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      ScrollTrigger.refresh();
      return;
    }

    // Hero entrance.
    const heroTimeline = gsap.timeline({
      defaults: { ease: "power3.out" }
    });

    heroTimeline
      .from("#navbar", {
        y: -30,
        opacity: 0,
        duration: 0.55
      })
      .from(".gsap-hero", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08
      }, "-=0.25")
      .from(".gsap-hero-img", {
        y: 15,
        scale: 0.88,
        opacity: 0,
        duration: 0.75
      }, "-=0.45")
      .from(".floating-card", {
        y: 10,
        opacity: 0,
        duration: 0.4,
        stagger: 0.08
      }, "-=0.3");

    // Gentle hero floating effects.
    gsap.to(".hero-image", {
      y: -8,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".floating-card-one", {
      y: -7,
      x: 4,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".floating-card-two", {
      y: 7,
      x: -4,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Section title reveal.
    $$(".gsap-section").forEach((section) => {
      const title = $(".section-title", section);

      if (title) {
        gsap.fromTo(
          title,
          { x: -28, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true
            }
          }
        );
      }
    });

    // Generic card reveal.
    $$(".gsap-section").forEach((section) => {
      const cards = $$(".gsap-card", section);
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true
          }
        }
      );
    });

    /*
      CONTACT SOCIAL FIX
      ------------------
      Do NOT use gsap.from() here.
      gsap.from() may immediately apply opacity:0 before ScrollTrigger
      calculates its trigger position. On a slow/fast CDN/font load this
      can leave later cards looking invisible until a reload.

      fromTo + immediateRender:false means:
      - cards are visible by default;
      - animation begins only when #contact enters the viewport;
      - a GSAP/CDN failure cannot hide the cards.
    */
    const socialCards = $$(".gsap-social");

    if (socialCards.length) {
      gsap.fromTo(
        socialCards,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: "#contact",
            start: "top 86%",
            once: true
          }
        }
      );
    }

    // Desktop hover lift. CSS still handles the visual fallback.
    if (window.matchMedia("(hover: hover)").matches) {
      $$(".social-card").forEach((card) => {
        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -6,
            duration: 0.25,
            ease: "power2.out",
            overwrite: true
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            duration: 0.3,
            ease: "power2.out",
            overwrite: true
          });
        });
      });
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  function refreshScrollTrigger() {
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  }

  async function initialize() {
    updateYear();
    initMobileMenu();
    initNavbar();
    initActiveNavigation();
    initLanguage();

    // Wait for Google Fonts + Font Awesome to finish loading.
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (_) {
        // Continue normally if font readiness is unavailable.
      }
    }

    initGSAP();

    // Allow the browser to finish layout before calculating ScrollTrigger positions.
    requestAnimationFrame(refreshScrollTrigger);

    window.addEventListener(
      "load",
      () => {
        setTimeout(refreshScrollTrigger, 150);
      },
      { once: true }
    );

    // Helps when font/image/layout dimensions change after initialization.
    if ("ResizeObserver" in window) {
      const main = $("main");

      if (main) {
        const resizeObserver = new ResizeObserver(() => {
          refreshScrollTrigger();
        });
        resizeObserver.observe(main);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();


document.getElementById("year").textContent = new Date().getFullYear();
