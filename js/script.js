/* =========================================================
   RAJ PRAJAPATI — PORTFOLIO SCRIPT
   Vanilla JS only. Sections:
   1. Theme toggle (dark/light + localStorage)
   2. Navbar scroll state + mobile menu
   3. Scroll progress bar
   4. Typing effect (hero role)
   5. Particle canvas background
   6. Scroll-reveal via IntersectionObserver
   7. Animated counters
   8. Skills data + render + animated bars
   9. Experience timeline data + render
   10. Projects data + render + search/filter
   11. Achievements data + render
   12. Resume modal
   13. Contact form validation + toast
   14. Scroll-to-top button
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. THEME TOGGLE ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    localStorage.setItem('rp-theme', theme);
  }

  const savedTheme = localStorage.getItem('rp-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ---------- 2. NAVBAR + MOBILE MENU ---------- */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  function onScrollNav() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }
  document.addEventListener('scroll', onScrollNav);
  onScrollNav();

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 3. SCROLL PROGRESS BAR ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  }
  document.addEventListener('scroll', updateProgress);
  updateProgress();

  /* ---------- 4. TYPING EFFECT ---------- */
  const roles = ['Full Stack Developer', 'MERN Stack Developer', 'Problem Solver', 'Tech Enthusiast'];
  const typedTextEl = document.getElementById('typedText');
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typedTextEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      charIndex--;
      typedTextEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }
  typeLoop();

  /* ---------- 5. PARTICLE CANVAS BACKGROUND ---------- */
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let canvasWidth, canvasHeight;

  function resizeCanvas() {
    const hero = document.querySelector('.hero');
    canvasWidth = canvas.width = hero.offsetWidth;
    canvasHeight = canvas.height = hero.offsetHeight;
  }

  function createParticles() {
    const count = Math.min(70, Math.floor((canvasWidth * canvasHeight) / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.6
    }));
  }

  function getDotColor() {
    return root.getAttribute('data-theme') === 'dark'
      ? 'rgba(139, 124, 246, 0.55)'
      : 'rgba(108, 92, 231, 0.35)';
  }
  function getLineColor() {
    return root.getAttribute('data-theme') === 'dark'
      ? 'rgba(0, 217, 163, 0.15)'
      : 'rgba(0, 217, 163, 0.18)';
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    const dotColor = getDotColor();
    const lineColor = getLineColor();

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvasWidth) p.vx *= -1;
      if (p.y < 0 || p.y > canvasHeight) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  createParticles();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animateParticles();
  }
  window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });

  /* ---------- 6. SCROLL REVEAL ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  function observeReveals() {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => revealObserver.observe(el));
  }
  observeReveals();

  /* ---------- 7. ANIMATED COUNTERS ---------- */
  const counterEls = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- 8. SKILLS DATA + RENDER ---------- */
  const skillsData = [
    {
      category: 'Frontend',
      icon: 'fa-solid fa-display',
      items: [
        { name: 'React', icon: 'fa-brands fa-react', level: 80 },
        { name: 'HTML', icon: 'fa-brands fa-html5', level: 92 },
        { name: 'CSS', icon: 'fa-brands fa-css3-alt', level: 88 },
        { name: 'JavaScript', icon: 'fa-brands fa-js', level: 85 },
        { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', level: 82 }
      ]
    },
    {
      category: 'Backend',
      icon: 'fa-solid fa-server',
      items: [
        { name: 'Node.js', icon: 'fa-brands fa-node-js', level: 85 },
        { name: 'Express.js', icon: 'fa-solid fa-route', level: 83 }
      ]
    },
    {
      category: 'Database',
      icon: 'fa-solid fa-database',
      items: [
        { name: 'MongoDB', icon: 'fa-solid fa-leaf', level: 80 },
        { name: 'MySQL', icon: 'fa-solid fa-table', level: 75 }
      ]
    },
    {
      category: 'Languages',
      icon: 'fa-solid fa-code',
      items: [
        { name: 'Java', icon: 'fa-brands fa-java', level: 85 },
        { name: 'Python', icon: 'fa-brands fa-python', level: 88 },
        { name: 'C', icon: 'fa-solid fa-c', level: 78 }
      ]
    },
    {
      category: 'Tools',
      icon: 'fa-solid fa-screwdriver-wrench',
      items: [
        { name: 'Git', icon: 'fa-brands fa-git-alt', level: 88 },
        { name: 'GitHub', icon: 'fa-brands fa-github', level: 88 },
        { name: 'Docker', icon: 'fa-brands fa-docker', level: 72 },
        { name: 'Postman', icon: 'fa-solid fa-paper-plane', level: 85 }
      ]
    }
  ];

  const skillsGrid = document.getElementById('skillsGrid');
  skillsData.forEach((cat, idx) => {
    const card = document.createElement('div');
    card.className = 'skill-category reveal';
    card.style.transitionDelay = (idx * 0.06) + 's';
    card.innerHTML = `
      <h3><i class="${cat.icon}"></i> ${cat.category}</h3>
      ${cat.items.map(item => `
        <div class="skill-item">
          <div class="skill-item-head">
            <span><i class="${item.icon}"></i>${item.name}</span>
            <span>${item.level}%</span>
          </div>
          <div class="skill-bar-track">
            <div class="skill-bar-fill" data-level="${item.level}"></div>
          </div>
        </div>
      `).join('')}
    `;
    skillsGrid.appendChild(card);
  });
  observeReveals();

  // Animate skill bars when visible
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillBarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.level + '%';
        skillBarObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillBars.forEach(bar => skillBarObserver.observe(bar));

  /* ---------- 9. EXPERIENCE TIMELINE ---------- */
  const experienceData = [
    {
      date: 'June 2026 — August 2026',
      role: 'Scientific Research Intern',
      org: 'Technology Business Incubator (TBI), Graphic Era Hill University, Haldwani',
      points: [
        'Selected for the Summer Internship Program 2026 (Scientific Research Domain) among shortlisted candidates from across the university.',
        'Working on real-world research challenges in AI and Data Science under experienced mentors, strengthening research methodology and problem-solving skills.'
      ]
    }
  ];

  const timeline = document.getElementById('timeline');
  experienceData.forEach((exp, idx) => {
    const item = document.createElement('div');
    item.className = 'timeline-item reveal';
    item.style.transitionDelay = (idx * 0.1) + 's';
    item.innerHTML = `
      <div class="timeline-date">${exp.date}</div>
      <div class="timeline-card glass">
        <div class="timeline-role">${exp.role}</div>
        <div class="timeline-org">${exp.org}</div>
        <ul>${exp.points.map(p => `<li>${p}</li>`).join('')}</ul>
      </div>
    `;
    timeline.appendChild(item);
  });
  observeReveals();

  /* ---------- 10. PROJECTS DATA + RENDER + SEARCH/FILTER ---------- */
  const projectsData = [
    {
      title: 'Multi-Agent Consumer Complaint Resolution System',
      description: 'A 4-agent LLM pipeline automating complaint triage and response drafting, with RAG-based retrieval that improved response relevance by 85% and automated compliance checks with 90%+ accuracy.',
      tags: ['Python', 'FastAPI', 'Gemini API', 'ChromaDB'],
      github: 'https://github.com',
      live: null,
      initials: 'MA'
    },
    {
      title: 'KeySentry – API Key Leak Scanner',
      description: 'A SaaS security platform detecting 10+ leaked secret types (AWS, GitHub, OpenAI, Stripe) with a Redis/BullMQ async pipeline handling 1,000+ events per minute and real-time multi-channel alerting.',
      tags: ['Node.js', 'Express.js', 'React', 'Redis', 'MongoDB'],
      github: 'https://github.com',
      live: 'https://example.com',
      initials: 'KS'
    },
    {
      title: 'TravelLust – AI-Powered Full Stack Travel Platform',
      description: 'An Airbnb-inspired travel platform with secure auth, Cloudinary image uploads, Groq AI-powered itinerary generation, and MapTiler geocoding for listing discovery.',
      tags: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Groq AI'],
      github: 'https://github.com',
      live: 'https://example.com',
      initials: 'TL'
    }
  ];

  const projectsGrid = document.getElementById('projectsGrid');
  const tagFiltersEl = document.getElementById('tagFilters');
  const projectSearch = document.getElementById('projectSearch');
  const noResults = document.getElementById('noResults');

  const allTags = ['All', ...new Set(projectsData.flatMap(p => p.tags))];
  let activeTag = 'All';
  let searchTerm = '';

  allTags.forEach(tag => {
    const btn = document.createElement('button');
    btn.className = 'tag-filter' + (tag === 'All' ? ' active' : '');
    btn.textContent = tag;
    btn.dataset.tag = tag;
    btn.addEventListener('click', () => {
      activeTag = tag;
      document.querySelectorAll('.tag-filter').forEach(b => b.classList.toggle('active', b.dataset.tag === tag));
      renderProjects();
    });
    tagFiltersEl.appendChild(btn);
  });

  function renderProjects() {
    const filtered = projectsData.filter(p => {
      const matchesTag = activeTag === 'All' || p.tags.includes(activeTag);
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTag && matchesSearch;
    });

    projectsGrid.innerHTML = filtered.map(p => `
      <div class="project-card reveal is-visible">
        <div class="project-image">${p.initials} — ${p.title.split(' ')[0]}</div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.description}</p>
          <div class="project-tags">${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
          <div class="project-links">
            <a href="${p.github}" target="_blank" rel="noopener" class="project-link"><i class="fa-brands fa-github"></i> Code</a>
            ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="project-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live</a>` : ''}
          </div>
        </div>
      </div>
    `).join('');

    noResults.hidden = filtered.length !== 0;
  }
  renderProjects();

  projectSearch.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderProjects();
  });

  /* ---------- 11. ACHIEVEMENTS DATA + RENDER ---------- */
  const achievementsData = [
    {
      icon: 'fa-solid fa-building-columns',
      title: 'JP Morgan Software Engineering Job Simulation',
      desc: 'Forage, October 2025 — hands-on experience with Kafka integration, H2 database, and REST API development.'
    },
    {
      icon: 'fa-brands fa-kaggle',
      title: 'Kaggle Python Coder Badge',
      desc: 'Demonstrated proficiency in Python including data manipulation and algorithmic problem-solving.'
    },
    {
      icon: 'fa-solid fa-people-group',
      title: 'Tech Club Member & Organizer',
      desc: 'Organized college-level and national-level hackathons; conducted workshops on emerging technologies.'
    },
    {
      icon: 'fa-solid fa-certificate',
      title: '10+ AWS / ML / AI Certifications',
      desc: 'Earned 10+ certifications and 5+ professional badges in AWS Cloud, Databases, Machine Learning, and AI.'
    },
    {
      icon: 'fa-solid fa-laptop-code',
      title: 'DSA with Java — Apna College',
      desc: 'Completed a comprehensive Data Structures & Algorithms course in Java, covering problem-solving, complexity analysis, and core CS fundamentals.'
    },
    {
      icon: 'fa-solid fa-code-branch',
      title: 'Full Stack Web Development — Apna College',
      desc: 'Completed Full Stack Web Development certification covering frontend, backend, and database fundamentals for building complete web applications.'
    }
  ];

  const achievementsGrid = document.getElementById('achievementsGrid');
  achievementsData.forEach((a, idx) => {
    const card = document.createElement('div');
    card.className = 'achievement-card glass reveal';
    card.style.transitionDelay = (idx * 0.08) + 's';
    card.innerHTML = `
      <div class="achievement-icon"><i class="${a.icon}"></i></div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
    `;
    achievementsGrid.appendChild(card);
  });
  observeReveals();

  /* ---------- 12. RESUME MODAL ---------- */
  const resumeModal = document.getElementById('resumeModal');
  const viewResumeBtn = document.getElementById('viewResumeBtn');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');

  function openModal() {
    resumeModal.classList.add('open');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    resumeModal.classList.remove('open');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  viewResumeBtn.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------- 13. CONTACT FORM VALIDATION + TOAST ---------- */
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message, isError = false) {
    toast.innerHTML = `<i class="fa-solid ${isError ? 'fa-circle-exclamation' : 'fa-circle-check'}"></i> ${message}`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  function setFieldError(fieldId, message) {
    const group = document.getElementById(fieldId).closest('.form-group');
    const errorEl = document.getElementById(fieldId + 'Error');
    if (message) {
      group.classList.add('has-error');
      errorEl.textContent = message;
    } else {
      group.classList.remove('has-error');
      errorEl.textContent = '';
    }
  }

  function validateForm(data) {
    let valid = true;

    if (!data.name.trim()) { setFieldError('name', 'Please enter your name.'); valid = false; }
    else setFieldError('name', '');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) { setFieldError('email', 'Please enter your email.'); valid = false; }
    else if (!emailRegex.test(data.email)) { setFieldError('email', 'Please enter a valid email address.'); valid = false; }
    else setFieldError('email', '');

    if (!data.subject.trim()) { setFieldError('subject', 'Please add a subject.'); valid = false; }
    else setFieldError('subject', '');

    if (!data.message.trim() || data.message.trim().length < 10) {
      setFieldError('message', 'Message should be at least 10 characters.'); valid = false;
    } else setFieldError('message', '');

    return valid;
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };

    if (!validateForm(data)) {
      showToast('Please fix the errors before sending.', true);
      return;
    }

    // No backend available: fall back to a mailto: link.
    // (Swap this block for Formspree/EmailJS if you wire up an endpoint.)
    const mailto = `mailto:rajprajapati9625081@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`)}`;
    window.location.href = mailto;

    showToast('Opening your email client to send the message…');
    contactForm.reset();
  });

  /* ---------- 14. SCROLL-TO-TOP BUTTON ---------- */
  const scrollTopBtn = document.getElementById('scrollTop');
  document.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- FOOTER YEAR ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});