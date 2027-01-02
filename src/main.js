import './style.css'

// Add Float Animation to CSS
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
  }
  
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
  }
  
  .reveal.active {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(styleSheet);

// Scroll Reveal and Nav Highlighting
function handleScroll() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");
  const windowHeight = window.innerHeight;
  const revealVisible = 150;

  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    // Scroll Reveal Logic
    const elementTop = section.getBoundingClientRect().top;
    if (elementTop < windowHeight - revealVisible) {
      section.classList.add("active");
    }

    // Nav Highlighting Logic (Scroll Spy)
    if (window.pageYOffset >= sectionTop - 100) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(currentSection)) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleScroll);

// Typewriter Logic for Greeting
const greetings = ["হ্যালো", "నమస్కారం", "नमस्ते", "こんにちは", "Hola", "Hello", "Bonjour"];
let greetIdx = 0;
let greetCharIdx = 0;
let greetIsDeleting = false;

function typeGreeting() {
  const element = document.getElementById("typewriter-greeting");
  if (!element) return;

  const currentGreet = greetings[greetIdx];
  element.textContent = currentGreet.substring(0, greetCharIdx);

  let speed = greetIsDeleting ? 100 : 150;

  if (!greetIsDeleting && greetCharIdx === currentGreet.length) {
    speed = 3000;
    greetIsDeleting = true;
  } else if (greetIsDeleting && greetCharIdx === 0) {
    greetIsDeleting = false;
    greetIdx = (greetIdx + 1) % greetings.length;
    speed = 500;
  }

  greetCharIdx += greetIsDeleting ? -1 : 1;
  setTimeout(typeGreeting, speed);
}

// Synchronized Typewriter for Roles and Icons
const roles = [
  { text: "Full Stack Developer", img: "/fullstack.png" },
  { text: "UI/UX Designer", img: "/design.png" },
  { text: "Data Analyst", img: "/analysis.png" },
  { text: "Cloud Developer", img: "/cloud.png" }
];

let roleIdx = 0;
let roleCharIdx = 0;
let roleIsDeleting = false;

function syncTypewriter() {
  const roleElement = document.getElementById("typewriter-role");
  const iconElement = document.getElementById("sync-icon");
  if (!roleElement || !iconElement) return;

  const currentRole = roles[roleIdx].text;
  roleElement.textContent = currentRole.substring(0, roleCharIdx);

  let typeSpeed = roleIsDeleting ? 80 : 150;

  if (!roleIsDeleting && roleCharIdx === currentRole.length) {
    typeSpeed = 2000;
    roleIsDeleting = true;
  } else if (roleIsDeleting && roleCharIdx === 0) {
    roleIsDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;

    // Icon Swap with Fade
    iconElement.classList.add("fade-out");
    setTimeout(() => {
      iconElement.src = roles[roleIdx].img;
      iconElement.classList.remove("fade-out");
    }, 400);

    typeSpeed = 500;
  }

  roleCharIdx += roleIsDeleting ? -1 : 1;
  setTimeout(syncTypewriter, typeSpeed);
}

// Skills Interaction Logic
const skillData = {
  web: { title: "Web Development", subs: ["Frontend Development", "Backend Development", "Responsive Design", "API Integration"] },
  uiux: { title: "UI/UX Design", subs: ["Wireframing", "Prototyping", "User Research", "Design Systems"] },
  data: { title: "Data Science", subs: ["Data Analysis", "Machine Learning", "Data Visualization", "SQL & Statistics"] },
  cloud: { title: "Cloud Development", subs: ["Cloud Deployment", "DevOps Basics", "Database Management", "Serverless Services"] },
  product: { title: "Product Design", subs: ["Problem Solving", "User Journey Mapping", "Interaction Design", "Product Strategy"] },
  agile: { title: "Agile Development", subs: ["Scrum Methodology", "Sprint Planning", "Team Collaboration", "Iterative Development"] }
};

window.showDetails = function(key) {
  const wrapper = document.getElementById('skills');
  const list = document.getElementById('panel-list');
  const title = document.getElementById('panel-title');
  const nodes = document.querySelectorAll('.skill-node');
  
  // 1. Update Content
  title.innerText = skillData[key].title;
  list.innerHTML = skillData[key].subs.map(s => `<li>${s}</li>`).join('');

  // 2. Mark Selected Node
  nodes.forEach(node => {
    node.classList.remove('selected');
    if (node.getAttribute('onclick').includes(key)) {
      node.classList.add('selected');
    }
  });

  // 3. Add Classes for Animation
  wrapper.classList.add('active-view');
  
  // 4. Draw the dotted line
  setTimeout(drawConnector, 600);
}

