(function () {
  'use strict';

  const T = window.TywKit, U = T.ui, P = window.TywKitP0 || {};
  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const shq = P.shq || (v => "'" + String(v == null ? '' : v).replace(/'/g, "'\\''") + "'");

  const DEF_ZH = {
    'stat.ready': '就绪', 'stat.done': '处理完成', 'stat.empty': '请输入必填项', 'stat.err': '处理失败：',
    'btn.run': '运行', 'btn.copy': '复制结果', 'btn.clear': '清空', 'outPh': '结果…',
    'ph2': '在此输入对比内容…', 'input': '输入', 'output': '输出'
  };
  const DEF_EN = {
    'stat.ready': 'Ready', 'stat.done': 'Done', 'stat.empty': 'Enter the required input', 'stat.err': 'Failed: ',
    'btn.run': 'Run', 'btn.copy': 'Copy result', 'btn.clear': 'Clear', 'outPh': 'Result…',
    'ph2': 'Paste comparison content…', 'input': 'Input', 'output': 'Output'
  };

  function reg(cfg) {
    const id = cfg.id, prefix = 'tool.' + id + '.';
    const zh = Object.assign({}, DEF_ZH, cfg.i18n.zh || {});
    const en = Object.assign({}, DEF_EN, cfg.i18n.en || {});
    const z = {}, e = {};

    const put = (key, zv, ev) => { z[prefix + key] = zv; e[prefix + key] = ev == null ? zv : ev; };
    Object.keys(zh).forEach(key => put(key, zh[key], en[key]));
    Object.keys(en).forEach(key => { if (zh[key] == null) put(key, en[key], en[key]); });

    (cfg.options || []).forEach(o => {
      put('opt.label.' + o.id, o.labelZh || o.id, o.labelEn || o.labelZh || o.id);
      (o.values || []).forEach((v, i) => put('opt.' + o.id + '.' + i, v[1], v[2] == null ? v[1] : v[2]));
    });

    T.i18n.add('zh', z);
    T.i18n.add('en', e);

    const L = (text, key) => T.i18n.t(
      !key ? text : (/^(tool|helper|ui|cat)\./.test(key) ? key : prefix + key), text
    );
    const I = (text, key, vars) => {
      let s = L(text, key);
      if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(String(vars[k])); });
      return s;
    };
    const bi = (a, b) => T.i18n.lang === 'en' ? b : a;

    const optionHTML = o => {
      const label = esc(T.i18n.t(prefix + 'opt.label.' + o.id, o.labelZh || o.id));
      if (o.type === 'check') {
        return '<label class="chk"><input type="checkbox" id="' + esc(o.id) + '"' + (o.default ? ' checked' : '') +
          '><span>' + label + '</span></label>';
      }
      if (o.type === 'select') {
        const ops = (o.values || []).map((v, i) => '<option value="' + esc(v[0]) + '"' +
          (v[0] === o.default ? ' selected' : '') + '>' +
          esc(T.i18n.t(prefix + 'opt.' + o.id + '.' + i, v[1])) + '</option>').join('');
        return '<div class="field"><label>' + label + '</label><select class="sel" id="' + esc(o.id) + '">' + ops + '</select></div>';
      }
      return '<div class="field"><label>' + label + '</label><input class="inp" id="' + esc(o.id) +
        '" value="' + esc(o.default) + '" spellcheck="false"></div>';
    };

    const options = (cfg.options || []).map(optionHTML).join('');
    const leftLabel = T.i18n.t('helper.input', '输入');
    const rightLabel = T.i18n.t('helper.output', '输出');
    const inputBody = '<div class="pane-bd">' + U.area('in', T.i18n.t(prefix + 'ph', zh.ph || '')) + '</div>';
    const rightBody = '<div class="pane-bd">' +
      (cfg.second
        ? U.area('in2', T.i18n.t(prefix + 'ph2', zh.ph2 || ''))
        : '<textarea class="ta short" id="out" spellcheck="false" readonly placeholder="' +
          esc(T.i18n.t(prefix + 'outPh', zh.outPh || '结果…')) + '"></textarea>') + '</div>';
    const panes = U.panes({ label: leftLabel, body: inputBody }, { label: cfg.second ? bi('对比输入', 'Comparison') : rightLabel, body: rightBody });
    const outBlock = cfg.second
      ? '<div class="field" style="margin-top:14px"><label>' + rightLabel +
        '</label><textarea class="ta short" id="out" spellcheck="false" readonly></textarea></div>'
      : '';
    const extra = cfg.extra
      ? '<button class="btn" data-a="extra">' + T.i18n.t(prefix + 'btn.extra', zh['btn.extra'] || '附加') + '</button>'
      : '';

    const html = U.work({
      title: T.i18n.t(prefix + 'title', zh.title || zh.name),
      desc: T.i18n.t(prefix + 'workDesc', zh.workDesc || zh.desc),
      badge: T.i18n.t('helper.localBadge', '本地运行 · 不上传'),
      bar: '<button class="btn pri" data-a="run">' + T.i18n.t(prefix + 'btn.run', zh['btn.run']) + '</button>' +
        extra + '<button class="btn" data-a="copy">' + T.i18n.t(prefix + 'btn.copy', zh['btn.copy']) + '</button>' +
        '<button class="btn danger" data-a="clear">' + T.i18n.t(prefix + 'btn.clear', zh['btn.clear']) + '</button>',
      html: (options ? '<div class="pane-bd">' + options + '</div>' : '') + panes + outBlock +
        '<div class="stat" id="st">' + T.i18n.t(prefix + 'stat.ready', zh['stat.ready']) + '</div>'
    });

    T.register({
      id: id, name: T.i18n.t(prefix + 'name', zh.name), desc: T.i18n.t(prefix + 'desc', zh.desc),
      icon: cfg.icon || id.slice(0, 2).toUpperCase(), tags: cfg.tags || [], category: cfg.category || 'format',
      html: html,
      init(root) {
        const el = sel => root.querySelector(sel);
        const setVal = (node, v) => { if (node) node.value = String(v == null ? '' : v); };
        const setStat = (msg, cls) => {
          const st = el('#st');
          if (st) { st.textContent = String(msg == null ? '' : msg); st.className = 'stat' + (cls ? ' ' + cls : ''); }
        };
        const readOpts = () => (cfg.options || []).reduce((acc, o) => {
          const node = el('#' + o.id);
          acc[o.id] = o.type === 'check' ? !!(node && node.checked) : (node ? node.value : '');
          return acc;
        }, {});

        const run = action => {
          let result;
          try {
            result = cfg.compute({
              text: el('#in') ? el('#in').value || '' : '',
              text2: el('#in2') ? el('#in2').value || '' : '',
              opt: readOpts(), action: action || 'run', L, I, bi, shq, esc, T, P
            });
          } catch (err) {
            result = { out: '', stat: L('处理失败：', 'stat.err') + (err && err.message ? err.message : 'error'), cls: 'err' };
          }
          if (typeof result === 'string') result = { out: result };
          result = result || {};
          setVal(el('#out'), result.out);
          setStat(result.stat == null ? T.i18n.t(prefix + 'stat.done', zh['stat.done']) : result.stat, result.cls);
        };

        const bind = (sel, fn) => {
          const node = el(sel);
          if (node) node.onclick = fn;
        };
        bind('[data-a="run"]', () => run('run'));
        bind('[data-a="extra"]', () => run('extra'));
        bind('[data-a="copy"]', () => U.copy(el('#out') ? el('#out').value : ''));
        bind('[data-a="clear"]', () => {
          setVal(el('#in'), ''); setVal(el('#in2'), ''); setVal(el('#out'), '');
          setStat(T.i18n.t(prefix + 'stat.ready', zh['stat.ready']));
        });
      }
    });
  }

  window.TywKitRoadmap = { reg, esc, shq };
})();
