/* No runtime dependencies. Content stays readable without this file. */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

  // Update these descriptions when you add screenshots, repositories, or results.
  const projects = {
    land: {
      title: 'GMC Land Tokenization & Registration',
      category: 'Land records · Permissioned blockchain',
      image: './assets/land-ledger.svg',
      imageAlt: 'Concept illustration connecting land parcels and ownership records',
      summary: 'A blockchain-based land registry and tokenization project focused on transparent, traceable ownership records.',
      role: 'UI/UX Designer & Blockchain Developer',
      technologies: 'Hyperledger Fabric · Figma',
      sections: [
        ['The idea', 'Explore how a permissioned blockchain can support the registration of land and the traceability of ownership records. The project connects a clear user interface with a shared record of activity.'],
        ['My contribution', 'I worked on the interface and user experience, alongside blockchain development with Hyperledger Fabric. This brought design decisions and the underlying record structure into the same development process.'],
        ['What I bring to the work', 'An interest in making complex record systems understandable: clear interfaces, thoughtful information structure, and a practical approach to blockchain development.']
      ]
    },
    medicoin: {
      title: 'MediCoin',
      category: 'Healthcare · Ethereum · Smart contracts',
      image: './assets/medicoin.svg',
      imageAlt: 'Concept illustration of healthcare records connected through smart contracts',
      summary: 'A healthcare-focused blockchain application exploring how smart contracts can support verifiable health-related records and transactions.',
      role: 'Blockchain Developer, Frontend Developer & UI/UX Designer',
      technologies: 'Ethereum · Solidity · React · Figma',
      sections: [
        ['The idea', 'Explore the role of blockchain in the integrity of healthcare-related records and transactions. The project considers how an application can connect user-facing workflows with smart-contract logic.'],
        ['My contribution', 'I developed Solidity smart contracts and contributed to React interfaces and UI/UX design, working across both the application experience and its blockchain components.'],
        ['The development focus', 'Connecting contract behavior with understandable frontend interactions, bringing interface design and application logic into one development process.']
      ]
    },
    tourism: {
      title: 'Tourism Management System',
      category: 'Tourism · Blockchain · Full-stack development',
      image: './assets/tourism-system.svg',
      imageAlt: 'Concept illustration connecting itinerary, booking, and operational records',
      summary: 'A blockchain-based tourism platform bringing bookings, transactions, and operational records into connected workflows.',
      role: 'Blockchain Developer, Frontend Developer & Backend Developer',
      technologies: 'Hyperledger Fabric · React · Go',
      sections: [
        ['The idea', 'Use a permissioned blockchain to connect records across tourism operations. The project is informed by my first-hand experience with trip planning, logistics, clients, and financial record-keeping.'],
        ['My contribution', 'I worked across blockchain, frontend, and backend development using Hyperledger Fabric, React, and Go, connecting the interface to the underlying application logic.'],
        ['A practical perspective', 'Running a tourism business helps me think about the people behind a workflow. I bring that perspective to the way information is organized and the way a digital system supports everyday tasks.']
      ]
    }
  };

  const motionButton = $('#motion-toggle');
  const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let storedMotion = null;
  try { storedMotion = localStorage.getItem('karma-portfolio-motion'); } catch {}
  let isReduced = storedMotion ? storedMotion === 'reduced' : systemMotion.matches;
  let revealObserver;

  function applyMotion(announce = false) {
    root.classList.toggle('reduced-motion', isReduced);
    root.classList.toggle('full-motion', !isReduced);
    motionButton.setAttribute('aria-pressed', String(isReduced));
    motionButton.setAttribute('aria-label', 'Reduce motion');
    $('.motion-label', motionButton).textContent = isReduced ? 'Motion reduced' : 'Motion on';
    motionButton.title = isReduced ? 'Reduced motion is enabled' : 'Full motion is enabled';
    if (isReduced) {
      $$('[data-reveal]').forEach(element => element.classList.add('is-visible'));
      root.style.setProperty('--orbit-offset', '0px');
      $('#portrait-card').style.setProperty('--photo-x', '0px');
      $('#portrait-card').style.setProperty('--photo-y', '0px');
    }
    if (announce) toast(isReduced ? 'Reduced motion enabled' : 'Full motion enabled');
  }

  motionButton.addEventListener('click', () => {
    isReduced = !isReduced;
    storedMotion = isReduced ? 'reduced' : 'full';
    try { localStorage.setItem('karma-portfolio-motion', storedMotion); } catch {}
    applyMotion(true);
    requestScrollUpdate();
  });
  systemMotion.addEventListener('change', () => {
    if (!storedMotion) {
      isReduced = systemMotion.matches;
      applyMotion();
      requestScrollUpdate();
    }
  });
  applyMotion();

  document.addEventListener('focusin', event => {
    let element = event.target;
    while (element instanceof Element) {
      if (element.matches('[data-reveal]')) element.classList.add('is-visible');
      element = element.parentElement;
    }
  });

  // Enhancement is enabled only after the observer is ready. All text is visible
  // by default, including when scripts or animation APIs are unavailable.
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    $$('[data-reveal]').forEach((element, index) => {
      element.style.setProperty('--reveal-delay', (index % 3) * 55 + 'ms');
      if (isReduced || element.getBoundingClientRect().top < window.innerHeight - 20) {
        element.classList.add('is-visible');
      } else {
        revealObserver.observe(element);
      }
    });
    root.classList.add('motion-ready');

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('section-in-view', entry.isIntersecting));
    }, { threshold: 0, rootMargin: '80px' });
    $$('main > section, .ticker').forEach(section => sectionObserver.observe(section));
  } else {
    $$('[data-reveal]').forEach(element => element.classList.add('is-visible'));
    $$('main > section, .ticker').forEach(section => section.classList.add('section-in-view'));
  }

  const menuButton = $('#menu-toggle');
  const mobileNav = $('#mobile-nav');
  function closeMenu(returnFocus = false) {
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    if (returnFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => {
    const willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    menuButton.setAttribute('aria-expanded', String(willOpen));
    menuButton.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
  });
  $$('a', mobileNav).forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileNav.hidden) closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!mobileNav.hidden && !$('#site-header').contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 821px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });

  const header = $('#site-header');
  const progress = $('#scroll-progress-fill');
  const timeline = $('#timeline');
  const timelineProgress = $('#timeline-progress');
  const navLinks = $$('.desktop-nav a, .nav-contact');
  const navSections = navLinks.map(link => $(link.getAttribute('href')));
  let scrollFrame = 0;
  const clamp = value => Math.min(1, Math.max(0, value));
  function updateScroll() {
    scrollFrame = 0;
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (maxScroll > 0 ? clamp(y / maxScroll) : 0) + ')';
    header.classList.toggle('is-scrolled', y > 24);
    const timelineRect = timeline.getBoundingClientRect();
    const timelineValue = isReduced ? 1 : clamp((window.innerHeight * 0.68 - timelineRect.top) / Math.max(1, timelineRect.height));
    timelineProgress.style.transform = 'scaleY(' + timelineValue + ')';
    if (!isReduced && y < 1000 && finePointer.matches) root.style.setProperty('--orbit-offset', Math.min(y * 0.08, 55) + 'px');
    let active = -1;
    navSections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= 180) active = index;
    });
    navLinks.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function requestScrollUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  window.addEventListener('load', requestScrollUpdate, { once: true });
  updateScroll();

  const portrait = $('#portrait-card');
  portrait.addEventListener('pointermove', event => {
    if (isReduced || !finePointer.matches) return;
    const rect = portrait.getBoundingClientRect();
    portrait.style.setProperty('--photo-x', ((event.clientX - rect.left) / rect.width - 0.5) * 7 + 'px');
    portrait.style.setProperty('--photo-y', ((event.clientY - rect.top) / rect.height - 0.5) * 7 + 'px');
  });
  portrait.addEventListener('pointerleave', () => {
    portrait.style.setProperty('--photo-x', '0px');
    portrait.style.setProperty('--photo-y', '0px');
  });
  document.addEventListener('visibilitychange', () => {
    root.classList.toggle('animations-paused', document.hidden);
  });

  // Native details elements remain usable without JavaScript.
  $$('.skill-group').forEach(detail => {
    detail.addEventListener('toggle', () => {
      requestScrollUpdate();
      if (!detail.open || isReduced) return;
      const icon = $('.skill-icon', detail);
      if (typeof icon.animate === 'function') {
        icon.animate([{ transform: 'rotate(-15deg) scale(.85)' }, { transform: 'rotate(0) scale(1)' }], { duration: 350, easing: 'ease-out' });
      }
    });
  });

  const dialog = $('#project-dialog');
  let lastProjectButton = null;
  function openProject(id, trigger) {
    const project = projects[id];
    if (!project) return;
    lastProjectButton = trigger;
    $('#dialog-title').textContent = project.title;
    $('#dialog-category').textContent = project.category;
    $('#dialog-summary').textContent = project.summary;
    $('#dialog-role').textContent = project.role;
    $('#dialog-tech').textContent = project.technologies;
    $('#dialog-image').src = project.image;
    $('#dialog-image').alt = project.imageAlt;
    const sections = $('#dialog-sections');
    sections.replaceChildren();
    project.sections.forEach(([heading, text]) => {
      const section = document.createElement('section');
      const h3 = document.createElement('h3');
      const p = document.createElement('p');
      h3.textContent = heading;
      p.textContent = text;
      section.append(h3, p);
      sections.append(section);
    });
    const contact = $('.dialog-content > .button');
    contact.href = 'mailto:yesheey1730@gmail.com?subject=' + encodeURIComponent('Let’s talk about ' + project.title);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
    $('#dialog-close').focus({ preventScroll: true });
  }
  $$('[data-open-project]').forEach(button => {
    button.addEventListener('click', () => openProject(button.dataset.openProject, button));
  });
  $('#dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    lastProjectButton?.focus({ preventScroll: true });
  });

  let toastTimer;
  function toast(message) {
    const element = $('#toast');
    clearTimeout(toastTimer);
    element.textContent = message;
    element.classList.add('is-visible');
    toastTimer = setTimeout(() => element.classList.remove('is-visible'), 2800);
  }
  $('#copy-email').addEventListener('click', async () => {
    const email = 'yesheey1730@gmail.com';
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {}
    if (!copied) {
      const area = document.createElement('textarea');
      area.value = email;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.append(area);
      area.select();
      try { copied = document.execCommand('copy'); } catch {}
      area.remove();
      $('#copy-email').focus({ preventScroll: true });
    }
    const label = $('#copy-email span');
    if (copied) {
      label.textContent = 'Email copied';
      toast('Email address copied');
      setTimeout(() => { label.textContent = 'Copy email'; }, 2500);
    } else {
      toast('Please select and copy the email address below.');
      const range = document.createRange();
      range.selectNodeContents($('.contact-email'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  });
  $('#copyright-year').textContent = new Date().getFullYear();
})();
