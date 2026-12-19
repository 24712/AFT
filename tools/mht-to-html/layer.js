/*  AFT · hosted MHT to HTML tool page — loader, theme layer, language layer.

    The tool files under versions/ are never edited. index.html keeps only the
    way back, the star line and the downloads; this script:

      1. reads versions/manifest.json and loads its newest entry,
      2. swaps that file's JSZip CDN <script> for the bundled copy and puts the
         document in the frame,
      3. mirrors the page's language and theme into the tool frame, which is a
         plain slot: no control, no chrome and no wrapper of its own inside it,
      4. applies the theme by lifting the version's own
         @media (prefers-color-scheme: dark) block out of its stylesheet and
         re-adding it scoped to html[data-aft-theme="dark"], so a class decides
         the theme on any version that styles dark mode the usual way,
      5. translates the strings it knows and leaves every other string exactly
         as the version wrote it.

    A new version = one file added under versions/ plus one entry added at the
    top of versions/manifest.json. Nothing in this script or in index.html has
    to change. */
(function () {
  'use strict';

  var A = window.AFT_TOOL;
  if (!A) return;

  var root = document.documentElement;
  var frame = document.getElementById('toolFrame');
  var dlWrap = document.getElementById('toolDownloads');

  var state = {
    lang: A.PACKS[root.lang] ? root.lang : 'ar',
    theme: 'light', /* the theme the page's control resolved */
    versions: []
  };

  function t(k, v) { return A.t(k, v); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var ICON_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>';

  /* ---------- the wrapper's own chrome ---------- */

  function renderDownloads() {
    var latest = state.versions[0];
    if (!latest || !dlWrap) return;
    dlWrap.textContent = '';

    var a = document.createElement('a');
    a.className = 'tool-dl-latest';
    a.href = 'versions/' + latest.file;
    a.setAttribute('download', latest.file);
    a.innerHTML = ICON_DL + '<span data-i18n="dlLatest"></span> <small data-i18n="versionItem" data-n="' + latest.version + '"></small>';
    if (latest.tag) {
      var tag = document.createElement('small');
      tag.className = 'tool-dl-tag';
      tag.textContent = ' · ' + latest.tag;
      a.appendChild(tag);
    }
    dlWrap.appendChild(a);

    var earlier = state.versions.slice(1);
    if (!earlier.length) return;

    var details = document.createElement('details');
    details.className = 'tool-dl-more';
    var summary = document.createElement('summary');
    summary.setAttribute('data-i18n', 'versionsSummary');
    summary.setAttribute('data-n', String(earlier.length));
    details.appendChild(summary);

    var panel = document.createElement('div');
    panel.className = 'tool-dl-panel';
    var note = document.createElement('p');
    note.className = 'tool-dl-note';
    note.setAttribute('data-i18n', 'versionsNote');
    panel.appendChild(note);

    var ol = document.createElement('ol');
    ol.className = 'tool-dl-list';
    earlier.forEach(function (v) {
      var li = document.createElement('li');
      var link = document.createElement('a');
      link.href = 'versions/' + v.file;
      link.setAttribute('download', v.file);
      var name = document.createElement('span');
      name.setAttribute('data-i18n', 'versionItem');
      name.setAttribute('data-n', String(v.version));
      link.appendChild(name);
      if (v.tag) {
        var span = document.createElement('span');
        span.className = 'tool-dl-tag';
        span.textContent = v.tag;
        link.appendChild(span);
      }
      li.appendChild(link);
      ol.appendChild(li);
    });
    panel.appendChild(ol);
    details.appendChild(panel);
    dlWrap.appendChild(details);
  }

  /* ---------- theme ---------- */

  /* The theme control is the page's own, in its header, and it owns the state.
     This only mirrors the theme it resolved into the tool document, and keeps
     following it while the page is open. */
  function syncTheme() {
    state.theme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var doc = frame && frame.contentDocument;
    if (doc) applyTheme(doc);
  }

  /* ---------- language ---------- */

  function setLang(lang, persist) {
    if (!A.PACKS[lang]) return;
    state.lang = lang;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (persist) store('aft-language', lang);
    A.apply();
    var sel = document.getElementById('languageSelect');
    if (sel && sel.value !== lang) sel.value = lang;
    if (frame) frame.title = t('h1');
    var doc = frame && frame.contentDocument;
    if (doc) applyLanguage(doc);
  }

  /* ---------- theme layer for the tool document ---------- */

  var DARK_AT = /@media[^{]*prefers-color-scheme\s*:\s*dark[^{]*\{/gi;

  function extractDark(css) {
    var dark = '', rest = '', pos = 0, m;
    DARK_AT.lastIndex = 0;
    while ((m = DARK_AT.exec(css))) {
      var open = m.index + m[0].length - 1;
      var depth = 0, i = open;
      for (; i < css.length; i++) {
        var c = css.charAt(i);
        if (c === '{') depth++;
        else if (c === '}') { depth--; if (depth === 0) break; }
      }
      rest += css.slice(pos, m.index);
      dark += css.slice(open + 1, i);
      pos = i + 1;
      DARK_AT.lastIndex = pos;
    }
    rest += css.slice(pos);
    return { rest: rest, dark: dark };
  }

  function splitRules(css) {
    var out = [], i = 0;
    while (i < css.length) {
      var open = css.indexOf('{', i);
      if (open < 0) break;
      var sel = css.slice(i, open).trim();
      var depth = 0, j = open;
      for (; j < css.length; j++) {
        var c = css.charAt(j);
        if (c === '{') depth++;
        else if (c === '}') { depth--; if (depth === 0) break; }
      }
      out.push({ sel: sel, body: css.slice(open + 1, j) });
      i = j + 1;
    }
    return out;
  }

  function scopeDark(css) {
    return splitRules(css).map(function (r) {
      if (!r.sel || r.sel.charAt(0) === '@') return r.sel + '{' + r.body + '}';
      return 'html[data-aft-theme="dark"] :is(' + r.sel + '){' + r.body + '}';
    }).join('\n');
  }

  var FALLBACK_DARK = [
    'html[data-aft-theme="dark"] body{background:#0f172a;color:#e2e8f0}',
    'html[data-aft-theme="dark"] input,html[data-aft-theme="dark"] select,html[data-aft-theme="dark"] textarea{background:#0f172a;color:#e2e8f0;border-color:#475569}',
    'html[data-aft-theme="dark"] button{background:#2563eb;color:#fff}'
  ].join('\n');

  var LAYER_CSS = [
    ':root{--aft-fg:#1f2933;--aft-muted:#64748b;--aft-panel:#fff;--aft-line:#cbd5e1;--aft-accent:#0066cc}',
    'html[data-aft-theme="dark"]{--aft-fg:#e2e8f0;--aft-muted:#94a3b8;--aft-panel:#0f172a;--aft-line:#475569;--aft-accent:#60a5fa}',
    'body{display:flex;flex-direction:column;min-height:100vh}',
    '.aft-card{margin-block:auto}',
    '.aft-filewrap{position:relative}',
    '.aft-filewrap>input[type=file]{position:absolute;inset:0;width:100%;height:100%;padding:0;opacity:0;cursor:pointer;z-index:2}',
    '.aft-filebox{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;font-size:15px;text-align:center;border:1.5px dashed var(--aft-line);border-radius:10px;background:var(--aft-panel);color:var(--aft-muted)}',
    '.aft-filewrap>input[type=file]:focus-visible+.aft-filebox{outline:2px solid var(--aft-accent);outline-offset:2px}',
    /* Optional dark polish for the pieces a version's own dark block tends to
       leave out. It only lands where those element/class names exist. */
    'html[data-aft-theme="dark"] button:disabled{background:#334155;color:#94a3b8}',
    'html[data-aft-theme="dark"] .status.info{background:#172554;color:#bfdbfe;border-color:#1e40af}',
    'html[data-aft-theme="dark"] .status.ok{background:#052e2b;color:#a7f3d0;border-color:#065f46}',
    'html[data-aft-theme="dark"] .status.err{background:#3f1d1d;color:#fecaca;border-color:#991b1b}'
  ].join('\n');

  function applyTheme(doc) {
    var de = doc.documentElement;
    if (!de) return;
    if (!doc.__aftTheme) {
      var dark = '';
      Array.prototype.forEach.call(doc.querySelectorAll('style'), function (el) {
        var css = el.textContent || '';
        if (css.indexOf('prefers-color-scheme') < 0) return;
        var parts = extractDark(css);
        if (parts.dark) { el.textContent = parts.rest; dark += parts.dark; }
      });
      var sheet = doc.createElement('style');
      sheet.id = 'aft-layer-css';
      sheet.textContent = (dark ? scopeDark(dark) : FALLBACK_DARK) + '\n' + LAYER_CSS;
      (doc.head || de).appendChild(sheet);
      doc.__aftTheme = true;
    }
    de.setAttribute('data-aft-theme', state.theme);
    de.setAttribute('data-aft-theme-pref', root.getAttribute('data-theme-pref') || 'auto');
    de.style.colorScheme = state.theme;
  }

  /* ---------- language layer for the tool document ---------- */

  var SRC_KEY = {};
  A.TOOL_KEYS.forEach(function (k) { if (A.PACKS.ar[k]) SRC_KEY[A.PACKS.ar[k]] = k; });
  if (A.SOURCE_ALIASES) Object.keys(A.SOURCE_ALIASES).forEach(function (k) {
    A.SOURCE_ALIASES[k].forEach(function (s) { SRC_KEY[s] = k; });
  });

  function valueFor(key) {
    var p = A.PACKS[state.lang] || A.PACKS.ar;
    return p && p[key] != null ? p[key] : null;
  }

  function translateText(doc) {
    var walker = doc.createTreeWalker(doc.documentElement, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || parent.closest('.aft-filebox, script, style')) continue;
      if (!node.__aftSrc) {
        var raw = node.nodeValue;
        var key = SRC_KEY[raw.trim()];
        if (!key) continue;
        node.__aftSrc = raw;
        node.__aftKey = key;
      }
      var v = valueFor(node.__aftKey);
      node.nodeValue = v == null ? node.__aftSrc : node.__aftSrc.replace(node.__aftSrc.trim(), v);
    }
    Array.prototype.forEach.call(doc.querySelectorAll('[title],[placeholder],[aria-label]'), function (el) {
      ['title', 'placeholder', 'aria-label'].forEach(function (attr) {
        var cur = el.getAttribute(attr);
        if (!cur) return;
        var storeKey = '__aft_' + attr.replace('-', '_');
        if (!el[storeKey]) {
          var key = SRC_KEY[cur.trim()];
          if (!key) return;
          el[storeKey] = cur;
          el[storeKey + '_key'] = key;
        }
        var v = valueFor(el[storeKey + '_key']);
        el.setAttribute(attr, v == null ? el[storeKey] : v);
      });
    });
  }

  /* The tool reports progress in Arabic prose. Translate the sentences we know
     and leave anything else exactly as written. */
  function translateStatus(doc) {
    if (state.lang === 'ar') return;
    Array.prototype.forEach.call(doc.querySelectorAll('#status, .status'), function (el) {
      var walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        if (!node.__aftAr) node.__aftAr = node.nodeValue;
        var out = A.tStatus(node.__aftAr);
        if (node.nodeValue !== out) node.nodeValue = out;
      }
    });
  }

  function applyLanguage(doc) {
    doc.documentElement.lang = state.lang;
    doc.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    translateText(doc);
    translateStatus(doc);
    if (doc.__aftFileUpdate) doc.__aftFileUpdate();
  }

  /* ---------- controls inside the tool frame ---------- */

  /* Put the controls inside the tool's own card, in a header row above the
     title, so they read as part of the tool. The card is found by walking up
     from the form controls to their top-level container, so it works without
     knowing the version's class names; if the version has no card, they go at
     the top of the body. */
  function findCard(doc) {
    var anchor = doc.querySelector('input[type=file]') || doc.querySelector('select') || doc.querySelector('button');
    if (!anchor) return doc.body;
    var el = anchor;
    while (el && el.parentElement && el.parentElement !== doc.body) el = el.parentElement;
    return el && el !== doc.body ? el : doc.body;
  }

  /* The tool document is a plain slot: nothing is added to it except the card
     class the page uses to centre it. */
  function markCard(doc) {
    var card = findCard(doc);
    if (card !== doc.body) card.classList.add('aft-card');
  }

  /* The native file input's own button text is drawn by the browser in the
     browser's language. Put a translated box under it; the input stays on top
     and keeps the click, the keyboard focus and the chosen files. */
  function wireFileInput(doc) {
    var input = doc.querySelector('input[type=file]');
    if (!input || input.closest('.aft-filewrap')) return;
    var wrap = doc.createElement('div');
    wrap.className = 'aft-filewrap';
    var box = doc.createElement('div');
    box.className = 'aft-filebox';
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    wrap.appendChild(box);
    doc.__aftFileUpdate = function () {
      var n = input.files ? input.files.length : 0;
      box.textContent = n ? t('fileChosen', { n: n }) : t('fileButton');
    };
    input.addEventListener('change', doc.__aftFileUpdate);
    doc.__aftFileUpdate();
  }

  function observeStatus(doc) {
    var el = doc.getElementById('status') || doc.querySelector('.status');
    if (!el || el.__aftWatched) return;
    el.__aftWatched = true;
    var busy = false;
    var obs = new MutationObserver(function () {
      if (busy) return;
      busy = true;
      translateStatus(doc);
      obs.takeRecords();
      busy = false;
    });
    obs.observe(el, { childList: true, characterData: true, subtree: true });
  }

  function attach() {
    var doc = frame && frame.contentDocument;
    if (!doc || !doc.documentElement || doc.__aftAttached) return;
    doc.__aftAttached = true;
    applyTheme(doc);
    applyLanguage(doc);
    markCard(doc);
    wireFileInput(doc);
    observeStatus(doc);
  }

  /* ---------- load the newest version ---------- */

  function loadTool(entry) {
    if (!frame || !entry) return;
    frame.addEventListener('load', attach);
    frame.title = t('h1');
    fetch('versions/' + entry.file, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (html) {
        /* the only substitution: the version's JSZip CDN reference points at
           the copy bundled with the site instead. Nothing else is touched. */
        html = html.replace(/<script[^>]*src=["'][^"']*jszip[^"']*["'][^>]*>\s*<\/script>/i,
          '<script src="vendor/jszip.min.js"><\/script>');
        frame.srcdoc = html;
      })
      .catch(function () {
        /* offline or a fetch the browser refused: let the frame load the file
           the normal way instead. */
        frame.srcdoc = '';
        frame.src = 'versions/' + entry.file;
      });
  }

  /* ---------- start ---------- */

  syncTheme();

  var langSelect = document.getElementById('languageSelect');
  if (langSelect) {
    langSelect.value = state.lang;
    langSelect.addEventListener('change', function () { setLang(langSelect.value, true); });
  }
  if (window.MutationObserver) {
    new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  }

  A.apply();
  if (frame) frame.title = t('h1');

  fetch('versions/manifest.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (list) {
      state.versions = (Array.isArray(list) ? list : [])
        .filter(function (v) { return v && v.file; })
        .sort(function (a, b) { return (b.version || 0) - (a.version || 0); });
      if (!state.versions.length) throw new Error('empty manifest');
      renderDownloads();
      A.apply();
      loadTool(state.versions[0]);
    })
    .catch(function () {
      if (dlWrap) dlWrap.textContent = '';
    });

  window.addEventListener('storage', function (e) {
    if (e.key === 'aft-language' && e.newValue && A.PACKS[e.newValue] && e.newValue !== state.lang) {
      setLang(e.newValue, false);
    }
    if (e.key === 'aft-theme') syncTheme();
  });
})();
