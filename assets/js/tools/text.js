(function () {
  'use strict';
  const T = window.TywKit, U = T.ui;

  // —— 工具层 i18n：core.js 提供 T.i18n；缺失时回退中文，保证独立加载不报错 ——
  if (!T.i18n) T.i18n = { lang: 'zh', t: (key, fallback) => fallback, add: () => {} };
  const I = (key, zh, vars) => {
    let s = T.i18n.t(key, zh);
    if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(String(vars[k])); });
    return s;
  };
  const t = I;
  T.i18n.add('zh', {
    'tool.common.copy': '复制', 'tool.common.clear': '清空', 'tool.common.badge': '本地运行',
    'tool.text.name': '文本工具箱', 'tool.text.desc': '大小写 / 命名风格 / 去重 / 行号 / 统计',
    'tool.text.title': '文本工具箱', 'tool.text.workDesc': '对整段文本批量处理，结果实时可复制。',
    'tool.text.upper': '大写', 'tool.text.lower': '小写', 'tool.text.titleCase': '标题式',
    'tool.text.camel': '驼峰', 'tool.text.snake': '下划线', 'tool.text.kebab': '短横线',
    'tool.text.uniq': '行去重', 'tool.text.blank': '去空行', 'tool.text.number': '加行号',
    'tool.text.reverse': '行反转', 'tool.text.trim': '去首尾空格',
    'tool.text.unfence': '去 AI 围栏', 'tool.text.invisible': '清理不可见字符', 'tool.text.eol': '统一换行符',
    'tool.text.inputPh': 'hello world\nfoo bar\nhello world', 'tool.text.outputPh': '结果…',
    'tool.text.waiting': '等待输入', 'tool.text.done': '完成 · {c} 字符 · {l} 行 · {h} 汉字',
    'tool.regex.name': '正则测试器', 'tool.regex.desc': '多 flags 实时匹配与分组高亮',
    'tool.regex.title': '正则测试器', 'tool.regex.workDesc': '输入模式与测试文本，匹配结果实时显示。',
    'tool.regex.run': '执行匹配', 'tool.regex.explain': '解释这个正则',
    'tool.regex.pattern': '正则表达式', 'tool.regex.patternPh': '例如：\\b\\w{4,}@\\w+\\.com\\b',
    'tool.regex.testString': 'TEST STRING', 'tool.regex.matches': 'MATCHES',
    'tool.regex.testPh': '请联系 admin@example.com 或 dev@test.org\n电话 138-0013-8000',
    'tool.regex.noMatch': '无匹配', 'tool.regex.stat': '共 {n} 个匹配 · flags={f}',
    'tool.regex.error': '正则错误：{msg}', 'tool.regex.needPattern': '请先输入正则表达式',
    'tool.regex.cleared': '已清空', 'tool.regex.imported': '已从 {from} 带入正则',
    'tool.diff.name': '文本 Diff', 'tool.diff.desc': '行级差异对比，增删着色',
    'tool.diff.title': '文本 Diff', 'tool.diff.workDesc': '基于行级 LCS 算法，两侧各最多处理 400 行。',
    'tool.diff.compare': '对比', 'tool.diff.toCommit': '→ 生成 Commit', 'tool.diff.toReview': '→ 生成 Review Prompt',
    'tool.diff.copyDiff': '复制差异', 'tool.diff.a': 'A · 原始', 'tool.diff.b': 'B · 修改后',
    'tool.diff.aPh': '原始文本…', 'tool.diff.bPh': '修改后文本…', 'tool.diff.result': 'DIFF RESULT',
    'tool.diff.waiting': '等待输入', 'tool.diff.same': '（两边内容相同）',
    'tool.diff.stat': '新增 {a} 行 · 删除 {d} 行', 'tool.diff.noDiff': '两边内容相同，没有可交接的 diff'
  });
  T.i18n.add('en', {
    'tool.common.copy': 'Copy', 'tool.common.clear': 'Clear', 'tool.common.badge': 'Runs locally',
    'tool.text.name': 'Text Toolkit', 'tool.text.desc': 'Case / naming / dedupe / line numbers / stats',
    'tool.text.title': 'Text Toolkit', 'tool.text.workDesc': 'Batch-process text blocks; results are live and copyable.',
    'tool.text.upper': 'UPPERCASE', 'tool.text.lower': 'lowercase', 'tool.text.titleCase': 'Title Case',
    'tool.text.camel': 'camelCase', 'tool.text.snake': 'snake_case', 'tool.text.kebab': 'kebab-case',
    'tool.text.uniq': 'Dedupe lines', 'tool.text.blank': 'Drop blank lines', 'tool.text.number': 'Add line numbers',
    'tool.text.reverse': 'Reverse lines', 'tool.text.trim': 'Trim whitespace',
    'tool.text.unfence': 'Strip AI fences', 'tool.text.invisible': 'Remove invisible chars', 'tool.text.eol': 'Normalize EOL',
    'tool.text.inputPh': 'hello world\nfoo bar\nhello world', 'tool.text.outputPh': 'Result…',
    'tool.text.waiting': 'Waiting for input', 'tool.text.done': 'Done · {c} chars · {l} lines · {h} CJK',
    'tool.regex.name': 'Regex Tester', 'tool.regex.desc': 'Live multi-flag matching with group highlights',
    'tool.regex.title': 'Regex Tester', 'tool.regex.workDesc': 'Enter a pattern and test text; matches render live.',
    'tool.regex.run': 'Match', 'tool.regex.explain': 'Explain this regex',
    'tool.regex.pattern': 'Regular expression', 'tool.regex.patternPh': 'e.g. \\b\\w{4,}@\\w+\\.com\\b',
    'tool.regex.testString': 'TEST STRING', 'tool.regex.matches': 'MATCHES',
    'tool.regex.testPh': 'Contact admin@example.com or dev@test.org\nPhone 138-0013-8000',
    'tool.regex.noMatch': 'No match', 'tool.regex.stat': '{n} matches · flags={f}',
    'tool.regex.error': 'Regex error: {msg}', 'tool.regex.needPattern': 'Enter a regular expression first',
    'tool.regex.cleared': 'Cleared', 'tool.regex.imported': 'Imported regex from {from}',
    'tool.diff.name': 'Text Diff', 'tool.diff.desc': 'Line-level diff with add/remove highlighting',
    'tool.diff.title': 'Text Diff', 'tool.diff.workDesc': 'Line-level LCS algorithm; up to 400 lines per side.',
    'tool.diff.compare': 'Compare', 'tool.diff.toCommit': '→ Commit message', 'tool.diff.toReview': '→ Review prompt',
    'tool.diff.copyDiff': 'Copy diff', 'tool.diff.a': 'A · Original', 'tool.diff.b': 'B · Modified',
    'tool.diff.aPh': 'Original text…', 'tool.diff.bPh': 'Modified text…', 'tool.diff.result': 'DIFF RESULT',
    'tool.diff.waiting': 'Waiting for input', 'tool.diff.same': '(both sides identical)',
    'tool.diff.stat': '{a} added · {d} removed', 'tool.diff.noDiff': 'Both sides are identical — no diff to hand off'
  });

  T.register({
    id: 'text', name: t('tool.text.name', '文本工具箱'), desc: t('tool.text.desc', '大小写 / 命名风格 / 去重 / 行号 / 统计'), icon: 'Aa', tags: ['文本', '大小写', '去重', 'text', 'case', 'dedupe'], category: 'text',
    html: U.work({
      title: t('tool.text.title', '文本工具箱'), desc: t('tool.text.workDesc', '对整段文本批量处理，结果实时可复制。'), badge: t('tool.common.badge', '本地运行'),
      bar: '<button class="btn pri" data-a="upper">' + t('tool.text.upper', '大写') + '</button><button class="btn" data-a="lower">' + t('tool.text.lower', '小写') + '</button>' +
        '<button class="btn" data-a="title">' + t('tool.text.titleCase', '标题式') + '</button><button class="btn" data-a="camel">' + t('tool.text.camel', '驼峰') + '</button>' +
        '<button class="btn" data-a="snake">' + t('tool.text.snake', '下划线') + '</button><button class="btn" data-a="kebab">' + t('tool.text.kebab', '短横线') + '</button>' +
        '<button class="btn" data-a="uniq">' + t('tool.text.uniq', '行去重') + '</button><button class="btn" data-a="blank">' + t('tool.text.blank', '去空行') + '</button>' +
        '<button class="btn" data-a="number">' + t('tool.text.number', '加行号') + '</button><button class="btn" data-a="reverse">' + t('tool.text.reverse', '行反转') + '</button>' +
        '<button class="btn" data-a="trim">' + t('tool.text.trim', '去首尾空格') + '</button>' +
        '<button class="btn" data-a="unfence">' + t('tool.text.unfence', '去 AI 围栏') + '</button><button class="btn" data-a="invisible">' + t('tool.text.invisible', '清理不可见字符') + '</button>' +
        '<button class="btn" data-a="eol">' + t('tool.text.eol', '统一换行符') + '</button><button class="btn" data-a="copy">' + t('tool.common.copy', '复制') + '</button>',
      html: U.panes({ label: 'INPUT', body: U.area('in', t('tool.text.inputPh', 'hello world\nfoo bar\nhello world')) }, { label: 'OUTPUT', body: U.area('out', t('tool.text.outputPh', '结果…')) }) +
        '<div class="stat" id="st">' + t('tool.text.waiting', '等待输入') + '</div>'
    }),
    init(root) {
      const i = root.querySelector('#in'), o = root.querySelector('#out'), st = root.querySelector('#st');
      const set = (m, c) => { st.textContent = m; st.className = 'stat ' + (c || ''); };
      const words = s => {
        const parts = s.trim().split(/[\s\-_]+/).filter(Boolean);
        return parts.map(w => { const lower = w.toLowerCase(); return lower.charAt(0).toUpperCase() + lower.slice(1); });
      };
      const ops = {
        upper: s => s.toUpperCase(), lower: s => s.toLowerCase(),
        title: s => s.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()),
        camel: s => { const w = words(s); return (w[0] || '').toLowerCase() + w.slice(1).join(''); },
        snake: s => words(s).join('_').toLowerCase(),
        kebab: s => words(s).join('-').toLowerCase(),
        uniq: s => Array.from(new Set(s.split(/\r?\n/))).join('\n'),
        blank: s => s.split(/\r?\n/).filter(l => l.trim()).join('\n'),
        number: s => s.split(/\r?\n/).map((l, k) => (k + 1) + '. ' + l).join('\n'),
        reverse: s => s.split(/\r?\n/).reverse().join('\n'),
        trim: s => s.split(/\r?\n/).map(l => l.trim()).join('\n'),
        unfence: s => {
          const m = String(s).trim().match(/^```[^\n]*\n([\s\S]*?)\n?```\s*$/);
          return m ? m[1] : String(s).replace(/^\s*```[^\n]*\s*\n?/, '').replace(/\n?```\s*$/, '');
        },
        invisible: s => String(s).replace(/[\u200B-\u200D\u2060\uFEFF]/g, '').replace(/\u00A0/g, ' '),
        eol: s => String(s).replace(/\r\n?/g, '\n')
      };
      root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
        const a = b.dataset.a;
        if (a === 'copy') { U.copy(o.value); return; }
        if (!ops[a]) return;
        o.value = ops[a](i.value || o.value);
        const chars = o.value.length, lines = o.value.split(/\r?\n/).length;
        const cjk = (o.value.match(/[\u4e00-\u9fa5]/g) || []).length;
        set(t('tool.text.done', '完成 · {c} 字符 · {l} 行 · {h} 汉字', { c: chars, l: lines, h: cjk }), 'ok');
      });
    }
  });

  T.register({
    id: 'regex', name: t('tool.regex.name', '正则测试器'), desc: t('tool.regex.desc', '多 flags 实时匹配与分组高亮'), icon: '/.*/', tags: ['regex', '正则', '测试', 'pattern'], category: 'text',
    html: U.work({
      title: t('tool.regex.title', '正则测试器'), desc: t('tool.regex.workDesc', '输入模式与测试文本，匹配结果实时显示。'), badge: t('tool.common.badge', '本地运行'),
      bar: '<button class="btn pri" data-a="run">' + t('tool.regex.run', '执行匹配') + '</button><button class="btn" data-a="explain">' + t('tool.regex.explain', '解释这个正则') + '</button>' +
        '<button class="btn" data-a="copy">' + t('tool.common.copy', '复制结果') + '</button><button class="btn danger" data-a="clear">' + t('tool.common.clear', '清空') + '</button>',
      html: '<div class="row"><div class="field" style="flex:1;min-width:240px"><label>' + t('tool.regex.pattern', '正则表达式') + '</label>' +
        '<input class="inp" id="pat" placeholder="' + t('tool.regex.patternPh', '例如：\\b\\w{4,}@\\w+\\.com\\b') + '"></div>' +
        '<div class="field"><label>Flags</label><div style="display:flex;gap:10px;flex-wrap:wrap">' +
        ['g', 'i', 'm', 's', 'u'].map(f => '<label class="chk"><input type="checkbox" data-flag="' + f + '">' + f + '</label>').join('') +
        '</div></div></div>' +
        '<div class="tw-grid"><section class="pane"><div class="pane-hd">' + t('tool.regex.testString', 'TEST STRING') + '</div><div class="pane-bd">' +
        U.area('in', t('tool.regex.testPh', '请联系 admin@example.com 或 dev@test.org\n电话 138-0013-8000')) + '</div></section>' +
        '<section class="pane"><div class="pane-hd">' + t('tool.regex.matches', 'MATCHES') + '</div><div class="pane-bd"><pre class="out" id="res">—</pre></div></section></div>' +
        '<div class="stat" id="st">' + t('tool.text.waiting', '等待输入') + '</div>'
    }),
    init(root) {
      const pat = root.querySelector('#pat'), i = root.querySelector('#in'), res = root.querySelector('#res'), st = root.querySelector('#st');
      const flags = () => Array.from(root.querySelectorAll('[data-flag]')).filter(c => c.checked).map(c => c.dataset.flag).join('');
      const run = () => {
        try {
          const re = new RegExp(pat.value, flags() || 'g');
          const text = i.value, out = [];
          let m, count = 0;
          while ((m = re.exec(text)) !== null && count < 200) {
            out.push('#' + (count + 1) + '  index=' + m.index + '  match=' + JSON.stringify(m[0]));
            if (m.length > 1) out.push('     groups=' + JSON.stringify(m.slice(1)));
            count++;
            if (!re.global) break;
            if (m[0] === '') re.lastIndex++;
          }
          res.textContent = out.length ? out.join('\n') : t('tool.regex.noMatch', '无匹配');
          st.textContent = t('tool.regex.stat', '共 {n} 个匹配 · flags={f}', { n: count, f: flags() || 'g' });
          st.className = 'stat ' + (count ? 'ok' : 'warn');
        } catch (e) { res.textContent = '—'; st.textContent = t('tool.regex.error', '正则错误：{msg}', { msg: e.message }); st.className = 'stat err'; }
      };
      root.querySelector('[data-a="run"]').onclick = run;
      root.querySelector('[data-a="explain"]').onclick = () => {
        if (!pat.value) { st.textContent = t('tool.regex.needPattern', '请先输入正则表达式'); st.className = 'stat err'; return; }
        T.handoff('regex', 'regex-explain', { pattern: pat.value, flags: flags() });
      };
      root.querySelector('[data-a="copy"]').onclick = () => U.copy(res.textContent);
      root.querySelector('[data-a="clear"]').onclick = () => { pat.value = ''; i.value = ''; res.textContent = '—'; st.textContent = t('tool.regex.cleared', '已清空'); st.className = 'stat'; };
      pat.addEventListener('input', () => { if (pat.value) run(); });
      i.addEventListener('input', () => { if (pat.value) run(); });
      root.querySelectorAll('[data-flag]').forEach(c => c.onchange = () => { if (pat.value) run(); });
      const h = T.takeHandoff('regex');
      if (h && h.payload && h.payload.pattern) {
        pat.value = String(h.payload.pattern);
        const f = String(h.payload.flags || '');
        root.querySelectorAll('[data-flag]').forEach(c => c.checked = f.includes(c.dataset.flag));
        setStatSafe(st, t('tool.regex.imported', '已从 {from} 带入正则', { from: h.from || t('tool.regex.name', '正则解释器') }));
        run();
      }
    }
  });
  function setStatSafe(st, msg) { st.textContent = msg; st.className = 'stat info'; }

  T.register({
    id: 'diff', name: t('tool.diff.name', '文本 Diff'), desc: t('tool.diff.desc', '行级差异对比，增删着色'), icon: '±', tags: ['diff', '对比', '文本', 'compare'], category: 'text',
    html: U.work({
      title: t('tool.diff.title', '文本 Diff'), desc: t('tool.diff.workDesc', '基于行级 LCS 算法，两侧各最多处理 400 行。'), badge: t('tool.common.badge', '本地运行'),
      bar: '<button class="btn pri" data-a="run">' + t('tool.diff.compare', '对比') + '</button><button class="btn" data-a="commit">' + t('tool.diff.toCommit', '→ 生成 Commit') + '</button>' +
        '<button class="btn" data-a="review">' + t('tool.diff.toReview', '→ 生成 Review Prompt') + '</button>' +
        '<button class="btn" data-a="copy">' + t('tool.diff.copyDiff', '复制差异') + '</button><button class="btn danger" data-a="clear">' + t('tool.common.clear', '清空') + '</button>',
      html: '<div class="tw-grid"><section class="pane"><div class="pane-hd">' + t('tool.diff.a', 'A · 原始') + '</div><div class="pane-bd">' +
        U.area('a', t('tool.diff.aPh', '原始文本…')) + '</div></section><section class="pane"><div class="pane-hd">' + t('tool.diff.b', 'B · 修改后') + '</div><div class="pane-bd">' +
        U.area('b', t('tool.diff.bPh', '修改后文本…')) + '</div></section></div>' +
        '<div class="pane" style="margin-top:18px"><div class="pane-hd">' + t('tool.diff.result', 'DIFF RESULT') + '</div><div class="pane-bd"><pre class="out" id="res">—</pre></div></div>' +
        '<div class="stat" id="st">' + t('tool.diff.waiting', '等待输入') + '</div>'
    }),
    init(root) {
      const a = root.querySelector('#a'), b = root.querySelector('#b'), res = root.querySelector('#res'), st = root.querySelector('#st');
      const run = () => {
        const A = a.value.split(/\r?\n/).slice(0, 400), B = b.value.split(/\r?\n/).slice(0, 400);
        const n = A.length, m = B.length;
        const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
        for (let x = n - 1; x >= 0; x--) for (let y = m - 1; y >= 0; y--) dp[x][y] = A[x] === B[y] ? dp[x + 1][y + 1] + 1 : Math.max(dp[x + 1][y], dp[x][y + 1]);
        const lines = []; let x = 0, y = 0, add = 0, del = 0;
        while (x < n && y < m) {
          if (A[x] === B[y]) { lines.push('  ' + A[x]); x++; y++; }
          else if (dp[x + 1][y] >= dp[x][y + 1]) { lines.push('- ' + A[x]); del++; x++; }
          else { lines.push('+ ' + B[y]); add++; y++; }
        }
        while (x < n) { lines.push('- ' + A[x]); del++; x++; }
        while (y < m) { lines.push('+ ' + B[y]); add++; y++; }
        res.textContent = lines.join('\n') || t('tool.diff.same', '（两边内容相同）');
        st.textContent = t('tool.diff.stat', '新增 {a} 行 · 删除 {d} 行', { a: add, d: del });
        st.className = 'stat ok';
      };
      root.querySelector('[data-a="run"]').onclick = run;
      const toUnified = () => {
        if (res.textContent === '—' || !res.textContent) run();
        if (res.textContent === t('tool.diff.same', '（两边内容相同）')) return null;
        const body = res.textContent.split('\n').map(l => l.startsWith('  ') ? l.slice(2) : l);
        const A = a.value.split(/\r?\n/).length, B = b.value.split(/\r?\n/).length;
        return ['--- a/original', '+++ b/modified', '@@ -1,' + A + ' +1,' + B + ' @@'].concat(body).join('\n');
      };
      const handoff = target => {
        const diff = toUnified();
        if (!diff) { st.textContent = t('tool.diff.noDiff', '两边内容相同，没有可交接的 diff'); st.className = 'stat warn'; return; }
        T.handoff('diff', 'diff-prompt', { diff: diff, target: target });
      };
      root.querySelector('[data-a="commit"]').onclick = () => handoff('commit');
      root.querySelector('[data-a="review"]').onclick = () => handoff('review');
      root.querySelector('[data-a="copy"]').onclick = () => U.copy(res.textContent);
      root.querySelector('[data-a="clear"]').onclick = () => { a.value = ''; b.value = ''; res.textContent = '—'; st.textContent = t('tool.regex.cleared', '已清空'); st.className = 'stat'; };
    }
  });
})();