window.hideDetails = function() {
  const wrapper = document.getElementById('skills');
  wrapper.classList.remove('active-view');
  document.querySelectorAll('.skill-node').forEach(node => node.classList.remove('selected'));
  document.getElementById('sync-line').setAttribute('opacity', '0');
}

function drawConnector() {
  const line = document.getElementById('sync-line');

  const selectedNode =
    document.querySelector('.skill-node.selected')
    .getBoundingClientRect();

  const panel =
    document.getElementById('details-panel')
    .getBoundingClientRect();

  const section =
    document.getElementById('skills')
    .getBoundingClientRect();

  if (!line || !selectedNode || !panel) return;

  // PERFECT CENTER ALIGNMENT
  const y1 =
    (selectedNode.top + selectedNode.height / 2) - section.top;

  const y2 =
    (panel.top + panel.height / 2) - section.top;

  // Start from right edge of selected node
  const x1 =
    (selectedNode.left + selectedNode.width) - section.left;

  // End at left edge of panel
  const x2 =
    panel.left - section.left;

  line.setAttribute('x1', x1);
  line.setAttribute('y1', y1);

  line.setAttribute('x2', x2);
  line.setAttribute('y2', y2);

  line.setAttribute('opacity', '0.6');
}

// Update line on resize if active
window.addEventListener('resize', () => {
  if (document.getElementById('skills').classList.contains('active-view')) {
    drawConnector();
  }
});

// Theme Toggle Logic
function setupTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Set initial theme
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

