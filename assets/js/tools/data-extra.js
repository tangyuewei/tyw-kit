(function () {
  'use strict';

  const reg = window.TywKitRoadmap.reg;
  const lines = s => String(s || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const parse = s => JSON.parse(String(s || ''));

  function jsonPath(obj, expr) {
    const path = String(expr || '$').replace(/^\$/, '');
    const tokens = [];
    const re = /\.\.([A-Za-z_$][\w$-]*)|\[([^\]]+)\]|([A-Za-z_$][\w$-]*)/g;
    let m;
    while ((m = re.exec(path))) {
      if (m[1]) tokens.push({ key: m[1], recursive: true });
      else if (m[2] != null) tokens.push({ index: m[2].replace(/^['"]|['"]$/g, '') });
      else if (m[3]) tokens.push({ key: m[3] });
    }
    const walk = (cur, i) => {
      if (i >= tokens.length) return [cur];
      const tk = tokens[i];
      if (tk.recursive) {
        const found = [];
        const collect = node => {
          if (node && typeof node === 'object') {
            Object.keys(node).forEach(k => {
              if (k === tk.key) found.push(node[k]);
              collect(node[k]);
            });
          }
        };
        collect(cur);
        return found.reduce((acc, v) => acc.concat(walk(v, i + 1)), []);
      }
      if (tk.index != null) {
        if (Array.isArray(cur)) {
          if (tk.index === '*') return cur.reduce((acc, v) => acc.concat(walk(v, i + 1)), []);
          return walk(cur[Number(tk.index)], i + 1);
        }
        return [];
      }
      if (cur && typeof cur === 'object' && Object.prototype.hasOwnProperty.call(cur, tk.key)) return walk(cur[tk.key], i + 1);
      return [];
    };
    return walk(obj, 0);
  }

  function flatten(obj, prefix, out) {
    const p = prefix || '$';
    if (obj == null || typeof obj !== 'object') { out[p] = obj; return out; }
    const keys = Object.keys(obj);
    if (!keys.length) { out[p] = '(empty)'; return out; }
    keys.forEach(k => {
      const next = Array.isArray(obj) ? p + '[' + k + ']' : p + '.' + k;
      flatten(obj[k], next, out);
    });
    return out;
  }

  reg({
    id: 'jsonpath-tester', icon: 'JP', category: 'format', tags: ['json', 'jsonpath', '查询', '表达式', '测试'],
    i18n: {
      zh: {
        name: 'JSONPath 测试器', desc: '本地解析 JSONPath 常用子集并列出命中值', title: 'JSONPath 测试器',
        workDesc: '支持 $.a.b、$.items[0]、$.items[*]、$..name 等常用语法；不承诺完整标准。',
        ph: '粘贴 JSON…', 'btn.run': '查询', 'stat.done': '命中 {n} 个结果', 'stat.empty': '请输入 JSON',
        'opt.expr': 'JSONPath 表达式', 'r.invalid': 'JSON 解析失败：', 'r.none': '无匹配结果'
      },
      en: {
        name: 'JSONPath Tester', desc: 'Locally evaluate a common JSONPath subset', title: 'JSONPath Tester',
        workDesc: 'Supports $.a.b, $.items[0], $.items[*], $..name and similar common syntax; not the full spec.',
        ph: 'Paste JSON…', 'btn.run': 'Query', 'stat.done': '{n} matches', 'stat.empty': 'Enter JSON',
        'opt.expr': 'JSONPath expression', 'r.invalid': 'JSON parse failed: ', 'r.none': 'No matches'
      }
    },
    options: [{ id: 'expr', type: 'text', default: '$.items[*].id', labelZh: 'JSONPath 表达式', labelEn: 'JSONPath expression' }],
    compute({ text, opt, L, I }) {
      if (!String(text || '').trim()) return { out: '', stat: L('请输入 JSON', 'stat.empty'), cls: 'warn' };
      try {
        const hits = jsonPath(parse(text), opt.expr);
        const out = hits.length ? JSON.stringify(hits, null, 2) : L('无匹配结果', 'r.none');
        return { out, stat: I('命中 {n} 个结果', 'stat.done', { n: hits.length }), cls: hits.length ? 'ok' : 'warn' };
      } catch (e) {
        return { out: '', stat: L('JSON 解析失败：', 'r.invalid') + e.message, cls: 'err' };
      }
    }
  });

  reg({
    id: 'json-diff', icon: 'JD', category: 'format', tags: ['json', 'diff', '对比', '差异', '路径'],
    i18n: {
      zh: {
        name: 'JSON 差异对照', desc: '按路径列出两份 JSON 的新增、删除与修改', title: 'JSON 差异对照',
        workDesc: '把嵌套 JSON 展开为路径后逐项比对，适合核对配置与接口响应。',
        ph: '原始 JSON…', ph2: '对比 JSON…', 'btn.run': '对比', 'stat.done': '发现 {n} 处差异', 'stat.empty': '请输入两份 JSON',
        'r.add': '+ {p} = {v}', 'r.del': '- {p} = {v}', 'r.chg': '~ {p}: {a} → {b}', 'r.same': '无差异',
        'r.invalid': 'JSON 解析失败：'
      },
      en: {
        name: 'JSON Diff', desc: 'List added, removed and changed paths between two JSON values', title: 'JSON Diff',
        workDesc: 'Flattens nested JSON into paths and compares them, useful for configs and API responses.',
        ph: 'Original JSON…', ph2: 'Comparison JSON…', 'btn.run': 'Compare', 'stat.done': '{n} differences found', 'stat.empty': 'Enter both JSON values',
        'r.add': '+ {p} = {v}', 'r.del': '- {p} = {v}', 'r.chg': '~ {p}: {a} → {b}', 'r.same': 'No differences',
        'r.invalid': 'JSON parse failed: '
      }
    },
    second: true,
    compute({ text, text2, L, I }) {
      if (!String(text || '').trim() || !String(text2 || '').trim()) return { out: '', stat: L('请输入两份 JSON', 'stat.empty'), cls: 'warn' };
      try {
        const a = flatten(parse(text), '$', {}), b = flatten(parse(text2), '$', {});
        const out = [];
        Object.keys(a).forEach(k => {
          if (!(k in b)) out.push(I('r.del', 'r.del', { p: k, v: JSON.stringify(a[k]) }));
          else if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) out.push(I('r.chg', 'r.chg', { p: k, a: JSON.stringify(a[k]), b: JSON.stringify(b[k]) }));
        });
        Object.keys(b).forEach(k => { if (!(k in a)) out.push(I('r.add', 'r.add', { p: k, v: JSON.stringify(b[k]) })); });
        return {
          out: out.length ? out.join('\n') : L('无差异', 'r.same'),
          stat: I('发现 {n} 处差异', 'stat.done', { n: out.length }), cls: out.length ? 'warn' : 'ok'
        };
      } catch (e) { return { out: '', stat: L('JSON 解析失败：', 'r.invalid') + e.message, cls: 'err' }; }
    }
  });

  reg({
    id: 'csv-to-sql', icon: 'CS', category: 'format', tags: ['csv', 'sql', 'insert', '数据', '转换'],
    i18n: {
      zh: {
        name: 'CSV → SQL INSERT', desc: 'CSV / TSV 转成字段显式的 INSERT 语句', title: 'CSV → SQL INSERT',
        workDesc: '首行为字段名，逐行转义单引号；输出显式列的 INSERT，不使用 SELECT *。',
        ph: 'id,name,created_at\n1,张三,2026-12-09\n2,李四,2026-12-10', 'btn.run': '生成',
        'stat.done': '已生成 {n} 行 INSERT', 'stat.empty': '请输入 CSV 数据',
        'opt.table': '表名', 'opt.delim': '分隔符', 'd.comma': '逗号', 'd.tab': 'Tab',
        'r.invalid': '未识别到表头或数据行。'
      },
      en: {
        name: 'CSV → SQL INSERT', desc: 'CSV / TSV into INSERT statements with explicit columns', title: 'CSV → SQL INSERT',
        workDesc: 'First line is the header. Single quotes are escaped; columns are always explicit.',
        ph: 'id,name,created_at\n1,Alice,2026-12-09\n2,Bob,2026-12-10', 'btn.run': 'Generate',
        'stat.done': 'Generated INSERT for {n} rows', 'stat.empty': 'Enter CSV data',
        'opt.table': 'Table', 'opt.delim': 'Delimiter', 'd.comma': 'Comma', 'd.tab': 'Tab',
        'r.invalid': 'No header or data rows detected.'
      }
    },
    options: [
      { id: 'table', type: 'text', default: 'demo_table', labelZh: '表名', labelEn: 'Table' },
      { id: 'delim', type: 'select', default: 'comma', labelZh: '分隔符', labelEn: 'Delimiter', values: [
        ['comma', '逗号', 'Comma'], ['tab', 'Tab', 'Tab']
      ] }
    ],
    compute({ text, opt, L, I }) {
      const arr = lines(text);
      if (arr.length < 2) return { out: '', stat: L('请输入 CSV 数据', 'stat.empty'), cls: 'warn' };
      const d = opt.delim === 'tab' ? '\t' : ',';
      const header = arr[0].split(d).map(x => x.trim());
      if (!header.length || header.some(x => !x)) return { out: '', stat: L('未识别到表头或数据行。', 'r.invalid'), cls: 'err' };
      const q = v => "'" + String(v).replace(/'/g, "''") + "'";
      const values = arr.slice(1).map(line => '(' + line.split(d).map(x => q(x.trim())).join(', ') + ')');
      const table = String(opt.table || 'demo_table').trim();
      const out = 'INSERT INTO ' + table + ' (' + header.join(', ') + ') VALUES\n' + values.join(',\n') + ';';
      return { out, stat: I('已生成 {n} 行 INSERT', 'stat.done', { n: values.length }), cls: 'ok' };
    }
  });

  reg({
    id: 'i18n-key-diff', icon: 'IK', category: 'format', tags: ['i18n', '词条', '双语', 'json', '校验'],
    i18n: {
      zh: {
        name: '双语词条对齐检查', desc: '比较 zh / en 两份词条的键与占位符', title: '双语词条对齐检查',
        workDesc: '列出缺失键、多余键与 {n} 等占位符不一致，适合发布前检查。',
        ph: '中文词条 JSON…', ph2: '英文词条 JSON…', 'btn.run': '检查', 'stat.done': '检查完成 · 差异 {n} 处', 'stat.empty': '请输入两份词条 JSON',
        'r.missEn': '英文缺失：{m}', 'r.missZh': '中文缺失：{m}', 'r.place': '占位符不一致：{m}',
        'r.clean': '两份词条完全对齐', 'r.invalid': 'JSON 解析失败：'
      },
      en: {
        name: 'i18n Key Diff', desc: 'Compare zh / en dictionaries for missing keys and placeholders', title: 'i18n Key Diff',
        workDesc: 'Reports missing keys, extra keys and mismatched {n}-style placeholders before a release.',
        ph: 'Chinese dictionary JSON…', ph2: 'English dictionary JSON…', 'btn.run': 'Check', 'stat.done': 'Check complete · {n} issues', 'stat.empty': 'Enter both dictionaries',
        'r.missEn': 'Missing in English: {m}', 'r.missZh': 'Missing in Chinese: {m}', 'r.place': 'Placeholder mismatch: {m}',
        'r.clean': 'Dictionaries are fully aligned', 'r.invalid': 'JSON parse failed: '
      }
    },
    second: true,
    compute({ text, text2, L, I }) {
      if (!String(text || '').trim() || !String(text2 || '').trim()) return { out: '', stat: L('请输入两份词条 JSON', 'stat.empty'), cls: 'warn' };
      try {
        const zh = parse(text), en = parse(text2);
        const zk = Object.keys(zh), ek = Object.keys(en);
        const missEn = zk.filter(k => !(k in en));
        const missZh = ek.filter(k => !(k in zh));
        const ph = k => (String(zh[k]).match(/\{[^}]+\}/g) || []).sort().join(',');
        const bad = zk.filter(k => k in en && ph(k) !== (String(en[k]).match(/\{[^}]+\}/g) || []).sort().join(','));
        const total = missEn.length + missZh.length + bad.length;
        const out = total ? [
          missEn.length ? I('r.missEn', 'r.missEn', { m: missEn.join('、') }) : '',
          missZh.length ? I('r.missZh', 'r.missZh', { m: missZh.join('、') }) : '',
          bad.length ? I('r.place', 'r.place', { m: bad.join('、') }) : ''
        ].filter(Boolean).join('\n') : L('两份词条完全对齐', 'r.clean');
        return { out, stat: I('检查完成 · 差异 {n} 处', 'stat.done', { n: total }), cls: total ? 'warn' : 'ok' };
      } catch (e) { return { out: '', stat: L('JSON 解析失败：', 'r.invalid') + e.message, cls: 'err' }; }
    }
  });
})();
