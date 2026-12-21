(function () {
  'use strict';

  // Supabase: the publishable key is meant to be public. Access is limited by database rules.
  var SB_URL = 'https://aywshixvddunvbulcpfk.supabase.co';
  var SB_KEY = 'sb_publishable_TBBUVsnBzz3oKKnPGHGFmA_ZoOPyAyj';

  var recipes = window.RECIPES || [];
  var app = document.getElementById('app');
  var searchInput = document.getElementById('search');
  var searchForm = document.getElementById('search-form');
  var query = '';

  /* ---- DOM helper: only textContent, never innerHTML ---- */
  function el(tag, props, children) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (k === 'text') node.textContent = props[k];
        else if (k === 'class') node.className = props[k];
        else node.setAttribute(k, props[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function starText(n) {
    n = Math.max(0, Math.min(5, Math.round(n)));
    return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
  }

  /* ---- Search ---- */
  function matches(r, q) {
    var hay = [r.title, r.description].concat(r.ingredients).join(' ').toLowerCase();
    return q.split(/\s+/).every(function (word) { return hay.indexOf(word) !== -1; });
  }

  searchForm.addEventListener('submit', function (e) { e.preventDefault(); });
  searchInput.addEventListener('input', function () {
    query = searchInput.value.trim().toLowerCase();
    if (location.hash !== '' && location.hash !== '#/') {
      location.hash = '#/'; // hashchange renders the filtered overview
    } else {
      renderHome();
    }
  });

  /* ---- Overview ---- */
  function renderHome() {
    var list = query ? recipes.filter(function (r) { return matches(r, query); }) : recipes;
    app.textContent = '';
    app.appendChild(el('h1', { text: query ? 'Suchergebnisse' : 'Kuchenrezepte' }));
    app.appendChild(el('p', {
      class: 'lead',
      text: query
        ? list.length + (list.length === 1 ? ' Rezept' : ' Rezepte') + ' für „' + searchInput.value.trim() + '“'
        : 'Such dir einen Kuchen aus und leg los.'
    }));
    if (!list.length) {
      app.appendChild(el('p', { class: 'notice', text: 'Nichts gefunden. Probier ein anderes Wort, z. B. „Schoko“ oder „Mehl“.' }));
      return;
    }
    var ul = el('ul', { class: 'cards' });
    list.forEach(function (r) {
      var card = el('a', { class: 'card', href: '#/rezept/' + r.id }, [
        el('div', { class: 'card-art', style: 'background:' + r.color, 'aria-hidden': 'true', text: r.emoji }),
        el('div', { class: 'card-body' }, [
          el('h2', { text: r.title }),
          el('p', { text: r.description }),
          el('span', { class: 'badge', text: '⏱ ' + r.time })
        ])
      ]);
      ul.appendChild(el('li', null, [card]));
    });
    app.appendChild(ul);
  }

  /* ---- Recipe page ---- */
  function renderRecipe(r) {
    app.textContent = '';
    app.appendChild(el('a', { class: 'back', href: '#/', text: '← Alle Rezepte' }));

    var hero = el('div', { class: 'recipe-hero', style: 'background:' + r.color }, [
      el('span', { class: 'emoji', 'aria-hidden': 'true', text: r.emoji }),
      el('div', null, [
        el('h1', { text: r.title }),
        el('p', { class: 'lead', style: 'margin:0', text: r.description }),
        el('div', { class: 'meta' }, [
          el('span', { class: 'badge', text: '⏱ ' + r.time }),
          el('span', { class: 'badge', text: '🍽 ' + r.servings })
        ])
      ])
    ]);
    app.appendChild(hero);

    var ing = el('ul', { class: 'ingredients' });
    r.ingredients.forEach(function (t) { ing.appendChild(el('li', { text: t })); });
    var steps = el('ol', { class: 'steps' });
    r.steps.forEach(function (t) { steps.appendChild(el('li', { text: t })); });
    app.appendChild(el('div', { class: 'recipe-cols' }, [
      el('section', null, [el('h2', { text: 'Zutaten' }), ing]),
      el('section', null, [el('h2', { text: 'Zubereitung' }), steps])
    ]));

    app.appendChild(buildRatings(r));
  }

  /* ---- Ratings ---- */
  function buildRatings(r) {
    var summary = el('div', { class: 'rating-sum' });
    var list = el('ul', { class: 'rating-list' });
    var status = el('p', { class: 'status', role: 'status' });

    function renderList(items) {
      summary.textContent = '';
      list.textContent = '';
      if (!items.length) {
        summary.appendChild(el('span', { text: 'Noch keine Bewertungen. Sei der Erste!' }));
        return;
      }
      var avg = items.reduce(function (s, i) { return s + i.stars; }, 0) / items.length;
      summary.appendChild(el('span', { class: 'stars', role: 'img', 'aria-label': avg.toFixed(1) + ' von 5 Sternen', text: starText(avg) }));
      summary.appendChild(el('span', { text: avg.toFixed(1).replace('.', ',') + ' von 5 (' + items.length + (items.length === 1 ? ' Bewertung)' : ' Bewertungen)') }));
      items.forEach(function (i) {
        list.appendChild(el('li', { class: 'rating' }, [
          el('div', { class: 'rating-head' }, [
            el('span', { class: 'rating-name', text: i.name }),
            el('span', { class: 'stars', role: 'img', 'aria-label': i.stars + ' von 5 Sternen', text: starText(i.stars) }),
            el('span', { class: 'rating-date', text: new Date(i.created_at).toLocaleDateString('de-DE') })
          ]),
          el('p', { class: 'rating-text', text: i.comment })
        ]));
      });
    }

    function load() {
      fetch(SB_URL + '/rest/v1/ratings?recipe_id=eq.' + encodeURIComponent(r.id) +
        '&select=name,stars,comment,created_at&order=created_at.desc&limit=200', {
        headers: { apikey: SB_KEY }
      }).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      }).then(function (items) {
        if (currentId() === r.id) renderList(items); // ignore late answers after navigating away
      }).catch(function () {
        summary.textContent = 'Bewertungen konnten nicht geladen werden.';
      });
    }

    // Form
    var nameInput = el('input', { type: 'text', id: 'rt-name', maxlength: '50', required: '', autocomplete: 'off' });
    var textInput = el('textarea', { id: 'rt-text', maxlength: '500', rows: '3', required: '' });
    var pick = el('div', { class: 'star-pick' });
    for (var s = 1; s <= 5; s++) {
      var radio = el('input', { type: 'radio', name: 'stars', value: String(s), required: '' });
      pick.appendChild(el('label', null, [radio, el('span', { text: s + ' ★' })]));
    }
    var submit = el('button', { class: 'btn', type: 'submit', text: 'Bewertung abschicken' });
    var form = el('form', { class: 'form' }, [
      el('h3', { text: 'Deine Bewertung' }),
      el('label', { for: 'rt-name', text: 'Name' }),
      nameInput,
      el('fieldset', null, [el('legend', { text: 'Sterne' }), pick]),
      el('label', { for: 'rt-text', text: 'Kommentar' }),
      textInput,
      submit,
      status
    ]);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var checked = form.querySelector('input[name="stars"]:checked');
      var name = nameInput.value.trim();
      var comment = textInput.value.trim();
      if (!checked || !name || !comment) return;
      submit.disabled = true;
      status.textContent = '';
      fetch(SB_URL + '/rest/v1/ratings', {
        method: 'POST',
        headers: { apikey: SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ recipe_id: r.id, name: name, stars: parseInt(checked.value, 10), comment: comment })
      }).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = 'Danke für deine Bewertung!';
        load();
      }).catch(function () {
        status.textContent = 'Senden fehlgeschlagen. Bitte versuche es später noch einmal.';
      }).then(function () {
        submit.disabled = false;
      });
    });

    load();
    return el('section', null, [el('h2', { text: 'Bewertungen' }), summary, list, form]);
  }

  /* ---- Router ---- */
  function currentId() {
    var m = /^#\/rezept\/([^/]+)$/.exec(location.hash);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function route() {
    var id = currentId();
    if (id === null) {
      if (!query) searchInput.value = '';
      renderHome();
    } else {
      var r = recipes.filter(function (x) { return x.id === id; })[0];
      if (r) {
        renderRecipe(r);
      } else {
        app.textContent = '';
        app.appendChild(el('p', { class: 'notice', text: 'Dieses Rezept gibt es nicht.' }));
        app.appendChild(el('a', { href: '#/', text: '← Alle Rezepte' }));
      }
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
