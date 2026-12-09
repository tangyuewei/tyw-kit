(function () {
  'use strict';

  const tools = [];

  /* ---------- i18n：必须在任何工具文件注册前完成定义与词条注册 ---------- */
  const I18N = {
    lang: 'zh',
    dict: { zh: {}, en: {} },
    t(key, fallback) {
      const d = this.dict[this.lang] || {};
      if (d[key] != null) return d[key];
      const z = this.dict.zh[key];
      return z != null ? z : (fallback != null ? fallback : key);
    },
    add(lang, obj) { Object.assign(this.dict[lang] || (this.dict[lang] = {}), obj); },
    set(lang) {
      try { localStorage.setItem('tywkit-lang', lang === 'en' ? 'en' : 'zh'); } catch (e) {}
      location.reload();
    },
    toggle() { this.set(this.lang === 'zh' ? 'en' : 'zh'); },
    // 兼容任务描述中的别名与批量填充入口；setLang 仍走 reload 语义
    setLang(lang) { this.set(lang); },
    apply(root) {
      const scope = root || document;
      scope.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = this.t(el.dataset.i18n); });
      scope.querySelectorAll('meta[data-i18n]').forEach(el => { el.content = this.t(el.dataset.i18n); });
      scope.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = this.t(el.dataset.i18nPh); });
      scope.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = this.t(el.dataset.i18nTitle); });
      return scope;
    }
  };
  try { if (localStorage.getItem('tywkit-lang') === 'en') I18N.lang = 'en'; } catch (e) {}
  document.documentElement.lang = I18N.lang === 'zh' ? 'zh-CN' : 'en';

  // 框架词条先注册，categories 与各工具注册再按当前语言求值
  I18N.add('zh', {
    'cat.ai': 'AI 编程', 'cat.frontend': '前端工具', 'cat.backend': '后端工具', 'cat.ops': '运维工具',
    'cat.format': '数据编解码', 'cat.text': '文本处理', 'cat.gen': '生成器', 'cat.ref': '开发参考',
    'ui.modeAi': 'AI 工具', 'ui.modeLegacy': '传统工具', 'ui.all': '全部',
    'ui.groupScene': '按工作场景', 'ui.groupGeneral': '通用工具',
    'ui.searchPlaceholder': '搜索工具名称、功能或关键词…',
    'ui.search': '搜索', 'ui.searchShortcut': '⌘ K',
    'ui.empty': '没有匹配的工具，换个关键词试试。',
    'ui.legacyFold': '展开 {n} 个传统工具 ', 'ui.related': '相关工具', 'ui.tool': '工具',
    'ui.palPlaceholder': '输入工具名或关键词…', 'ui.palHint': '↑↓ 选择 · Enter 打开 · Esc 关闭',
    'ui.palNone': '无匹配工具', 'ui.otherTool': '其他工具',
    'ui.roleCard': '{n} 个{cat} · {d}',
    'ui.roleFrontend': 'CSS / UA / 语义化版本', 'ui.roleBackend': '编码 / SQL / 接口',
    'ui.roleOps': 'Linux / Docker / 数据库',
    'ui.footer': '本地运行 · 隐私优先 · {n} TOOLS / {m} 分类',
    'ui.docTitle': 'TywKit · AI 编程的上下文工作台', 'ui.toolInitFail': '工具初始化失败：',
    'ui.type1': 'prompt-forge 就绪', 'ui.type2': '上下文已打包 · 12 个文件',
    'ui.type3': 'AGENTS.md 已生成', 'ui.type4': '全部本地 · 无上传',
    'ui.navAi': 'AI 工具', 'ui.navLegacy': '传统工具', 'ui.navBlog': '博客',
    'ui.eyebrow': 'LOCAL-FIRST · ZERO UPLOAD', 'ui.heroTitleA': 'AI 编程的', 'ui.heroTitleB': '上下文工作台',
    'ui.ledeA': '把需求、代码、diff、配置，', 'ui.ledeB': '加工成 Agent 能直接吃的输入。',
    'ui.cta': '开始构建上下文', 'ui.statAi': 'AI TOOLS', 'ui.statTotal': 'TOOLS',
    'ui.statBackend': 'BACKEND', 'ui.statLocal': 'LOCAL',
    'ui.spotTitle': '亮点工具 · 上下文工作台', 'ui.spotNote': '需求 → 结构 → Agent 能直接吃的输入',
    'ui.spot1h': 'Prompt 构造器', 'ui.spot1d': '需求 → 结构化六段式 Prompt',
    'ui.spot2h': 'Token 预算器', 'ui.spot2d': '文本 → 约略 token + 窗口占用率',
    'ui.spot3h': '上下文打包器', 'ui.spot3d': '多文件 → 单个 XML 上下文块',
    'ui.spot4h': 'Agent 配置生成器', 'ui.spot4d': '表单 → AGENTS / CLAUDE / SKILL.md',
    'ui.spot5h': 'Diff 交接生成器', 'ui.spot5d': 'git diff → commit / review prompt',
    'ui.spot6h': 'Spec 骨架生成器', 'ui.spot6d': '一句话需求 → spec / plan / tasks',
    'ui.spot7h': 'Schema 转换器', 'ui.spot7d': 'JSON ↔ YAML ↔ TS 类型',
    'ui.spot8h': '正则解释器', 'ui.spot8d': 'AI 生成的正则 → 人话逐段解释',
    'ui.roleTitle': '按角色进入', 'ui.roleNote': '前端 / 后端 / 运维，直达高频工具',
    'ui.browseTitle': '工具箱', 'ui.browseNote': '所有数据只在你的浏览器中处理',
    'ui.crumbTools': '工具箱', 'ui.toggleLang': '中英文切换', 'ui.searchTitle': '搜索 (⌘K)',
    'ui.metaDesc': '给开发者用的离线工具站：AI 编程、前端、后端、运维、数据编解码、文本处理、生成器与开发参考共 8 个分类、{n} 个工具。全部在浏览器本地计算，数据永不离开浏览器。',
    'ui.themeTitle': '切换主题', 'ui.backTitle': '返回 (Esc)', 'ui.backHome': '返回首页', 'ui.enter': '进入 ',
    'helper.localBadge': '本地运行 · 不上传', 'helper.aiBadgeTitle': 'AI 编程工具',
    'helper.copyEmpty': '没有可复制的内容', 'helper.copyOk': '已复制到剪贴板',
    'helper.copyFail': '复制失败，请手动选择', 'helper.handoffFail': '无法保存跳转参数',
    'helper.input': '输入', 'helper.output': '输出', 'helper.field': '字段', 'helper.value': '值',
    'helper.placeholder': '在此输入…', 'helper.untitled': '未命名工具'
  });
  I18N.add('en', {
    'cat.ai': 'AI Coding', 'cat.frontend': 'Frontend', 'cat.backend': 'Backend', 'cat.ops': 'DevOps / Ops',
    'cat.format': 'Encode / Decode', 'cat.text': 'Text', 'cat.gen': 'Generators', 'cat.ref': 'Reference',
    'ui.modeAi': 'AI Tools', 'ui.modeLegacy': 'Classic Tools', 'ui.all': 'All',
    'ui.groupScene': 'By Workflow', 'ui.groupGeneral': 'General',
    'ui.searchPlaceholder': 'Search by name, feature or keyword…',
    'ui.search': 'Search', 'ui.searchShortcut': '⌘K',
    'ui.empty': 'No matching tools. Try another keyword.',
    'ui.legacyFold': 'Show {n} classic tools ', 'ui.related': 'Related tools', 'ui.tool': 'Tool',
    'ui.palPlaceholder': 'Type a tool name or keyword…',
    'ui.palHint': '↑↓ select · Enter open · Esc close',
    'ui.palNone': 'No matching tools', 'ui.otherTool': 'Other tools',
    'ui.roleCard': '{n} {cat} · {d}',
    'ui.roleFrontend': 'CSS / UA / SemVer', 'ui.roleBackend': 'Encoding / SQL / APIs',
    'ui.roleOps': 'Linux / Docker / Databases',
    'ui.footer': 'Runs locally · Privacy first · {n} TOOLS / {m} categories',
    'ui.docTitle': 'TywKit · AI Coding Context Workbench', 'ui.toolInitFail': 'Tool initialization failed: ',
    'ui.type1': 'prompt-forge ready', 'ui.type2': 'context packed · 12 files',
    'ui.type3': 'AGENTS.md generated', 'ui.type4': 'all local · no upload',
    'ui.navAi': 'AI Tools', 'ui.navLegacy': 'Classic Tools', 'ui.navBlog': 'Blog',
    'ui.eyebrow': 'LOCAL-FIRST · ZERO UPLOAD', 'ui.heroTitleA': 'Context workbench', 'ui.heroTitleB': 'for AI coding',
    'ui.ledeA': 'Turn requirements, code, diffs and configs', 'ui.ledeB': 'into inputs agents can consume.',
    'ui.cta': 'Start building context', 'ui.statAi': 'AI TOOLS', 'ui.statTotal': 'TOOLS',
    'ui.statBackend': 'BACKEND', 'ui.statLocal': 'LOCAL',
    'ui.spotTitle': 'Spotlight · Context workbench', 'ui.spotNote': 'Requirements → structure → agent-ready input',
    'ui.spot1h': 'Prompt Forge', 'ui.spot1d': 'Requirements → structured seven-part prompt',
    'ui.spot2h': 'Token Budget', 'ui.spot2d': 'Text → approximate tokens + window usage',
    'ui.spot3h': 'Context Packer', 'ui.spot3d': 'Many files → one XML context block',
    'ui.spot4h': 'Agent Config', 'ui.spot4d': 'Form → AGENTS / CLAUDE / SKILL.md',
    'ui.spot5h': 'Diff Handoff', 'ui.spot5d': 'git diff → commit / review prompt',
    'ui.spot6h': 'Spec Scaffold', 'ui.spot6d': 'One-line requirement → spec / plan / tasks',
    'ui.spot7h': 'Schema Converter', 'ui.spot7d': 'JSON ↔ YAML ↔ TS types',
    'ui.spot8h': 'Regex Explainer', 'ui.spot8d': 'AI-generated regex → plain-English breakdown',
    'ui.roleTitle': 'Browse by role', 'ui.roleNote': 'Frontend / backend / ops, straight to the tools you use',
    'ui.browseTitle': 'Toolbox', 'ui.browseNote': 'All data stays in your browser',
    'ui.crumbTools': 'Toolbox', 'ui.toggleLang': 'Switch language', 'ui.searchTitle': 'Search (⌘K)',
    'ui.metaDesc': 'An offline toolbox for developers: 8 categories and {n} tools covering AI coding, frontend, backend, DevOps, encoding, text, generators and reference. Everything runs locally in your browser.',
    'ui.themeTitle': 'Toggle theme', 'ui.backTitle': 'Back (Esc)', 'ui.backHome': 'Back to home', 'ui.enter': 'Open ',
    'helper.localBadge': 'Runs locally · No upload', 'helper.aiBadgeTitle': 'AI coding tool',
    'helper.copyEmpty': 'Nothing to copy', 'helper.copyOk': 'Copied to clipboard',
    'helper.copyFail': 'Copy failed, please select manually', 'helper.handoffFail': 'Cannot save handoff parameters',
    'helper.input': 'Input', 'helper.output': 'Output', 'helper.field': 'Field', 'helper.value': 'Value',
    'helper.placeholder': 'Type here…', 'helper.untitled': 'Untitled tool'
  });

  const categories = {
    ai: { name: I18N.t('cat.ai', 'AI 编程'), en: 'FOR AI CODING' },
    frontend: { name: I18N.t('cat.frontend', '前端工具'), en: 'FRONTEND' },
    backend: { name: I18N.t('cat.backend', '后端工具'), en: 'BACKEND' },
    ops: { name: I18N.t('cat.ops', '运维工具'), en: 'DEVOPS / OPS' },
    format: { name: I18N.t('cat.format', '数据编解码'), en: 'ENCODE / DECODE' },
    text: { name: I18N.t('cat.text', '文本处理'), en: 'TEXT' },
    gen: { name: I18N.t('cat.gen', '生成器'), en: 'GENERATORS' },
    ref: { name: I18N.t('cat.ref', '开发参考'), en: 'REFERENCE' }
  };

  const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ui = {
    notify(msg, type) {
      const box = document.getElementById('toasts');
      if (!box) return;
      const el = document.createElement('div');
      el.className = 'toast' + (type ? ' ' + type : '');
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, 2200);
    },
    async copy(text) {
      if (text === '' || text == null) { ui.notify(I18N.t('helper.copyEmpty', '没有可复制的内容'), 'warn'); return; }
      try {
        await navigator.clipboard.writeText(text);
        ui.notify(I18N.t('helper.copyOk', '已复制到剪贴板'), 'ok');
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); ui.notify(I18N.t('helper.copyOk', '已复制到剪贴板'), 'ok'); }
        catch (e) { ui.notify(I18N.t('helper.copyFail', '复制失败，请手动选择'), 'warn'); }
        ta.remove();
      }
    },
    el(html) {
      const t = document.createElement('template');
      t.innerHTML = html.trim();
      return t.content.firstElementChild;
    },
    dom(tag, cls, text) {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = String(text);
      return n;
    },
    // 仅用于静态文案的术语解释；用户输入一律走 textContent / textarea.value
    term(word, title) {
      const esc = s => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      return '<abbr title="' + esc(title) + '">' + esc(word) + '</abbr>';
    },
    table(headers, rows) {
      const wrap = ui.dom('div', 'tbl-wrap');
      const table = ui.dom('table', 'tbl');
      const thead = ui.dom('thead');
      const hr = ui.dom('tr');
      const heads = headers || [I18N.t('helper.field', '字段'), I18N.t('helper.value', '值')];
      heads.forEach(h => hr.appendChild(ui.dom('th', '', h)));
      thead.appendChild(hr); table.appendChild(thead);
      const tbody = ui.dom('tbody');
      rows.forEach(row => {
        const tr = ui.dom('tr');
        row.forEach(cell => tr.appendChild(ui.dom('td', '', cell)));
        tbody.appendChild(tr);
      });
      table.appendChild(tbody); wrap.appendChild(table);
      return wrap;
    },
    countUp(el, dur) {
      if (!el) return;
      const target = Number(el.dataset.count || 0) || 0;
      const suffix = el.dataset.suffix || '';
      if (reduceMotion()) { el.textContent = target + suffix; return; }
      dur = dur || 600;
      const t0 = performance.now();
      function frame(now) {
        const p = Math.min((now - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * e) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    work(opts) {
      let badges = '';
      if (opts.ai) {
        badges += '<span class="ai-badge ai-badge-inline" title="' + I18N.t('helper.aiBadgeTitle', 'AI 编程工具') + '">AI</span>';
        badges += '<span class="tw-badge">' + (opts.badge || I18N.t('helper.localBadge', '本地运行 · 不上传')) + '</span>';
      } else if (opts.badge) {
        badges = '<span class="tw-badge">' + opts.badge + '</span>';
      }
      return '<div class="tw"><div class="tw-head"><div><h2>' + (opts.title || I18N.t('helper.untitled', '未命名工具')) + '</h2><p>' +
        (opts.desc || '') + '</p></div>' + (badges ? '<div class="tw-badges">' + badges + '</div>' : '') +
        '</div>' + (opts.bar ? '<div class="tw-bar">' + opts.bar + '</div>' : '') + (opts.html || '') + '</div>';
    },
    panes(left, right) {
      const l = left.label != null ? left.label : I18N.t('helper.input', '输入');
      const r = right.label != null ? right.label : I18N.t('helper.output', '输出');
      return '<div class="tw-grid"><section class="pane"><div class="pane-hd"><span>' + l +
        '</span><div class="pane-act">' + (left.actions || '') + '</div></div>' + left.body +
        '</section><section class="pane"><div class="pane-hd"><span>' + r +
        '</span><div class="pane-act">' + (right.actions || '') + '</div></div>' + right.body + '</section></div>';
    },
    area(id, ph) {
      const placeholder = ph != null ? ph : I18N.t('helper.placeholder', '在此输入…');
      return '<textarea class="ta" id="' + id + '" spellcheck="false" placeholder="' + placeholder + '"></textarea>';
    }
  };

  const api = {
    tools: tools,
    categories: categories,
    ui: ui,
    i18n: I18N,
    reduceMotion: reduceMotion,
    register(t) {
      if (!t || !t.id) throw new Error('tool requires id');
      tools.push(t);
    },
    get(id) { return tools.find(t => t.id === id); },
    handoff(from, to, payload) {
      try {
        sessionStorage.setItem('tywkit:handoff', JSON.stringify({ from: from, to: to, payload: payload || {} }));
      } catch (e) { ui.notify(I18N.t('helper.handoffFail', '无法保存跳转参数'), 'warn'); }
      location.hash = '#/' + to;
    },
    takeHandoff(to) {
      try {
        const raw = sessionStorage.getItem('tywkit:handoff');
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data || data.to !== to) return null;
        sessionStorage.removeItem('tywkit:handoff');
        return data;
      } catch (e) { return null; }
    }
  };

  window.TywKit = api;
})();
