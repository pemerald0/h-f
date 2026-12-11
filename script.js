(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const progress = document.querySelector('.scroll-progress');
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const config = window.HF_CONFIG || {};
  const sectionLinks = [...header.querySelectorAll('.desktop-nav a,.mobile-nav a')];
  const sections = [...document.querySelectorAll('main section[id]')];
  let currentSection;
  document.getElementById('year').textContent = new Date().getFullYear();

  function syncScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const available = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const readingLine = header.querySelector('.header-inner').offsetHeight + Math.min(96, window.innerHeight * .12);
    let section = '';
    for (const candidate of sections) {
      if (candidate.getBoundingClientRect().top <= readingLine) section = candidate.id;
    }
    if (y > 0 && y >= available - 2 && sections.length) section = sections[sections.length - 1].id;
    header.classList.toggle('is-sticky', y > 24);
    if (currentSection !== section) {
      currentSection = section;
      sectionLinks.forEach(link => {
        if (link.hash === '#' + section) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / available)) + ')';
  }
  let framePending = false;
  function queueScrollSync() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(() => { syncScroll(); framePending = false; });
  }
  window.addEventListener('scroll', queueScrollSync, {passive:true});
  window.addEventListener('resize', queueScrollSync, {passive:true});
  window.addEventListener('hf:languagechange', queueScrollSync);
  syncScroll();

  // Animate once, without hiding content or delaying focus if JS is unavailable.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    const entrance = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        entrance.unobserve(target);
        if (!reduceMotion.matches && !target.matches(':focus-within')) target.classList.add('reveal-enter');
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(section => entrance.observe(section));
  }

  const art = document.querySelector('.hero-art');
  // Borrow the live site's pointer depth, but leave text, focus targets, and
  // touch scrolling alone. The stable frame is measured at most once per paint.
  const artFrame = art.querySelector('.emblem-frame');
  const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)');
  let pointerFrame = 0;
  let pointerPoint;
  function resetTilt() {
    if (pointerFrame) cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    pointerPoint = null;
    ['--tilt-x','--tilt-y','--sheen-x','--sheen-y'].forEach(key => artFrame.style.removeProperty(key));
  }
  artFrame.addEventListener('pointermove', event => {
    if (!finePointer.matches || reduceMotion.matches || event.pointerType !== 'mouse') return;
    pointerPoint = [event.clientX,event.clientY];
    if (pointerFrame) return;
    pointerFrame = requestAnimationFrame(() => {
      pointerFrame = 0;
      if (!pointerPoint) return;
      const rect = artFrame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const clamp = value => Math.min(1,Math.max(0,value));
      const x = clamp((pointerPoint[0] - rect.left) / rect.width);
      const y = clamp((pointerPoint[1] - rect.top) / rect.height);
      artFrame.style.setProperty('--tilt-x',((.5-y)*7).toFixed(2)+'deg');
      artFrame.style.setProperty('--tilt-y',((x-.5)*7).toFixed(2)+'deg');
      artFrame.style.setProperty('--sheen-x',(x*100).toFixed(1)+'%');
      artFrame.style.setProperty('--sheen-y',(y*100).toFixed(1)+'%');
    });
  }, {passive:true});
  artFrame.addEventListener('pointerleave',resetTilt);
  artFrame.addEventListener('pointercancel',resetTilt);
  finePointer.addEventListener('change',resetTilt);
  reduceMotion.addEventListener('change',resetTilt);
  const replay = document.querySelector('.hero-replay');
  const refreshMotion = () => {
    replay.hidden = reduceMotion.matches;
    art.classList.toggle('motion-run', !reduceMotion.matches && !art.dataset.played);
  };
  refreshMotion();
  art.dataset.played = 'true';
  reduceMotion.addEventListener('change', refreshMotion);
  replay.addEventListener('click', () => {
    if (reduceMotion.matches) return;
    art.classList.remove('motion-run');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!reduceMotion.matches) art.classList.add('motion-run');
    }));
  });

  // The topic stays local to this page. The existing directory never sends it.
  const topics = [...document.querySelectorAll('.topic-button')];
  const response = document.querySelector('.topic-response');
  const summary = document.querySelector('.topic-summary');
  const contact = document.getElementById('contact');
  let selected = 0;
  function renderTopic(animate = false) {
    const item = topics[selected];
    const title = item.querySelector('strong').textContent;
    const description = item.querySelector('.topic-source').textContent;
    topics.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
    response.querySelector('h3').textContent = title;
    response.querySelector('p').textContent = description;
    summary.querySelector('.topic-summary-title').textContent = title;
    if (animate && !reduceMotion.matches) {
      response.classList.remove('topic-changed');
      requestAnimationFrame(() => requestAnimationFrame(() => response.classList.add('topic-changed')));
    }
  }
  function moveTo(target) {
    const hash = '#' + target.id;
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    target.scrollIntoView({behavior: reduceMotion.matches ? 'instant' : 'smooth'});
    target.focus({preventScroll:true});
  }
  renderTopic();
  window.addEventListener('hf:languagechange', () => renderTopic());
  topics.forEach((button, i) => button.addEventListener('click', () => {
    if (selected !== i) {
      selected = i;
      renderTopic(true);
    }
  }));
  document.querySelector('.topic-continue').addEventListener('click', event => {
    event.preventDefault();
    summary.hidden = false;
    moveTo(contact);
  });
  summary.querySelector('a').addEventListener('click', event => {
    event.preventDefault();
    moveTo(document.getElementById('connect'));
    topics[selected].focus({preventScroll:true});
  });

  function closeMenu(returnFocus = false) {
    if (mobileNav.hidden) return;
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', window.HF_I18N?.t('menuOpen') || 'Open navigation');
    if (returnFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', window.HF_I18N?.t(open ? 'menuClose' : 'menuOpen') || (open ? 'Close navigation' : 'Open navigation'));
    if (open) window.HF_I18N?.close();
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    closeMenu();
    const target = document.getElementById(link.hash.slice(1));
    if (target) target.focus({ preventScroll: true });
  }));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(true); });
  document.addEventListener('click', event => {
    if (!mobileNav.hidden && !header.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 701px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  // Contact details are always informational. Values render as plain text,
  // and direct call/email/map links appear only for valid published details.
  function setDetail(kind, value, href) {
    const element = document.getElementById('contact-' + kind);
    const note = document.getElementById('contact-' + kind + '-note');
    const link = document.getElementById('contact-' + kind + '-link');
    if (!element || !link) return;
    const published = Boolean(value);
    if (published) {
      element.textContent = value;
      element.classList.remove('directory-unconfirmed');
      link.href = href;
      link.hidden = false;
    }
    if (note) note.hidden = published;
  }

  const asText = value => typeof value === 'string' ? value.trim() : '';
  const phone = asText(config.phone);
  const phoneHref = /^[+\d\s().-]{5,30}$/.test(phone) ? 'tel:' + phone.replace(/[^+\d]/g, '') : '';
  const address = asText(config.address || config.location);
  const email = asText(config.email);
  const emailHref = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'mailto:' + email : '';
  // If a field is populated but its syntax cannot be used for a direct link,
  // show the text rather than constructing an unsafe or broken href.
  setDetail('phone', phone, phoneHref || '');
  setDetail('address', address, address ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address) : '');
  setDetail('email', email, emailHref || '');
  if (phone && !phoneHref) document.getElementById('contact-phone-link').hidden = true;
  if (email && !emailHref) document.getElementById('contact-email-link').hidden = true;

  const person = asText(config.contactPerson);
  if (person) {
    document.getElementById('contact-person').textContent = person;
    document.getElementById('contact-person-entry').hidden = false;
  }

})();
