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

  /* ---- Guestbook (Supabase REST API; the publishable key is meant to be public) ---- */
  var SB_URL = 'https://aywshixvddunvbulcpfk.supabase.co';
  var SB_KEY = 'sb_publishable_TBBUVsnBzz3oKKnPGHGFmA_ZoOPyAyj';
  var gbForm = document.getElementById('gb-form');
  var gbList = document.getElementById('gb-list');
  var gbStatus = document.getElementById('gb-status');
  var gbSubmit = document.getElementById('gb-submit');
  var gbMsgs = {
    de: { loadErr: 'Einträge konnten nicht geladen werden.', sendErr: 'Senden fehlgeschlagen. Bitte später erneut versuchen.', ok: 'Danke für deinen Eintrag!', empty: 'Noch keine Einträge. Sei der Erste!' },
    en: { loadErr: 'Could not load entries.', sendErr: 'Sending failed. Please try again later.', ok: 'Thanks for your entry!', empty: 'No entries yet. Be the first!' }
  };

  function renderEntries(entries) {
    gbList.textContent = '';
    if (!entries.length) {
      var li = document.createElement('li');
      li.className = 'gb-text';
      li.textContent = gbMsgs[lang].empty;
      gbList.appendChild(li);
      return;
    }
    entries.forEach(function (e) {
      var li = document.createElement('li');
      li.className = 'gb-entry';
      var meta = document.createElement('div');
      meta.className = 'gb-meta';
      var name = document.createElement('span');
      name.className = 'gb-name';
      name.textContent = e.name;
      var date = document.createElement('span');
      date.textContent = ' · ' + new Date(e.created_at).toLocaleDateString(lang);
      meta.appendChild(name);
      meta.appendChild(date);
      var text = document.createElement('p');
      text.className = 'gb-text';
      text.textContent = e.message;
      li.appendChild(meta);
      li.appendChild(text);
      gbList.appendChild(li);
    });
  }

  function loadEntries() {
    fetch(SB_URL + '/rest/v1/guestbook?select=name,message,created_at&order=created_at.desc&limit=100', {
      headers: { apikey: SB_KEY }
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(renderEntries).catch(function () {
      gbStatus.textContent = gbMsgs[lang].loadErr;
    });
  }

  gbForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = document.getElementById('gb-name').value.trim();
    var message = document.getElementById('gb-message').value.trim();
    if (!name || !message) return;
    gbSubmit.disabled = true;
    gbStatus.textContent = '';
    fetch(SB_URL + '/rest/v1/guestbook', {
      method: 'POST',
      headers: { apikey: SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ name: name, message: message })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      gbForm.reset();
      gbStatus.textContent = gbMsgs[lang].ok;
      loadEntries();
    }).catch(function () {
      gbStatus.textContent = gbMsgs[lang].sendErr;
    }).then(function () {
      gbSubmit.disabled = false;
    });
  });
  loadEntries();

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
