/* Copy buttons, QWERTY/AZERTY tabs and the mobile menu. The site reads fine without this file. */
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('ready'); }); });

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pre = btn.parentElement.querySelector('pre');
      var text = pre.innerText.replace(/\n$/, '');
      var done = function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { /* leave the label as it is */ }
        document.body.removeChild(ta);
      }
    });
  });

  var store = function (key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage may be blocked */ }
  };
  var read = function (key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  };
  var applyPalette = function (value) {
    var p = value === 'auto'
      ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dracula')
      : value;
    root.setAttribute('data-palette', p || 'dracula');
  };
  var applyAccent = function (value) {
    if (value && value !== 'default') { root.setAttribute('data-accent', value); } else { root.removeAttribute('data-accent'); }
  };
  var paletteSel = document.querySelector('#pref-palette');
  var accentSel = document.querySelector('#pref-accent');
  if (paletteSel) {
    paletteSel.value = read('ohmychadwm-palette') || 'dracula';
    paletteSel.addEventListener('change', function () {
      store('ohmychadwm-palette', paletteSel.value);
      applyPalette(paletteSel.value);
    });
  }
  if (accentSel) {
    accentSel.value = read('ohmychadwm-accent') || 'default';
    accentSel.addEventListener('change', function () {
      store('ohmychadwm-accent', accentSel.value);
      applyAccent(accentSel.value);
    });
  }

  var tabs = document.querySelectorAll('.tab-btn');
  if (tabs.length) {
    var show = function (id) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.tab === id)); });
      document.querySelectorAll('.tab-panel').forEach(function (p) { p.hidden = p.id !== id; });
      try { localStorage.setItem('ohmychadwm-layout', id); } catch (e) { /* storage may be blocked */ }
    };
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.dataset.tab); }); });
    var saved = null;
    try { saved = localStorage.getItem('ohmychadwm-layout'); } catch (e) { /* ignore */ }
    show(saved === 'panel-azerty' ? 'panel-azerty' : 'panel-qwerty');
  }

  var btn = document.querySelector('.menu-btn');
  var side = document.querySelector('.sidebar');
  if (btn && side) {
    btn.addEventListener('click', function () {
      var open = side.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    side.addEventListener('click', function (e) {
      if (e.target.closest('a')) { side.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }
  var current = document.querySelector('.sidebar [aria-current="page"]');
  if (current && side && current.offsetTop > side.clientHeight - 120) { side.scrollTop = current.offsetTop - 120; }

  // Lightbox: click an image to zoom, left/right arrows move between the images of the page, Esc closes.
  var shots = Array.prototype.slice.call(document.querySelectorAll('.content figure img'));
  if (shots.length) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Image viewer');
    box.innerHTML = '<button type="button" class="lb-close" aria-label="Close">&times;</button>' +
      '<button type="button" class="lb-prev" aria-label="Previous image">&#8249;</button>' +
      '<img alt="">' +
      '<div class="lb-caption"></div><div class="lb-count"></div>' +
      '<button type="button" class="lb-next" aria-label="Next image">&#8250;</button>';
    document.body.appendChild(box);
    var big = box.querySelector('img');
    var cap = box.querySelector('.lb-caption');
    var count = box.querySelector('.lb-count');
    var idx = 0;
    var lastFocus = null;

    var render = function () {
      var shot = shots[idx];
      var fc = shot.parentElement.querySelector('figcaption');
      big.src = shot.currentSrc || shot.src;
      big.alt = shot.alt;
      cap.textContent = fc ? fc.textContent : shot.alt;
      count.textContent = (idx + 1) + ' / ' + shots.length;
      box.querySelector('.lb-prev').style.display = shots.length > 1 ? '' : 'none';
      box.querySelector('.lb-next').style.display = shots.length > 1 ? '' : 'none';
    };
    var open = function (i) {
      idx = i;
      lastFocus = document.activeElement;
      render();
      box.classList.add('open');
      box.querySelector('.lb-close').focus();
    };
    var close = function () {
      box.classList.remove('open');
      if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
    };
    var step = function (d) {
      idx = (idx + d + shots.length) % shots.length;
      render();
    };

    shots.forEach(function (img, i) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.addEventListener('click', function () { open(i); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
      });
    });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
    box.querySelector('.lb-next').addEventListener('click', function () { step(1); });
    big.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) { close(); } });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('open')) { return; }
      if (e.key === 'Escape') { close(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
  }
})();