// Mobile Menu Logic
function setupMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (!mobileMenuBtn || !navLinks) return;

  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Contact Form (Formspree Integration)
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = document.getElementById('contact-submit-btn');
  const btnText = submitBtn.querySelector('.btn-text');
  const statusEl = document.getElementById('form-status');
  const defaultBtnLabel = btnText.textContent;
  let isSubmitting = false;
  let statusTimeoutId = null;

  const fields = {
    name: form.elements['name'],
    phone: form.elements['phone'],
    email: form.elements['email'],
    subject: form.elements['subject'],
    message: form.elements['message']
  };

  function setFieldError(fieldName, message) {
    const input = fields[fieldName];
    const errorEl = document.getElementById(`error-${fieldName}`);
    if (!input || !errorEl) return;

    if (message) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function clearAllErrors() {
    Object.keys(fields).forEach((key) => setFieldError(key, ''));
  }

  function showStatus(type, message) {
    if (statusTimeoutId) {
      clearTimeout(statusTimeoutId);
      statusTimeoutId = null;
    }
    statusEl.hidden = false;
    statusEl.className = `form-status ${type}`;
    statusEl.textContent = message;

    if (type === 'success') {
      statusTimeoutId = setTimeout(() => {
        hideStatus();
      }, 5000);
    }
  }

  function hideStatus() {
    if (statusTimeoutId) {
      clearTimeout(statusTimeoutId);
      statusTimeoutId = null;
    }
    statusEl.hidden = true;
    statusEl.className = 'form-status';
    statusEl.textContent = '';
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function validatePhone(value) {
    if (!/^\+?[\d\s\-()]+$/.test(value)) return false;
    const digitsOnly = value.replace(/\D/g, '');
    return digitsOnly.length >= 7 && digitsOnly.length <= 15;
  }

  function validateForm() {
    clearAllErrors();
    let isValid = true;
    let firstInvalid = null;

    const nameVal = fields.name.value.trim();
    const phoneVal = fields.phone.value.trim();
    const emailVal = fields.email.value.trim();
    const subjectVal = fields.subject.value.trim();
    const messageVal = fields.message.value.trim();

    if (!nameVal) {
      setFieldError('name', 'Please enter your name.');
      isValid = false;
      firstInvalid = firstInvalid || fields.name;
    }

    if (!phoneVal) {
      setFieldError('phone', 'Please enter your contact number.');
      isValid = false;
      firstInvalid = firstInvalid || fields.phone;
    } else if (!validatePhone(phoneVal)) {
      setFieldError('phone', 'Enter a valid phone number (7–15 digits, optional + country code).');
      isValid = false;
      firstInvalid = firstInvalid || fields.phone;
    }

    if (!emailVal) {
      setFieldError('email', 'Please enter your email address.');
      isValid = false;
      firstInvalid = firstInvalid || fields.email;
    } else if (!validateEmail(emailVal)) {
      setFieldError('email', 'Please enter a valid email address.');
      isValid = false;
      firstInvalid = firstInvalid || fields.email;
    }

    if (!subjectVal) {
      setFieldError('subject', 'Please enter a subject.');
      isValid = false;
      firstInvalid = firstInvalid || fields.subject;
    }

    if (!messageVal) {
      setFieldError('message', 'Please enter your message.');
      isValid = false;
      firstInvalid = firstInvalid || fields.message;
    }

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return isValid;
  }

  function setLoading(loading) {
    isSubmitting = loading;
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('is-loading', loading);
    btnText.textContent = loading ? 'Sending...' : defaultBtnLabel;
  }

  // Clear field errors on user input
  Object.keys(fields).forEach((key) => {
    fields[key].addEventListener('input', () => {
      setFieldError(key, '');
      if (statusEl.classList.contains('error')) {
        hideStatus();
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    hideStatus();

    if (!validateForm()) {
      showStatus('error', 'Please fix the highlighted fields before sending your message.');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('name', fields.name.value.trim());
      formData.append('phone', fields.phone.value.trim());
      formData.append('email', fields.email.value.trim());
      formData.append('subject', fields.subject.value.trim());
      formData.append('message', fields.message.value.trim());

      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        form.reset();
        clearAllErrors();
        showStatus('success', 'Thank you for reaching out! Your message has been sent successfully, and I will get back to you soon.');
      } else {
        const errorMessage = Array.isArray(data.errors) && data.errors.length > 0
          ? data.errors.map((err) => err.message).join(' ')
          : 'Unable to send your message right now. Please try again in a moment.';
        showStatus('error', errorMessage);
      }
    } catch {
      showStatus('error', 'Network error: please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  });
}

// Custom Concentric Circle Cursor
function setupCustomCursor() {
  const outer = document.getElementById('cursor-outer');
  const inner = document.getElementById('cursor-inner');
  const dot = document.getElementById('cursor-dot');
  if (!outer || !inner || !dot) return;

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isFinePointer) return;

  document.body.classList.add('custom-cursor-active');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let innerX = mouseX;
  let innerY = mouseY;
  let outerX = mouseX;
  let outerY = mouseY;
  let hasMoved = false;

  const interactiveSelector = 'a, button, input, textarea, select, [role="button"], .skill-node';

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!hasMoved) {
      innerX = mouseX;
      innerY = mouseY;
      outerX = mouseX;
      outerY = mouseY;
      hasMoved = true;
    }

    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    document.body.classList.add('cursor-visible');
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-visible');
  });

  document.addEventListener('mouseenter', () => {
    if (hasMoved) {
      document.body.classList.add('cursor-visible');
    }
  });

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.remove('cursor-hover');
    }
  });

  document.addEventListener('mousedown', () => {
    document.body.classList.add('cursor-click');
  });

  document.addEventListener('mouseup', () => {
    document.body.classList.remove('cursor-click');
  });

  // Scroll direction pill gesture on cursor
  let lastScrollY = window.scrollY;
  let scrollResetTimer = null;

  function triggerScrollGesture(direction) {
    document.body.classList.add('cursor-scrolling');
    document.body.classList.toggle('cursor-scroll-down', direction === 'down');
    document.body.classList.toggle('cursor-scroll-up', direction === 'up');

    if (scrollResetTimer) clearTimeout(scrollResetTimer);
    scrollResetTimer = setTimeout(() => {
      document.body.classList.remove('cursor-scrolling', 'cursor-scroll-down', 'cursor-scroll-up');
    }, 280);
  }

  window.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) < 2) return;
    triggerScrollGesture(e.deltaY > 0 ? 'down' : 'up');
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    if (Math.abs(currentY - lastScrollY) < 2) return;
    triggerScrollGesture(currentY > lastScrollY ? 'down' : 'up');
    lastScrollY = currentY;
  }, { passive: true });

  function animateCursor() {
    innerX += (mouseX - innerX) * 0.25;
    innerY += (mouseY - innerY) * 0.25;
    outerX += (mouseX - outerX) * 0.14;
    outerY += (mouseY - outerY) * 0.14;

    inner.style.transform = `translate(${innerX}px, ${innerY}px) translate(-50%, -50%)`;
    outer.style.transform = `translate(${outerX}px, ${outerY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

// Scroll Direction Indicator
function setupScrollIndicator() {
  const indicator = document.getElementById('scroll-indicator');
  const ringBar = document.getElementById('scroll-ring-bar');
  if (!indicator || !ringBar) return;

  const circumference = 2 * Math.PI * 23;
  ringBar.style.strokeDasharray = `${circumference}`;
  ringBar.style.strokeDashoffset = `${circumference}`;

  let lastScrollY = window.scrollY;
  let holdTimer = null;
  let holdRafId = null;
  let isHolding = false;
  let suppressNextClick = false;
  let holdDirection = 'down';
  let holdSpeed = 16;

  function stopHold() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
    if (holdRafId) {
      cancelAnimationFrame(holdRafId);
      holdRafId = null;
    }
    if (isHolding) {
      isHolding = false;
      suppressNextClick = true;
    }
    indicator.classList.remove('is-holding');
  }

  function stepHoldScroll() {
    if (!isHolding) return;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    holdSpeed = Math.min(holdSpeed + 1.4, 48);

    if (holdDirection === 'down') {
      const nextY = Math.min(window.scrollY + holdSpeed, maxScroll);
      window.scrollTo({ top: nextY, behavior: 'instant' });
      if (nextY >= maxScroll) {
        stopHold();
        return;
      }
    } else {
      const nextY = Math.max(window.scrollY - holdSpeed, 0);
      window.scrollTo({ top: nextY, behavior: 'instant' });
      if (nextY <= 0) {
        stopHold();
        return;
      }
    }

    holdRafId = requestAnimationFrame(stepHoldScroll);
  }

  function startHold(event) {
    if (event.button !== undefined && event.button !== 0) return;
    stopHold();
    suppressNextClick = false;
    holdDirection = indicator.classList.contains('scrolling-up') || indicator.classList.contains('at-bottom')
      ? 'up'
      : 'down';
    holdSpeed = 16;

    holdTimer = setTimeout(() => {
      isHolding = true;
      indicator.classList.add('is-holding');
      holdRafId = requestAnimationFrame(stepHoldScroll);
    }, 220);
  }

  function updateIndicator() {
    const currentY = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(currentY / maxScroll, 0), 1);

    ringBar.style.strokeDashoffset = `${circumference * (1 - progress)}`;

    // Don't flip direction mid-hold
    if (isHolding) {
      lastScrollY = currentY;
      return;
    }

    const atTop = currentY <= 40;
    const atBottom = maxScroll - currentY <= 40;

    indicator.classList.remove('at-bottom');

    if (atBottom) {
      indicator.classList.remove('scrolling-down');
      indicator.classList.add('scrolling-up', 'at-bottom');
      indicator.title = 'Click or hold to scroll to top';
      indicator.setAttribute('aria-label', 'Back to top');
    } else if (atTop) {
      indicator.classList.remove('scrolling-up');
      indicator.classList.add('scrolling-down');
      indicator.title = 'Click to scroll down, hold for bottom';
      indicator.setAttribute('aria-label', 'Scroll down');
    } else if (currentY > lastScrollY + 2) {
      indicator.classList.remove('scrolling-up');
      indicator.classList.add('scrolling-down');
      indicator.title = 'Hold to scroll to bottom (click for top)';
      indicator.setAttribute('aria-label', 'Scrolling down. Hold to go to bottom, click for top.');
    } else if (currentY < lastScrollY - 2) {
      indicator.classList.remove('scrolling-down');
      indicator.classList.add('scrolling-up');
      indicator.title = 'Hold or click to scroll to top';
      indicator.setAttribute('aria-label', 'Scrolling up. Hold or click to go to top.');
    }

    lastScrollY = currentY;
  }

  indicator.addEventListener('pointerdown', startHold);
  window.addEventListener('pointerup', stopHold);
  window.addEventListener('pointercancel', stopHold);
  indicator.addEventListener('pointerleave', stopHold);

  indicator.addEventListener('click', (event) => {
    if (suppressNextClick) {
      suppressNextClick = false;
      event.preventDefault();
      return;
    }
    if (window.scrollY <= 40) {
      const about = document.getElementById('about');
      if (about) {
        about.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', updateIndicator, { passive: true });
  updateIndicator();
}

// Load everything
window.addEventListener('load', () => {
  setupTheme();
  setupMobileMenu();
  setupContactForm();
  setupCustomCursor();
  setupScrollIndicator();
  handleScroll();

  // Start animations
  typeGreeting();
  syncTypewriter();
});
