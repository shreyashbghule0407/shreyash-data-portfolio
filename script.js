/* ============================================================
   MODERN PORTFOLIO — script.js
   Features: Custom cursor, Typewriter, Scroll animations,
   Navbar, Counter, Progress bars, Mobile menu, Form, Back-to-top
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. CUSTOM CURSOR
  // ============================================================
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  if (cursor && follower) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    };
    animateFollower();
  }

  // ============================================================
  // 2. NAVBAR SCROLL
  // ============================================================
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // ============================================================
  // 3. MOBILE MENU
  // ============================================================
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobLinks = document.querySelectorAll('.mob-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ============================================================
  // 4. TYPEWRITER EFFECT
  // ============================================================
  const typedEl = document.getElementById('typed');
  if (typedEl) {
    const words = [
  'Aspiring Data Analyst',
  'SQL Developer',
  'Power BI Developer',
  'Data Visualization Enthusiast',
  'Business Intelligence Learner'
];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let pauseEnd = false;

    const type = () => {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        typedEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typedEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? 60 : 100;

      if (!isDeleting && charIndex === currentWord.length) {
        if (!pauseEnd) { pauseEnd = true; delay = 1800; }
        else { isDeleting = true; pauseEnd = false; }
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 400;
      }

      setTimeout(type, delay);
    };

    setTimeout(type, 1000);
  }

  // ============================================================
  // 5. SCROLL REVEAL ANIMATION
  // ============================================================
  const reveals = document.querySelectorAll('.reveal, .reveal-line');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  // ============================================================
  // 6. ANIMATED COUNTERS
  // ============================================================
  const counters = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const target = parseInt(entry.target.dataset.target);
        let current = 0;
        const step = target / 40;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          entry.target.textContent = Math.floor(current);
        }, 35);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ============================================================
  // 7. PROGRESS BARS
  // ============================================================
  const progressBars = document.querySelectorAll('.progress-fill');

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const width = entry.target.dataset.width;
        // Delay slightly for visual effect
        setTimeout(() => {
          entry.target.style.width = width + '%';
        }, 200);
      }
    });
  }, { threshold: 0.3 });

  progressBars.forEach(bar => progressObserver.observe(bar));

  // ============================================================
  // 8. ACTIVE NAV LINK ON SCROLL
  // ============================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--accent)';
          }
        });
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => sectionObserver.observe(s));

  // ============================================================
  // 9. SMOOTH SCROLL FOR ALL ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // 10. BACK TO TOP BUTTON
  // ============================================================
  const backTop = document.getElementById('back-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  }, { passive: true });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ============================================================
  // 11. CONTACT FORM
  // ============================================================
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;

      // Loading state
      btn.innerHTML = '<i class="ri-loader-4-line" style="animation: spin 1s linear infinite; display:inline-block"></i> Sending...';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      // Simulate API call (replace with your actual API like EmailJS or Formspree)
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        btn.style.opacity = '';
        successMsg.classList.add('show');
        form.reset();

        setTimeout(() => {
          successMsg.classList.remove('show');
        }, 5000);
      }, 1500);

      /*
        ---- TO MAKE FORM ACTUALLY SEND EMAILS ----
        Option 1: EmailJS (free, no backend needed)
          1. Sign up at emailjs.com
          2. npm install @emailjs/browser OR add CDN
          3. Replace setTimeout above with:
             emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_PUBLIC_KEY')
               .then(() => { show success })
               .catch(err => console.error(err));

        Option 2: Formspree (easiest)
          1. Sign up at formspree.io
          2. Change form action: <form action="https://formspree.io/f/YOUR_ID" method="POST">
          3. Remove e.preventDefault()
      */
    });
  }

  // ============================================================
  // 12. TILT EFFECT ON PROJECT CARDS (subtle 3D)
  // ============================================================
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });

  // ============================================================
  // 13. PILL HOVER STAGGER (Skills section)
  // ============================================================
  document.querySelectorAll('.skill-pills').forEach(container => {
    const pills = container.querySelectorAll('.pill');
    pills.forEach((pill, i) => {
      pill.style.transitionDelay = (i * 0.04) + 's';
    });
  });

  // ============================================================
  // 14. PAGE LOAD — Trigger hero reveals
  // ============================================================
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal, .hero .reveal-line').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);

  // ============================================================
  // 15. ADD SPINNER KEYFRAME DYNAMICALLY (for form loader)
  // ============================================================
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

});