(function () {
  'use strict';

  /* Update this with the clinic's real WhatsApp number (country code, no + or spaces) */
  const WHATSAPP_NUMBER = '355691234567';

  const translations = {
    sq: {
      'nav.about': 'Rreth nesh',
      'nav.services': 'Shërbimet',
      'nav.results': 'Rezultatet',
      'btn.whatsapp': 'WhatsApp',
      'btn.book': 'Rezervo Termin',
      'hero.tag1': 'IV Therapy për lëkurë të shkëlqyer',
      'hero.tag2': 'Trajnim në MB — Vitamin Therapy & NAD+',
      'hero.tag3': 'NAD+ — Energji qelizore & rigjenerim',
      'hero.title': 'Eba Longevity Clinic',
      'hero.subtitle': 'Shëndet, bukuri & jetëgjatësi — me standarde klinike britanike',
      'trust.uk': 'Trajnim në MB',
      'trust.iv': 'IV Treatments',
      'trust.nad': 'NAD+ Therapy',
      'trust.ozone': 'Ozonoterapia',
      'video.label': 'Zbulo klinikën tonë',
      'video.title': 'Njihuni me shërbimet tona',
      'video.desc': 'Shikoni videon për të mësuar më shumë rreth trajtimeve tona të avancuara për shëndet dhe jetëgjatësi.',
      'video.fallback': 'Shfletuesi juaj nuk mbështet video.',
      'services.label': 'Çfarë ofrojmë',
      'services.title': 'Shërbimet tona',
      'services.desc': 'Trajtime të personalizuara me teknologji moderne dhe ekspertizë klinike.',
      'service.nad.title': 'Terapi IV me NAD+',
      'service.nad.desc': 'Ngadalëson plakjen, nxit energjinë qelizore, detoksifikon dhe redukton lodhjen kronike.',
      'service.iv.title': 'IV Drip & Vitamin Therapy',
      'service.iv.desc': 'Vitamina & minerale direkt në qarkullim për energji, imunitet dhe lëkurë të shkëlqyer.',
      'service.ozone.title': 'Ozonoterapia',
      'service.ozone.desc': 'Terapia që "zgjon" energjinë e trupit — rigjenerim, detoksifikim dhe forcim imuniteti.',
      'service.allergy.title': 'Alergologji Klinike',
      'service.allergy.desc': 'Diagnostikim dhe trajtim profesional i alergjive me qasje të personalizuar.',
      'service.lymph.title': 'Limfodrenazh',
      'service.lymph.desc': 'Terapi limfatike për detoksifikim, reduktim të ënjtjes dhe tonifikim të trupit.',
      'service.iron.title': 'Hekur Venoz',
      'service.iron.desc': 'Suplementim i hekurit me infuzion intravenoz për anemi dhe lodhje kronike.',
      'service.physio.title': 'Fizioterapi',
      'service.physio.desc': 'Rehabilitim dhe trajtim i dhimbjeve muskuloskeletale me metoda moderne.',
      'results.label': 'Dëshmi vizuale',
      'results.title': 'Rezultatet tona',
      'results.desc': 'Rezultate reale nga pacientët tanë — para dhe pas trajtimit.',
      'results.badge': 'Para & Pas',
      'results.note': 'Rezultate të dukshme pas serive të trajtimit limfatik dhe IV therapy.',
      'results.stat1': 'Pacientë të kënaqur',
      'results.stat2': 'Trajtime specializuese',
      'results.stat3': 'Standarde britanike',
      'footer.tagline': 'Shëndet · Bukuri · Jetëgjatësi',
      'footer.location': 'Lokacioni',
      'footer.rights': 'Të gjitha të drejtat e rezervuara.'
    },
    en: {
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.results': 'Results',
      'btn.whatsapp': 'WhatsApp',
      'btn.book': 'Book Appointment',
      'hero.tag1': 'IV Therapy for radiant skin',
      'hero.tag2': 'UK-trained — Vitamin Therapy & NAD+',
      'hero.tag3': 'NAD+ — Cellular energy & regeneration',
      'hero.title': 'Eba Longevity Clinic',
      'hero.subtitle': 'Health, beauty & longevity — with British clinical standards',
      'trust.uk': 'UK Trained',
      'trust.iv': 'IV Treatments',
      'trust.nad': 'NAD+ Therapy',
      'trust.ozone': 'Ozone Therapy',
      'video.label': 'Discover our clinic',
      'video.title': 'Meet our services',
      'video.desc': 'Watch the video to learn more about our advanced treatments for health and longevity.',
      'video.fallback': 'Your browser does not support video.',
      'services.label': 'What we offer',
      'services.title': 'Our Services',
      'services.desc': 'Personalised treatments with modern technology and clinical expertise.',
      'service.nad.title': 'NAD+ IV Therapy',
      'service.nad.desc': 'Slows aging, boosts cellular energy, detoxifies and reduces chronic fatigue.',
      'service.iv.title': 'IV Drip & Vitamin Therapy',
      'service.iv.desc': 'Vitamins & minerals directly into circulation for energy, immunity and glowing skin.',
      'service.ozone.title': 'Ozone Therapy',
      'service.ozone.desc': 'The therapy that "awakens" your body\'s energy — regeneration, detox and immune support.',
      'service.allergy.title': 'Clinical Allergology',
      'service.allergy.desc': 'Professional allergy diagnosis and treatment with a personalised approach.',
      'service.lymph.title': 'Lymphatic Drainage',
      'service.lymph.desc': 'Lymphatic therapy for detoxification, swelling reduction and body toning.',
      'service.iron.title': 'Venous Iron',
      'service.iron.desc': 'Iron supplementation via intravenous infusion for anaemia and chronic fatigue.',
      'service.physio.title': 'Physiotherapy',
      'service.physio.desc': 'Rehabilitation and musculoskeletal pain treatment with modern methods.',
      'results.label': 'Visual proof',
      'results.title': 'Our Results',
      'results.desc': 'Real results from our patients — before and after treatment.',
      'results.badge': 'Before & After',
      'results.note': 'Visible results after lymphatic treatment and IV therapy sessions.',
      'results.stat1': 'Happy patients',
      'results.stat2': 'Specialised treatments',
      'results.stat3': 'British standards',
      'footer.tagline': 'Health · Beauty · Longevity',
      'footer.location': 'Location',
      'footer.rights': 'All rights reserved.'
    }
  };

  let currentLang = localStorage.getItem('eba-lang') || 'sq';

  const waLinks = document.querySelectorAll('a[href*="wa.me"]');
  waLinks.forEach(function (link) {
    link.href = 'https://wa.me/' + WHATSAPP_NUMBER;
  });

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('eba-lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    const toggle = document.getElementById('langToggle');
    if (toggle) {
      const spans = toggle.querySelectorAll('span');
      if (lang === 'sq') {
        spans[0].classList.add('lang-toggle__active');
        spans[2].classList.remove('lang-toggle__active');
      } else {
        spans[0].classList.remove('lang-toggle__active');
        spans[2].classList.add('lang-toggle__active');
      }
    }
  }

  document.getElementById('langToggle').addEventListener('click', function () {
    setLanguage(currentLang === 'sq' ? 'en' : 'sq');
  });

  setLanguage(currentLang);

  /* Hero slider */
  const slides = document.querySelectorAll('.hero__slide');
  const dotsContainer = document.getElementById('heroDots');
  let currentSlide = 0;
  let slideInterval;

  slides.forEach(function (_, i) {
    const dot = document.createElement('button');
    dot.className = 'hero__dot' + (i === 0 ? ' hero__dot--active' : '');
    dot.addEventListener('click', function () {
      goToSlide(i);
      resetInterval();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.hero__dot');

  function goToSlide(index) {
    slides[currentSlide].classList.remove('hero__slide--active');
    dots[currentSlide].classList.remove('hero__dot--active');
    currentSlide = index;
    slides[currentSlide].classList.add('hero__slide--active');
    dots[currentSlide].classList.add('hero__dot--active');
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }

  resetInterval();

  /* Mobile nav */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  navToggle.addEventListener('click', function () {
    const open = nav.classList.toggle('nav--open');
    navToggle.setAttribute('aria-expanded', open);
  });

  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav--open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* Header scroll */
  const header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('header--scrolled', window.scrollY > 20);
  }, { passive: true });

  /* Floating CTA visibility */
  const floatingCta = document.getElementById('floatingCta');
  const heroSection = document.getElementById('hero');

  const ctaObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      floatingCta.classList.toggle('floating-cta--hidden', entry.isIntersecting);
    });
  }, { threshold: 0.3 });

  ctaObserver.observe(heroSection);

  /* Fade-in on scroll */
  const fadeEls = document.querySelectorAll('.service-card, .results__showcase, .video-wrapper, .stat');
  fadeEls.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(function (el) {
    fadeObserver.observe(el);
  });
})();
