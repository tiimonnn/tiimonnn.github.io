(function () {
  var root = document.documentElement;
  root.classList.add('js');

  function load(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Theme ---- */
  var themeBtn = document.getElementById('theme-toggle');
  var theme = load('theme');
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  function applyTheme(t) {
    theme = t;
    root.setAttribute('data-theme', t);
    themeBtn.textContent = t === 'dark' ? '☾' : '☀';
  }
  themeBtn.addEventListener('click', function () {
    var next = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    save('theme', next);
  });
  applyTheme(theme);

  /* ---- Language ---- */
  var langBtn = document.getElementById('lang-toggle');
  var lang = load('lang');
  if (lang !== 'de' && lang !== 'en') {
    lang = /^en/i.test(navigator.language || '') ? 'en' : 'de';
  }

  var tagline = document.getElementById('tagline');
  var typingTimer = null;

  function typeTagline(text) {
    clearInterval(typingTimer);
    if (reduceMotion) { tagline.textContent = text; return; }
    var i = 0;
    tagline.textContent = '';
    typingTimer = setInterval(function () {
      i++;
      tagline.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(typingTimer);
    }, 40);
  }

  function applyLang(l, animate) {
    lang = l;
    root.setAttribute('lang', l);
    document.querySelectorAll('[data-de]').forEach(function (el) {
      if (el === tagline) return;
      el.textContent = el.getAttribute('data-' + l);
    });
    var text = tagline.getAttribute('data-' + l);
    if (animate) typeTagline(text); else tagline.textContent = text;
    langBtn.textContent = l === 'de' ? 'EN' : 'DE';
    var lb = document.getElementById('like-btn');
    if (lb) lb.setAttribute('aria-label', lb.getAttribute('data-aria-' + l));
  }
  langBtn.addEventListener('click', function () {
    var next = lang === 'de' ? 'en' : 'de';
    applyLang(next, false);
    save('lang', next);
  });
  applyLang(lang, true);

  /* ---- Like button (count stored in this browser's localStorage) ---- */
  var likeBtn = document.getElementById('like-btn');
  var likeCount = document.getElementById('like-count');
  var likes = parseInt(load('likes'), 10);
  if (!(likes >= 0)) likes = 0;
  likeCount.textContent = likes;
  likeBtn.addEventListener('click', function () {
    likes++;
    likeCount.textContent = likes;
    save('likes', String(likes));
  });

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { revealObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Active nav link ---- */
  var links = document.querySelectorAll('.nav nav a');
  var sections = document.querySelectorAll('main section');
  if ('IntersectionObserver' in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { navObs.observe(s); });
  }
})();