/* Search: reads window.SEARCH_INDEX (js/search-index.js) and lists matching sections in the sidebar. */
(function () {
  var input = document.getElementById('site-search');
  var list = document.getElementById('search-results');
  var status = document.getElementById('search-status');
  var nav = document.getElementById('lessons');
  var data = window.SEARCH_INDEX;
  if (!input || !list || !nav || !data) { return; }
  var prepared = data.map(function (e) {
    var norm = function (s) { return ' ' + s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); };
    return { e: e, h: e.h.toLowerCase(), p: e.p.toLowerCase(), t: e.t.toLowerCase(), nh: norm(e.h), nt: norm(e.t) };
  });
  var esc = function (s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  };
  var snippet = function (text, word) {
    var i = text.toLowerCase().indexOf(word);
    if (i < 0) { return text.slice(0, 90); }
    var start = Math.max(0, i - 35);
    return (start ? '... ' : '') + text.slice(start, start + 110) + (start + 110 < text.length ? ' ...' : '');
  };
  var starts = function (hay, re) { return re.test(hay); };
  var search = function (q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    var res = words.map(function (w) {
      return new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    });
    var phrase = ' ' + q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    var out = [];
    prepared.forEach(function (x) {
      var score = 0;
      for (var i = 0; i < res.length; i++) {
        var hitH = starts(x.h, res[i]), hitP = starts(x.p, res[i]), hitT = starts(x.t, res[i]);
        if (!hitH && !hitP && !hitT) { return; }
        score += (hitH ? 10 : 0) + (hitP ? 3 : 0) + (hitT ? 1 : 0);
      }
      if (phrase.length > 1 && (x.nh.indexOf(phrase) >= 0)) { score += 30; }
      else if (phrase.length > 1 && (x.nt.indexOf(phrase) >= 0)) { score += 20; }
      out.push({ x: x, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    var seen = {};
    out = out.filter(function (r) {
      var key = r.x.e.p + '|' + r.x.e.h;
      if (seen[key]) { return false; }
      seen[key] = true;
      return true;
    });
    return out.slice(0, 8);
  };
  var render = function () {
    var q = input.value.trim();
    if (q.length < 2) {
      list.hidden = true; list.innerHTML = ''; nav.classList.remove('searching'); status.textContent = '';
      return;
    }
    var res = search(q);
    var first = q.toLowerCase().split(/\s+/)[0];
    nav.classList.add('searching');
    list.hidden = false;
    list.innerHTML = res.length ? res.map(function (r) {
      var e = r.x.e;
      return '<li><a href="' + e.u + '"><span class="sr-h">' + esc(e.h || e.p) + '</span>' +
        '<span class="sr-p">' + esc(e.p) + '</span>' +
        '<span class="sr-t">' + esc(snippet(e.t, first)) + '</span></a></li>';
    }).join('') : '<li class="sr-none">No results for "' + esc(q) + '".</li>';
    status.textContent = res.length + (res.length === 1 ? ' result' : ' results');
  };
  var clear = function () { input.value = ''; render(); };
  input.addEventListener('input', render);
  input.addEventListener('keydown', function (e) {
    var links = list.querySelectorAll('a');
    if (e.key === 'Escape') { clear(); }
    else if (e.key === 'ArrowDown' && links.length) { e.preventDefault(); links[0].focus(); }
    else if (e.key === 'Enter' && links.length) { window.location.href = links[0].getAttribute('href'); }
  });
  list.addEventListener('keydown', function (e) {
    var links = Array.prototype.slice.call(list.querySelectorAll('a'));
    var i = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (i > 0) { links[i - 1].focus(); } else { input.focus(); } }
    else if (e.key === 'Escape') { clear(); input.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    var typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      nav.classList.add('open');
      input.focus();
    }
  });
})();

/* Accessibility menu: larger text and high contrast, saved in localStorage. */
(function () {
  var btn = document.querySelector('[data-a11y-menu]');
  var menu = document.getElementById('a11y-menu');
  if (!btn || !menu) { return; }
  var MAP = { large: 'a11y-large', contrast: 'a11y-contrast' };
  var root = document.documentElement;
  var sync = function () {
    menu.querySelectorAll('[data-a11y-toggle]').forEach(function (b) {
      var on = root.classList.contains(MAP[b.dataset.a11yToggle]);
      b.setAttribute('aria-pressed', String(on));
      b.querySelector('.state').textContent = on ? 'On' : 'Off';
    });
  };
  var setOpen = function (open) {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };
  sync();
  btn.addEventListener('click', function () { setOpen(menu.hidden); });
  menu.addEventListener('click', function (e) {
    var t = e.target.closest('[data-a11y-toggle]');
    if (!t) { return; }
    var cls = MAP[t.dataset.a11yToggle];
    var on = root.classList.toggle(cls);
    try { localStorage.setItem('ohmychadwm-' + cls, on ? '1' : '0'); } catch (err) { /* private mode */ }
    sync();
  });
  document.addEventListener('click', function (e) {
    if (!menu.hidden && !e.target.closest('.a11y')) { setOpen(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) { setOpen(false); btn.focus(); }
  });
})();
