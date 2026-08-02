/* ============================================================
   ELEVATE WEALTH SERVICES — GSAP Scroll Animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Check if GSAP is available
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // ── Hero Animations ──
  const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (document.querySelector('.hero-badge')) {
    heroTimeline
      .from('.hero-badge', { y: 30, opacity: 0, duration: 0.8, delay: 0.5 })
      .from('.hero-title', { y: 40, opacity: 0, duration: 0.9 }, '-=0.4')
      .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('.hero-cta .btn', { y: 20, opacity: 0, duration: 0.6, stagger: 0.15 }, '-=0.4')
      .from('.hero-stat', { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
      .from('.hero-scroll', { y: -10, opacity: 0, duration: 0.5 }, '-=0.2');
  }

  // ── Section Headers ──
  gsap.utils.toArray('.section-subtitle').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      x: -30,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out'
    });
  });

  gsap.utils.toArray('section .heading-lg, section .heading-md').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  gsap.utils.toArray('.section-description').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 25,
      opacity: 0,
      duration: 0.7,
      delay: 0.15,
      ease: 'power2.out'
    });
  });

  // ── Cards Stagger ──
  gsap.utils.toArray('.service-grid, .grid-2, .grid-3, .grid-4').forEach(grid => {
    const cards = grid.children;
    if (cards.length) {
      gsap.from(cards, {
        scrollTrigger: {
          trigger: grid,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out'
      });
    }
  });

  // ── Stats Counter Animation ──
  gsap.utils.toArray('.stat-item, .stat-card').forEach(stat => {
    gsap.from(stat, {
      scrollTrigger: {
        trigger: stat,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    });
  });

  // ── Premium Cards Parallax ──
  gsap.utils.toArray('.premium-card, .glass-card').forEach(card => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out'
    });
  });

  // ── Timeline Items ──
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    const direction = i % 2 === 0 ? -50 : 50;
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      x: direction,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  // ── Process Steps ──
  gsap.utils.toArray('.process-step').forEach((step, i) => {
    gsap.from(step, {
      scrollTrigger: {
        trigger: step,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 30,
      opacity: 0,
      duration: 0.6,
      delay: i * 0.1,
      ease: 'power2.out'
    });
  });

  // ── Feature Cards ──
  gsap.utils.toArray('.feature-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      x: -30,
      opacity: 0,
      duration: 0.6,
      delay: i * 0.08,
      ease: 'power2.out'
    });
  });

  // ── CTA Section ──
  gsap.utils.toArray('.cta-section').forEach(section => {
    const elements = section.querySelectorAll('h2, p, .btn, .newsletter-form');
    gsap.from(elements, {
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none none'
      },
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power2.out'
    });
  });

  // ── Accordion Items ──
  gsap.utils.toArray('.accordion-item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      y: 20,
      opacity: 0,
      duration: 0.5,
      delay: i * 0.05,
      ease: 'power2.out'
    });
  });

  // ── Page Hero ──
  const pageHero = document.querySelector('.page-hero');
  if (pageHero) {
    const heroElements = pageHero.querySelectorAll('.breadcrumb, h1, p, .btn-group');
    gsap.from(heroElements, {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      delay: 0.3,
      ease: 'power3.out'
    });
  }

  // ── Parallax Background Blobs ──
  gsap.utils.toArray('.hero-blob').forEach(blob => {
    gsap.to(blob, {
      scrollTrigger: {
        trigger: blob.parentElement,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      },
      y: -80,
      ease: 'none'
    });
  });

  // ── Partners Logo Section ──
  const partnersSection = document.querySelector('.partners-section');
  if (partnersSection) {
    gsap.from(partnersSection.querySelectorAll('.section-subtitle, .heading-md'), {
      scrollTrigger: {
        trigger: partnersSection,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power2.out'
    });
  }

  // ── Buttons Entrance ──
  gsap.utils.toArray('.btn-group').forEach(group => {
    gsap.from(group.children, {
      scrollTrigger: {
        trigger: group,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out'
    });
  });

  // ── Calculator Animation ──
  const calculator = document.querySelector('.calculator-container');
  if (calculator) {
    gsap.from(calculator, {
      scrollTrigger: {
        trigger: calculator,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 50,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out'
    });
  }

  // ── Map Container ──
  const mapContainer = document.querySelector('.map-container');
  if (mapContainer) {
    gsap.from(mapContainer, {
      scrollTrigger: {
        trigger: mapContainer,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  // ── Refresh ScrollTrigger on dynamic content ──
  ScrollTrigger.refresh();
});
