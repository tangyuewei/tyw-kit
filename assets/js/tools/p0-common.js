(function () {
  'use strict';

  const T = window.TywKit;

  if (T && T.i18n) {
    T.i18n.add('zh', {
      'tool.p0.authorized': '仅用于你已授权的系统，请遵守公司策略与当地法律法规。命令由你自行审查并执行。',
      'tool.p0.badge': '本地运行 · 不执行命令',
      'tool.p0.copy': '复制结果',
      'tool.p0.generate': '生成',
      'tool.p0.clear': '清空',
      'tool.p0.empty': '请输入必填项',
      'tool.p0.invalid': '参数不合法：',
      'tool.p0.done': '已生成命令',
      'tool.p0.risk': '风险提示：',
      'tool.p0.confirm': '我已了解风险并确认继续',
      'tool.p0.output': '输出',
      'tool.p0.params': '参数'
    });
    T.i18n.add('en', {
      'tool.p0.authorized': 'For authorized systems only. Follow company policy and local laws. Review and run the command yourself.',
      'tool.p0.badge': 'Runs locally · No execution',
      'tool.p0.copy': 'Copy result',
      'tool.p0.generate': 'Generate',
      'tool.p0.clear': 'Clear',
      'tool.p0.empty': 'Enter the required fields',
      'tool.p0.invalid': 'Invalid input: ',
      'tool.p0.done': 'Command generated',
      'tool.p0.risk': 'Risk: ',
      'tool.p0.confirm': 'I understand the risk and want to continue',
      'tool.p0.output': 'Output',
      'tool.p0.params': 'Parameters'
    });
  }

  const L = (zh, key) => (T && T.i18n ? T.i18n.t(key, zh) : zh);
  const I = (zh, key, vars) => {
    let s = L(zh, key);
    if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(String(vars[k])); });
    return s;
  };
  const bi = (zh, en) => (T && T.i18n && T.i18n.lang === 'en') ? en : zh;

  const q = (root, sel) => {
    try { return root && root.querySelector ? root.querySelector(sel) : null; }
    catch (e) { return null; }
  };
  const qa = (root, sel) => {
    try { return root && root.querySelectorAll ? Array.from(root.querySelectorAll(sel)) : []; }
    catch (e) { return []; }
  };
  const setVal = (el, v) => { if (el) { try { el.value = String(v == null ? '' : v); } catch (e) {} } };
  const setTxt = (el, v) => { if (el) { try { el.textContent = String(v == null ? '' : v); } catch (e) {} } };
  const setStat = (root, msg, cls) => {
    const st = q(root, '#st');
    setTxt(st, msg);
    if (st) { try { st.className = 'stat' + (cls ? ' ' + cls : ''); } catch (e) {} }
  };
  const mount = (el, node) => {
    if (!el || !node) return;
    try {
      if (typeof el.replaceChildren === 'function') el.replaceChildren(node);
      else { setTxt(el, ''); el.appendChild(node); }
    } catch (e) {}
  };
  const dom = (tag, cls, text) => {
    try { return T.ui.dom(tag, cls, text); }
    catch (e) {
      return {
        style: {}, dataset: {}, children: [], value: '', textContent: String(text == null ? '' : text),
        appendChild() {}, setAttribute() {}, addEventListener() {}, remove() {}
      };
    }
  };
  const bind = (el, ev, fn) => { if (el && typeof el.addEventListener === 'function') el.addEventListener(ev, fn); };
  const click = (el, fn) => { if (!el) return; try { el.onclick = fn; } catch (e) { bind(el, 'click', fn); } };
  const checked = (root, sel) => {
    const el = q(root, sel);
    return !!(el && el.checked);
  };
  const val = (root, sel, fallback) => {
    const el = q(root, sel);
    return el && el.value != null ? String(el.value) : String(fallback == null ? '' : fallback);
  };

  const nid = id => String(id == null ? '' : id).replace(/^#/, '');
  const field = (label, id, value, type, ph) => {
    const t = type || 'text';
    return '<div class="field"><label>' + label + '</label>' +
      '<input class="inp" id="' + nid(id) + '" type="' + t + '" value="' + String(value == null ? '' : value).replace(/"/g, '&quot;') + '"' +
      (ph ? ' placeholder="' + String(ph).replace(/"/g, '&quot;') + '"' : '') + '></div>';
  };
  const select = (label, id, options, selected) => {
    const ops = options.map(o => {
      const v = Array.isArray(o) ? o[0] : o;
      const text = Array.isArray(o) ? o[1] : o;
      return '<option value="' + v + '"' + (v === selected ? ' selected' : '') + '>' + text + '</option>';
    }).join('');
    return '<div class="field"><label>' + label + '</label><select class="sel" id="' + nid(id) + '">' + ops + '</select></div>';
  };
  const check = (label, id, on) =>
    '<label class="chk"><input type="checkbox" id="' + nid(id) + '"' + (on ? ' checked' : '') + '><span>' + label + '</span></label>';
  const outArea = (label, id) =>
    '<div class="field" style="margin-top:14px"><label>' + label + '</label>' +
    '<textarea class="ta short" id="' + nid(id) + '" spellcheck="false" readonly></textarea></div>';
  const warnBox = () => '<div class="p0-warn" id="warn" hidden></div>';
  const setWarn = (root, msg) => {
    const el = q(root, '#warn');
    if (!el) return;
    if (msg) {
      setTxt(el, msg);
      try { el.hidden = false; } catch (e) {}
    } else {
      setTxt(el, '');
      try { el.hidden = true; } catch (e) { el.style.display = 'none'; }
    }
  };
  const authorized = () => L('仅用于你已授权的系统，请遵守公司策略与当地法律法规。命令由你自行审查并执行。', 'tool.p0.authorized');
  const shq = value => "'" + String(value == null ? '' : value).replace(/'/g, "'\\''") + "'";
  const validHost = value => /^[A-Za-z0-9._:-]+$/.test(String(value || ''));
  const validPort = value => {
    const n = Number(value);
    return Number.isInteger(n) && n > 0 && n <= 65535;
  };

  window.TywKitP0 = {
    L, I, bi, q, qa, setVal, setTxt, setStat, mount, dom, bind, click,
    checked, val, field, select, check, outArea, warnBox, setWarn,
    authorized, shq, validHost, validPort
  };
})();
