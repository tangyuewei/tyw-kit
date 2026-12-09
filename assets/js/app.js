(function () {
  'use strict';
  const T = window.TywKit, U = T.ui;
  const tr = (key, fallback) => T.i18n.t(key, fallback);
  const $ = s => document.querySelector(s);
  const hero = $('#hero'), spotlight = $('#spotlight'), roleEntry = $('#roleEntry'), browse = $('#browse'), tv = $('#toolview'), mount = $('#tvMount');
  const grid = $('#grid'), legacyGrid = $('#legacyGrid'), filters = $('#filters'), search = $('#search');
  const legacyFold = $('#legacyFold'), legacyToggle = $('#legacyToggle'), legacyBody = $('#legacyBody');
  const reduce = () => T.reduceMotion();
  let activeCat = 'ai';
  let activeMode = 'ai'; // 'ai' | 'legacy'
  const catKeys = ['ai', 'frontend', 'backend', 'ops', 'format', 'text', 'gen', 'ref'];
  const sceneCats = ['frontend', 'backend', 'ops'];
  const generalCats = ['format', 'text', 'gen', 'ref'];
  const roleEntries = [
    { cat: 'frontend', icon: 'FE', descKey: 'ui.roleFrontend' },
    { cat: 'backend', icon: 'BE', descKey: 'ui.roleBackend' },
    { cat: 'ops', icon: 'OP', descKey: 'ui.roleOps' }
  ];

  /* ---------- theme (persisted) ---------- */
  try {
    const saved = localStorage.getItem('tywkit-theme') || 'dark';
    document.documentElement.dataset.theme = saved;
  } catch (e) { /* storage unavailable */ }
  $('#themeBtn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('tywkit-theme', next); } catch (e) { /* noop */ }
  });

  /* ---------- language：切换后 reload，所有静态与注册文案按新语言重建 ---------- */
  const langBtn = $('#langBtn');
  if (langBtn) {
    langBtn.textContent = T.i18n.lang === 'zh' ? 'EN' : '中';
    langBtn.setAttribute('aria-label', tr('ui.toggleLang', '中英文切换'));
    langBtn.onclick = () => T.i18n.toggle();
  }
  const ariaMap = [
    ['#paletteBtn', 'ui.searchTitle', '搜索 (⌘K)'],
    ['#themeBtn', 'ui.themeTitle', '切换主题'],
    ['#tvBack', 'ui.backHome', '返回首页']
  ];

  // 旧 Maven 独立工具路由保留为别名，打开后直达合并工具的对应场景。
  const TOOL_ALIASES = {
    'maven-command-builder': ['maven-toolkit', 'command'],
    'maven-mirror-config': ['maven-toolkit', 'mirror'],
    'maven-install-jar': ['maven-toolkit', 'jar'],
    'maven-dependency-tree': ['maven-toolkit', 'tree']
  };
  ariaMap.forEach(([sel, key, fallback]) => {
    const el = $(sel);
    if (el) el.setAttribute('aria-label', tr(key, fallback));
  });

  /* ---------- 模式 Tab / chips / cards ---------- */
  function renderModeTabs() {
    const box = $('#modeTabs');
    if (!box) return;
    Array.from(box.querySelectorAll('.mode-tab')).forEach(btn => {
      const on = btn.dataset.mode === activeMode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
    });
  }

  function setMode(mode, animate) {
    setCategory(mode === 'ai' ? 'ai' : 'all', animate);
  }

  function renderFilters() {
    filters.replaceChildren();
    const searching = !!search.value.trim();
    function chip(k, label, extra) {
      const on = searching ? k === 'all' : activeCat === k;
      const b = U.dom('button', 'chip' + (extra ? ' ' + extra : '') + (on ? ' on' : ''), label);
      b.type = 'button';
      b.dataset.cat = k;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.onclick = () => setCategory(k);
      return b;
    }
    function group(label, keys) {
      const wrap = U.dom('span', 'chip-group');
      wrap.appendChild(U.dom('span', 'chip-group-label', label));
      keys.forEach(k => wrap.appendChild(chip(k, T.categories[k].name)));
      return wrap;
    }

    if (searching) {
      // 有关键词时统一切到「全部」，跨 8 类命中
      filters.appendChild(chip('all', tr('ui.all', '全部'), 'chip-all'));
      return;
    }
    if (activeMode === 'ai') {
      filters.appendChild(chip('ai', '✦ ' + T.categories.ai.name, 'chip-ai'));
      return;
    }
    filters.appendChild(chip('all', tr('ui.all', '全部'), 'chip-all'));
    filters.appendChild(group(tr('ui.groupScene', '按工作场景'), sceneCats));
    filters.appendChild(U.dom('span', 'chip-divider'));
    filters.appendChild(group(tr('ui.groupGeneral', '通用工具'), generalCats));
  }

  function renderRoleEntry() {
    const box = $('#roleGrid');
    if (!box) return;
    box.replaceChildren();
    roleEntries.forEach(entry => {
      const cat = T.categories[entry.cat];
      const count = T.tools.filter(t => t.category === entry.cat).length;
      const card = U.dom('button', 'spot-card spot-card-role');
      card.type = 'button';
      card.dataset.cat = entry.cat;
      card.appendChild(U.dom('span', 'spot-ico', entry.icon));
      card.appendChild(U.dom('h3', '', cat.name));
      const summary = tr('ui.roleCard', '{n} 个{cat} · {d}')
        .replace('{n}', count).replace('{cat}', cat.name).replace('{d}', tr(entry.descKey));
      card.appendChild(U.dom('p', '', summary));
      const foot = U.dom('span', 'spot-foot');
      foot.appendChild(document.createTextNode(tr('ui.enter', '进入 ')));
      foot.appendChild(U.dom('i', '', '→'));
      card.appendChild(foot);
      card.onclick = () => {
        setCategory(entry.cat, false);
        if (location.hash && location.hash !== '#/') location.hash = '#/';
        setTimeout(() => browse.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' }), 20);
      };
      box.appendChild(card);
    });
  }

  function syncStats() {
    const counts = {
      ai: T.tools.filter(t => t.category === 'ai').length,
      total: T.tools.length,
      backend: T.tools.filter(t => t.category === 'backend').length,
      local: 100
    };
    document.querySelectorAll('.hero-stats [data-stat]').forEach(el => {
      const v = counts[el.dataset.stat];
      if (v == null) return;
      el.dataset.count = String(v);
      el.textContent = String(v) + (el.dataset.suffix || '');
    });
    const foot = $('#footTools');
    if (foot) foot.textContent = tr('ui.footer', '本地运行 · 隐私优先 · {n} TOOLS / {m} 分类')
      .replace('{n}', T.tools.length).replace('{m}', Object.keys(T.categories).length);
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = tr('ui.metaDesc', '').replace('{n}', T.tools.length);
  }

  function match(t, q) {
    if (!q) return true;
    const hay = [t.name, t.desc, t.id, T.categories[t.category] ? T.categories[t.category].name : ''].concat(t.tags || []).join(' ').toLowerCase();
    return q.toLowerCase().split(/\s+/).every(w => hay.includes(w));
  }

  function makeCard(t, i) {
    const cat = T.categories[t.category] || { name: tr('ui.tool', '工具') };
    const c = U.dom('a', 'card' + (t.category === 'ai' ? ' card-ai' : ''));
    c.href = '#/' + t.id;
    c.dataset.id = t.id;
    c.style.setProperty('--d', (i * 0.025) + 's');
    if (t.category === 'ai') {
      const badge = U.dom('span', 'ai-badge', 'AI');
      badge.title = tr('helper.aiBadgeTitle', 'AI 编程工具');
      c.appendChild(badge);
    }
    const top = U.dom('div', 'card-top');
    top.appendChild(U.dom('span', 'cico', t.icon));
    top.appendChild(U.dom('span', 'ccat', cat.name));
    c.appendChild(top);
    c.appendChild(U.dom('h3', '', t.name));
    c.appendChild(U.dom('p', '', t.desc));
    const foot = U.dom('div', 'card-foot');
    foot.appendChild(U.dom('span', '', (t.tags || []).slice(0, 2).join(' · ')));
    foot.appendChild(U.dom('i', '', '↗'));
    c.appendChild(foot);
    return c;
  }

  function renderCardsTo(target, list) {
    target.replaceChildren();
    list.forEach((t, i) => target.appendChild(makeCard(t, i)));
    return list;
  }

  function visibleList() {
    const q = search.value.trim();
    if (q) return T.tools.filter(t => match(t, q)); // 搜索跨全部 8 类
    if (activeMode === 'ai') return T.tools.filter(t => t.category === 'ai');
    if (activeCat === 'all') return T.tools.filter(t => t.category !== 'ai');
    return T.tools.filter(t => t.category === activeCat);
  }

  function updateLegacy() {
    const q = search.value.trim();
    legacyFold.hidden = !!q || activeCat !== 'ai';
    const count = T.tools.filter(t => t.category !== 'ai').length;
    legacyToggle.firstChild.textContent = tr('ui.legacyFold', '展开 {n} 个传统工具 ').replace('{n}', count);
  }

  function canFlip() {
    return !reduce() && window.innerWidth > 820 && typeof Element.prototype.animate === 'function';
  }

  function setCategory(k, animate) {
    const before = animate !== false && canFlip()
      ? new Map(Array.from(grid.children).map(el => [el.dataset.id, el.getBoundingClientRect()]))
      : null;
    activeCat = k;
    activeMode = k === 'ai' ? 'ai' : 'legacy';
    renderModeTabs();
    renderFilters();
    const list = renderCardsTo(grid, visibleList());
    $('#empty').hidden = list.length > 0;
    if (before) {
      Array.from(grid.children).forEach(el => {
        const a = before.get(el.dataset.id), b = el.getBoundingClientRect();
        if (!a) {
          el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
            { duration: 220, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
          return;
        }
        const dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) el.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }],
          { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    } else if (animate !== false) {
      grid.classList.remove('grid-fade');
      void grid.offsetWidth;
      grid.classList.add('grid-fade');
    }
    updateLegacy();
  }

  search.addEventListener('input', () => setCategory(activeCat));

  legacyToggle.onclick = () => {
    const open = legacyFold.classList.toggle('open');
    legacyToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    legacyBody.setAttribute('aria-hidden', open ? 'false' : 'true');
  };
  legacyBody.setAttribute('aria-hidden', 'true');

  /* ---------- spotlight interaction ---------- */
  const spotCards = Array.from(document.querySelectorAll('.spot-card'));
  if (!reduce() && window.innerWidth > 820) {
    spotCards.forEach(card => {
      let frame = 0;
      card.addEventListener('pointermove', e => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', (px * 100) + '%');
          card.style.setProperty('--my', (py * 100) + '%');
          card.style.setProperty('--ry', ((px - 0.5) * 8) + 'deg');
          card.style.setProperty('--rx', ((0.5 - py) * 8) + 'deg');
        });
      });
      card.addEventListener('pointerleave', () => {
        ['--mx', '--my'].forEach(k => card.style.setProperty(k, '50%'));
        ['--rx', '--ry'].forEach(k => card.style.setProperty(k, '0deg'));
      });
    });
  }

  /* ---------- ripple ---------- */
  document.addEventListener('pointerdown', e => {
    if (reduce()) return;
    const btn = e.target.closest('.btn, .cta, .icon-btn');
    if (!btn || btn.disabled) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const span = document.createElement('i');
    span.className = 'ripple';
    span.style.width = span.style.height = size + 'px';
    span.style.left = (e.clientX - r.left - size / 2) + 'px';
    span.style.top = (e.clientY - r.top - size / 2) + 'px';
    btn.appendChild(span);
    setTimeout(() => span.remove(), 500);
  });

  /* ---------- typewriter ---------- */
  const typer = $('#typer');
  const LINES = [
    tr('ui.type1', 'prompt-forge ready'), tr('ui.type2', 'context packed · 12 files'),
    tr('ui.type3', 'AGENTS.md generated'), tr('ui.type4', 'all local · no upload')
  ];
  if (typer) {
    if (reduce()) typer.textContent = LINES[0];
    else {
      let li = 0, ci = 0;
      function tick() {
        if (hero.hidden) { setTimeout(tick, 400); return; }
        const line = LINES[li];
        if (ci <= line.length) { typer.textContent = line.slice(0, ci++); setTimeout(tick, 42); }
        else setTimeout(() => { typer.textContent = ''; ci = 0; li = (li + 1) % LINES.length; tick(); }, 1900);
      }
      tick();
    }
  }
  setTimeout(() => {
    document.querySelectorAll('[data-count]').forEach(el => U.countUp(el, 600));
  }, reduce() ? 0 : 560);

  /* ---------- palette ---------- */
  const pal = $('#palette'), palInput = $('#palInput'), palList = $('#palList');
  let palIdx = 0, palResults = [], closeTimer = 0;
  function openPal() {
    clearTimeout(closeTimer);
    pal.classList.remove('closing');
    pal.hidden = false;
    palInput.value = '';
    palInput.focus();
    renderPal();
  }
  function closePal() {
    if (pal.hidden) return;
    pal.classList.add('closing');
    closeTimer = setTimeout(() => { pal.hidden = true; pal.classList.remove('closing'); }, reduce() ? 0 : 140);
  }
  function renderPal() {
    const q = palInput.value.trim();
    const all = T.tools.filter(t => match(t, q));
    const order = k => { const i = catKeys.indexOf(k); return i < 0 ? 99 : i; };
    palResults = all.filter(t => t.category === 'ai')
      .concat(all.filter(t => t.category !== 'ai').sort((a, b) => order(a.category) - order(b.category)))
      .slice(0, 12);
    palIdx = 0;
    palList.replaceChildren();
    if (!palResults.length) { palList.appendChild(U.dom('p', 'pal-none', tr('ui.palNone', '无匹配工具'))); return; }
    let group = '';
    palResults.forEach((t, i) => {
      const g = t.category === 'ai' ? T.categories.ai.name : (T.categories[t.category] || { name: tr('ui.otherTool', '其他工具') }).name;
      if (g !== group) {
        group = g;
        palList.appendChild(U.dom('div', 'pal-group', g));
      }
      const a = U.dom('a', 'pal-item' + (i === 0 ? ' on' : ''));
      a.href = '#/' + t.id;
      const ico = U.dom('span', 'pi-ico', t.icon);
      const txt = U.dom('span', 'pi-txt');
      txt.appendChild(U.dom('b', '', t.name));
      txt.appendChild(U.dom('small', '', t.desc));
      a.appendChild(ico); a.appendChild(txt); a.appendChild(U.dom('i', '', '↵'));
      a.onclick = closePal;
      palList.appendChild(a);
    });
  }
  function movePal(d) {
    const items = Array.from(palList.querySelectorAll('.pal-item'));
    if (!items.length) return;
    palIdx = (palIdx + d + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle('on', i === palIdx));
    items[palIdx].scrollIntoView({ block: 'nearest' });
  }
  palInput.addEventListener('input', renderPal);
  palInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); movePal(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); movePal(-1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (palResults[palIdx]) { location.hash = '#/' + palResults[palIdx].id; closePal(); }
    }
  });
  pal.addEventListener('click', e => { if (e.target.hasAttribute('data-close')) closePal(); });
  $('#paletteBtn').onclick = openPal;

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); }
    else if (e.key === 'Escape') {
      if (!pal.hidden) closePal();
      else if (location.hash && location.hash !== '#/' && location.hash !== '#spotlight' && location.hash !== '#browse') location.hash = '#/';
    }
  });

  /* ---------- routing ---------- */
  const RELATED = {
    'prompt-forge': ['token-budget', 'context-packer', 'spec-scaffold'],
    'token-budget': ['prompt-forge', 'context-packer'],
    'context-packer': ['token-budget', 'prompt-forge'],
    'agent-config': ['spec-scaffold', 'prompt-forge'],
    'diff-prompt': ['diff', 'spec-scaffold'],
    'spec-scaffold': ['agent-config', 'prompt-forge', 'diff-prompt'],
    'schema-convert': ['json', 'regex-explain'],
    'regex-explain': ['regex', 'schema-convert'],
    'json': ['schema-convert', 'base64', 'json-xml'],
    'html-entity': ['prompt-forge', 'url', 'text-escape'],
    'text': ['regex', 'diff'],
    'regex': ['regex-explain', 'text'],
    'diff': ['diff-prompt', 'text'],
    'cron': ['timestamp', 'env-check'],
    'url': ['chinese-encode', 'html-entity'],
    'css-unit': ['flex-grid', 'color-gradient'],
    'flex-grid': ['css-unit', 'css-minify'],
    'css-minify': ['flex-grid', 'css-unit'],
    'ua-parser': ['http-status', 'semver-compare'],
    'semver-compare': ['ua-parser', 'cron'],
    'chinese-encode': ['url', 'text-escape'],
    'json-xml': ['schema-convert', 'json'],
    'sql-format': ['text-escape', 'java-stack'],
    'text-escape': ['html-entity', 'sql-format'],
    'go-struct': ['schema-convert', 'json-xml'],
    'java-stack': ['sql-format', 'diff-prompt'],
    'mime-lookup': ['http-status', 'port-reference'],
    'linux-perm': ['command-cheat', 'env-check'],
    'command-cheat': ['linux-perm', 'port-reference'],
    'docker-compose-gen': ['nginx-snippet', 'env-check'],
    'db-pool': ['redis-key', 'port-reference'],
    'redis-key': ['db-pool', 'mq-message'],
    'mq-message': ['json-xml', 'redis-key'],
    'es-query': ['json-xml', 'db-pool'],
    'port-reference': ['http-status', 'mime-lookup'],
    'env-check': ['linux-perm', 'docker-compose-gen'],
    'nginx-snippet': ['docker-compose-gen', 'port-reference']
  };
  function renderRelated(t) {
    const box = $('#related');
    box.replaceChildren();
    box.appendChild(U.dom('span', '', tr('ui.related', '相关工具')));
    const ids = RELATED[t.id] || T.tools.filter(x => x.category === t.category && x.id !== t.id).slice(0, 3).map(x => x.id);
    ids.forEach(id => {
      const target = T.get(id);
      if (!target) return;
      const a = U.dom('a', '', target.name);
      a.href = '#/' + id;
      box.appendChild(a);
    });
  }

  function showHome() {
    hero.hidden = false; spotlight.hidden = false; roleEntry.hidden = false; browse.hidden = false; tv.hidden = true;
    document.title = tr('ui.docTitle', 'TywKit · AI 编程的上下文工作台');
    setCategory(activeCat, false);
  }

  function showTool(t, scene) {
    hero.hidden = true; spotlight.hidden = true; roleEntry.hidden = true; browse.hidden = true; tv.hidden = false;
    document.title = t.name + ' · TywKit';
    $('#tvName').textContent = t.name;
    const crumbCat = $('#crumbCat');
    crumbCat.textContent = t.category === 'ai' ? T.categories.ai.name : (T.categories[t.category] || { name: tr('ui.tool', '工具') }).name;
    crumbCat.dataset.cat = t.category;
    mount.replaceChildren();
    mount.appendChild(U.el(t.html));
    Array.from(mount.querySelectorAll('.tw-head, .tw-bar, .tw-grid')).forEach((el, i) => {
      el.classList.add('hero-rise');
      el.style.setProperty('--i', String(i));
      el.style.animationDuration = '360ms';
    });
    if (typeof t.init === 'function') {
      try { t.init(mount, scene); }
      catch (e) { U.notify(tr('ui.toolInitFail', '工具初始化失败：') + e.message, 'warn'); console.error(e); }
    }
    renderRelated(t);
    window.scrollTo(0, 0);
  }

  function route() {
    const raw = location.hash.replace(/^#\/?/, '');
    if (raw === 'spotlight' || raw === 'browse') {
      setMode(raw === 'browse' ? 'legacy' : 'ai', false);
      showHome();
      setTimeout(() => {
        const el = document.getElementById(raw);
        if (el) el.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' });
      }, 30);
      return;
    }
    let id = decodeURIComponent(raw);
    let scene = null;
    const alias = TOOL_ALIASES[id];
    if (alias) { scene = alias[1]; id = alias[0]; }
    const t = id ? T.get(id) : null;
    if (t) showTool(t, scene); else showHome();
  }

  $('#tvBack').onclick = () => { location.hash = '#/'; };
  $('#crumbCat').onclick = e => {
    e.preventDefault();
    setCategory(e.currentTarget.dataset.cat || 'ai', false);
    location.hash = '#/';
    setTimeout(() => browse.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' }), 40);
  };
  $('#ctaBtn').onclick = () => spotlight.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' });
  $('#navAi').onclick = () => setMode('ai', false);
  $('#navLegacy').onclick = e => {
    e.preventDefault();
    setMode('legacy', false);
    location.hash = '#browse';
    browse.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' });
  };
  const modeTabsBox = $('#modeTabs');
  if (modeTabsBox) Array.from(modeTabsBox.querySelectorAll('.mode-tab')).forEach(btn => {
    btn.onclick = () => setMode(btn.dataset.mode);
  });

  /* ---------- boot ---------- */
  T.i18n.apply(document);
  syncStats();
  renderRoleEntry();
  renderModeTabs();
  renderFilters();
  renderCardsTo(legacyGrid, T.tools.filter(t => t.category !== 'ai'));
  renderCardsTo(grid, visibleList());
  updateLegacy();
  route();
  window.addEventListener('hashchange', route);
})();
