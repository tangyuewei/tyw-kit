(function () {
  'use strict';
  const T = window.TywKit, P = window.TywKitP0, U = T.ui;
  const { L, I, bi, q, setVal, setStat, click, select, outArea } = P;

  const ZH = {
    'tool.spring-config-convert.name': 'Spring 配置互转',
    'tool.spring-config-convert.desc': 'application.yml ↔ application.properties 语义转换',
    'tool.spring-config-convert.title': 'Spring 配置互转',
    'tool.spring-config-convert.workDesc': '按层级展开配置 key，支持占位符与 list；注释和锚点会提示有损。',
    'tool.spring-config-convert.dir': '转换方向',
    'tool.spring-config-convert.yaml2props': 'YAML → Properties',
    'tool.spring-config-convert.props2yaml': 'Properties → YAML',
    'tool.spring-config-convert.listMode': 'List 输出方式',
    'tool.spring-config-convert.listIndex': '索引式 key[0]',
    'tool.spring-config-convert.listComma': '逗号式',
    'tool.spring-config-convert.ph': '在此粘贴 application.yml 或 application.properties…',
    'tool.spring-config-convert.btn.run': '转换',
    'tool.spring-config-convert.stat.ready': '等待输入',
    'tool.spring-config-convert.stat.done': '转换完成 · {n} 个 key',
    'tool.spring-config-convert.stat.lossy': '转换完成 · {n} 个 key · 有损项：{m}',
    'tool.spring-config-convert.stat.empty': '请输入配置内容',
    'tool.spring-config-convert.stat.err': '转换失败：',
    'tool.spring-config-convert.lossy.comment': '注释未保留',
    'tool.spring-config-convert.lossy.anchor': '锚点 / 别名未保留',
    'tool.spring-config-convert.lossy.multi': '多文档未保留',
    'tool.spring-config-convert.lossy.list': '复杂 list 已简化',
    'tool.spring-config-convert.commaHint': '逗号式已合并 list，原始索引不保留',
    'tool.spring-secret-mask.name': '配置脱敏',
    'tool.spring-secret-mask.desc': '遮罩 password / token / secret / key 等敏感值',
    'tool.spring-secret-mask.title': '配置脱敏',
    'tool.spring-secret-mask.workDesc': '本地逐行识别敏感 key，替换为 ******；适合分享配置前检查。',
    'tool.spring-secret-mask.ph': '粘贴 application.yml / properties / env…',
    'tool.spring-secret-mask.btn.mask': '脱敏',
    'tool.spring-secret-mask.stat.done': '已脱敏 {n} 处',
    'tool.spring-secret-mask.stat.empty': '请输入配置内容',
    'tool.spring-secret-mask.stat.none': '未发现敏感项，请人工复核'
  };
  const EN = {
    'tool.spring-config-convert.name': 'Spring Config Convert',
    'tool.spring-config-convert.desc': 'application.yml ↔ application.properties with key semantics',
    'tool.spring-config-convert.title': 'Spring Config Convert',
    'tool.spring-config-convert.workDesc': 'Flattens nested keys, supports placeholders and lists; comments and anchors are reported as lossy.',
    'tool.spring-config-convert.dir': 'Direction',
    'tool.spring-config-convert.yaml2props': 'YAML to Properties',
    'tool.spring-config-convert.props2yaml': 'Properties to YAML',
    'tool.spring-config-convert.listMode': 'List output',
    'tool.spring-config-convert.listIndex': 'Indexed key[0]',
    'tool.spring-config-convert.listComma': 'Comma separated',
    'tool.spring-config-convert.ph': 'Paste application.yml or application.properties…',
    'tool.spring-config-convert.btn.run': 'Convert',
    'tool.spring-config-convert.stat.ready': 'Waiting for input',
    'tool.spring-config-convert.stat.done': 'Converted · {n} keys',
    'tool.spring-config-convert.stat.lossy': 'Converted · {n} keys · lossy: {m}',
    'tool.spring-config-convert.stat.empty': 'Enter configuration text',
    'tool.spring-config-convert.stat.err': 'Conversion failed: ',
    'tool.spring-config-convert.lossy.comment': 'comments dropped',
    'tool.spring-config-convert.lossy.anchor': 'anchors / aliases dropped',
    'tool.spring-config-convert.lossy.multi': 'multi-document dropped',
    'tool.spring-config-convert.lossy.list': 'complex list simplified',
    'tool.spring-config-convert.commaHint': 'Comma mode merged lists; original indexes are dropped',
    'tool.spring-secret-mask.name': 'Config Redactor',
    'tool.spring-secret-mask.desc': 'Mask values of password / token / secret / key fields',
    'tool.spring-secret-mask.title': 'Config Redactor',
    'tool.spring-secret-mask.workDesc': 'Detects sensitive keys locally and replaces values with ****** before you share a config.',
    'tool.spring-secret-mask.ph': 'Paste application.yml / properties / env…',
    'tool.spring-secret-mask.btn.mask': 'Redact',
    'tool.spring-secret-mask.stat.done': 'Redacted {n} values',
    'tool.spring-secret-mask.stat.empty': 'Enter configuration text',
    'tool.spring-secret-mask.stat.none': 'No sensitive key found. Review manually.'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const badge = L('本地运行 · 不上传', 'tool.p0.badge');
  const stripComment = s => String(s).replace(/\s+#.*$/, '').trim();
  const unescapeProp = s => String(s).replace(/\\([.=:#])/g, '$1').replace(/\\n/g, '\n').replace(/\\r/g, '\r');
  const escProp = s => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\r/g, '\\r')
    .replace(/=/g, '\\=').replace(/:/g, '\\:').replace(/#/g, '\\#');
  const yamlScalar = v => {
    const s = String(v);
    if (s === '' || /^\s|\s$/.test(s) || /[:#{}\[\],&*?|>@`%]/.test(s) ||
        /^(true|false|null|~|-?\d+(\.\d+)?)$/i.test(s) || /^[-] /.test(s)) return JSON.stringify(s);
    return s;
  };

  const yamlToPairs = text => {
    const pairs = [], levels = [{ indent: -1, prefix: '' }], counters = {}, lossy = [];
    String(text || '').split(/\r?\n/).forEach((raw, idx) => {
      if (/^\s*#/.test(raw)) { if (lossy.indexOf('comment') < 0) lossy.push(L('注释未保留', 'tool.spring-config-convert.lossy.comment')); return; }
      if (/^\s*---\s*$/.test(raw)) { if (lossy.indexOf('multi') < 0) lossy.push(L('多文档未保留', 'tool.spring-config-convert.lossy.multi')); return; }
      if (/[&*][A-Za-z]/.test(raw) && lossy.indexOf('anchor') < 0) lossy.push(L('锚点 / 别名未保留', 'tool.spring-config-convert.lossy.anchor'));
      const m = raw.match(/^(\s*)(.*)$/), indent = m && m[1] ? m[1].length : 0, body = m ? stripComment(m[2]) : '';
      if (!body) return;
      while (levels.length > 1 && levels[levels.length - 1].indent >= indent) levels.pop();
      const prefix = levels[levels.length - 1].prefix;
      const list = body.match(/^-\s+(.*)$/);
      if (list) {
        const base = prefix || 'item';
        counters[base] = (counters[base] || 0) + 1;
        pairs.push([base + '[' + (counters[base] - 1) + ']', list[1].replace(/^['"]|['"]$/g, '')]);
        return;
      }
      const kv = body.match(/^([^:]+):\s*(.*)$/);
      if (!kv) throw new Error(bi('第 ', 'Line ') + (idx + 1) + bi(' 行无法解析', ' cannot be parsed'));
      let key = kv[1].trim().replace(/^['"]|['"]$/g, '');
      if (!/^[\w.\-\[\]]+$/.test(key)) {
        if (lossy.indexOf('list') < 0) lossy.push(L('复杂 list 已简化', 'tool.spring-config-convert.lossy.list'));
        key = key.replace(/\s+/g, '_');
      }
      const full = prefix ? prefix + '.' + key : key, value = kv[2];
      if (value === '') levels.push({ indent, prefix: full });
      else pairs.push([full, value.replace(/^['"]|['"]$/g, '')]);
    });
    return { pairs, lossy };
  };
  const propsToPairs = text => String(text || '').split(/\r?\n/).reduce((acc, raw) => {
    const line = raw.trim();
    if (!line || /^[#!]/.test(line)) return acc;
    const m = line.match(/^([^=:]+)[=:](.*)$/);
    if (m) acc.push([m[1].trim().replace(/\\([.=:#])/g, '$1'), unescapeProp(m[2].trim())]);
    return acc;
  }, []);
  const segment = s => {
    const m = String(s).match(/^(.+)\[(\d+)\]$/);
    return m ? { key: m[1], index: Number(m[2]) } : { key: String(s), index: -1 };
  };
  const buildTree = pairs => {
    const root = {};
    pairs.forEach(([key, value]) => {
      const parts = String(key).split('.').map(segment);
      let cur = root;
      parts.forEach((p, i) => {
        const last = i === parts.length - 1;
        if (p.index >= 0) {
          if (!Array.isArray(cur[p.key])) cur[p.key] = [];
          if (last) cur[p.key][p.index] = value;
          else {
            if (!cur[p.key][p.index] || typeof cur[p.key][p.index] !== 'object') cur[p.key][p.index] = {};
            cur = cur[p.key][p.index];
          }
        } else if (last) {
          cur[p.key] = value;
        } else {
          if (!cur[p.key] || typeof cur[p.key] !== 'object') cur[p.key] = {};
          cur = cur[p.key];
        }
      });
    });
    return root;
  };
  const renderYaml = (node, indent) => {
    const pad = ' '.repeat(indent);
    if (Array.isArray(node)) return node.map(v => v && typeof v === 'object'
      ? pad + '- ' + renderYaml(v, indent + 2).trim()
      : pad + '- ' + yamlScalar(v)).join('\n');
    return Object.keys(node).map(k => {
      const v = node[k];
      return v && typeof v === 'object' ? pad + k + ':\n' + renderYaml(v, indent + 2) : pad + k + ': ' + yamlScalar(v);
    }).join('\n');
  };
  const commaPairs = pairs => {
    const groups = {};
    const result = pairs.filter(([k, v]) => {
      const m = k.match(/^(.+)\[(\d+)\]$/);
      if (!m) return true;
      (groups[m[1]] = groups[m[1]] || []).push(v);
      return false;
    });
    Object.keys(groups).forEach(k => result.push([k, groups[k].join(',')]));
    return result;
  };

  T.register({
    id: 'spring-config-convert',
    name: L('Spring 配置互转', 'tool.spring-config-convert.name'),
    desc: L('application.yml ↔ application.properties 语义转换', 'tool.spring-config-convert.desc'),
    icon: 'SC', tags: ['spring', 'boot', 'yml', 'yaml', 'properties', '配置'], category: 'backend',
    html: U.work({
      title: L('Spring 配置互转', 'tool.spring-config-convert.title'),
      desc: L('按层级展开配置 key，支持占位符与 list；注释和锚点会提示有损。', 'tool.spring-config-convert.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('转换', 'tool.spring-config-convert.btn.run') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          select(L('转换方向', 'tool.spring-config-convert.dir'), '#dir', [
            ['y2p', L('YAML → Properties', 'tool.spring-config-convert.yaml2props')],
            ['p2y', L('Properties → YAML', 'tool.spring-config-convert.props2yaml')]
          ], 'y2p') +
          select(L('List 输出方式', 'tool.spring-config-convert.listMode'), '#list', [
            ['index', L('索引式 key[0]', 'tool.spring-config-convert.listIndex')],
            ['comma', L('逗号式', 'tool.spring-config-convert.listComma')]
          ], 'index') + '</div>' },
        { label: L('输入', 'helper.input'), body: '<div class="pane-bd">' + U.area('in', L('在此粘贴 application.yml 或 application.properties…', 'tool.spring-config-convert.ph')) + '</div>' }
      ) + outArea(L('输出', 'tool.p0.output'), 'out') +
        '<div class="stat" id="st">' + L('等待输入', 'tool.spring-config-convert.stat.ready') + '</div>'
    }),
    init(root) {
      const run = () => {
        const raw = q(root, '#in').value || '', dir = q(root, '#dir').value;
        if (!raw.trim()) { setStat(root, L('请输入配置内容', 'tool.spring-config-convert.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); return; }
        try {
          let pairs = [], lossy = [];
          if (dir === 'y2p') { const r = yamlToPairs(raw); pairs = r.pairs; lossy = r.lossy; }
          else {
            pairs = propsToPairs(raw);
            if (q(root, '#list').value === 'comma') {
              pairs = commaPairs(pairs);
              lossy.push(L('逗号式已合并 list，原始索引不保留', 'tool.spring-config-convert.commaHint'));
            }
          }
          const out = dir === 'y2p' ? pairs.map(([k, v]) => escProp(k) + '=' + escProp(v)).join('\n') : renderYaml(buildTree(pairs), 0);
          setVal(q(root, '#out'), out);
          setStat(root, lossy.length
            ? I('转换完成 · {n} 个 key · 有损项：{m}', 'tool.spring-config-convert.stat.lossy', { n: pairs.length, m: lossy.join('、') })
            : I('转换完成 · {n} 个 key', 'tool.spring-config-convert.stat.done', { n: pairs.length }), lossy.length ? 'warn' : 'ok');
        } catch (e) {
          setStat(root, L('转换失败：', 'tool.spring-config-convert.stat.err') + (e && e.message ? e.message : 'error'), 'err');
          setVal(q(root, '#out'), '');
        }
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#in'), ''); setVal(q(root, '#out'), ''); setStat(root, L('等待输入', 'tool.spring-config-convert.stat.ready')); });
    }
  });

  const SENSITIVE = /(pass|pwd|secret|token|key|credential|auth)/i;
  T.register({
    id: 'spring-secret-mask',
    name: L('配置脱敏', 'tool.spring-secret-mask.name'),
    desc: L('遮罩 password / token / secret / key 等敏感值', 'tool.spring-secret-mask.desc'),
    icon: '**', tags: ['spring', 'secret', 'mask', '脱敏', 'password'], category: 'backend',
    html: U.work({
      title: L('配置脱敏', 'tool.spring-secret-mask.title'),
      desc: L('本地逐行识别敏感 key，替换为 ******；适合分享配置前检查。', 'tool.spring-secret-mask.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="mask">' + L('脱敏', 'tool.spring-secret-mask.btn.mask') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('输入', 'helper.input'), body: '<div class="pane-bd">' + U.area('in', L('粘贴 application.yml / properties / env…', 'tool.spring-secret-mask.ph')) + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea></div>' }
      ) + '<div class="stat" id="st">' + L('等待输入', 'tool.spring-config-convert.stat.ready') + '</div>'
    }),
    init(root) {
      const mask = () => {
        const raw = q(root, '#in').value || '';
        if (!raw.trim()) { setStat(root, L('请输入配置内容', 'tool.spring-secret-mask.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); return; }
        let count = 0;
        const out = raw.split(/\r?\n/).map(line => {
          const m = line.match(/^(\s*[^=:#]+)([=:])(.*)$/);
          if (!m || !SENSITIVE.test(m[1])) return line;
          count += 1;
          const comment = m[3].match(/(\s+#.*)$/);
          return m[1] + m[2] + ' ******' + (comment ? comment[1] : '');
        }).join('\n');
        setVal(q(root, '#out'), out);
        setStat(root, count ? I('已脱敏 {n} 处', 'tool.spring-secret-mask.stat.done', { n: count }) : L('未发现敏感项，请人工复核', 'tool.spring-secret-mask.stat.none'), count ? 'ok' : 'warn');
      };
      click(q(root, '[data-a="mask"]'), mask);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#in'), ''); setVal(q(root, '#out'), ''); setStat(root, L('等待输入', 'tool.spring-config-convert.stat.ready')); });
    }
  });
})();
