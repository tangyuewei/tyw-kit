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
  const L = (zh, key) => I(key, zh);
  const I18N_ZH = {"tool.cron.name": "Cron 速查", "tool.cron.desc": "五段表达式说明与常用模板", "tool.cron.copy": "复制输入框", "tool.cron.natural": "生成自然语言描述", "tool.cron.f1": "字段 1", "tool.cron.f2": "字段 2", "tool.cron.f3": "字段 3", "tool.cron.f4": "字段 4", "tool.cron.f5": "字段 5", "tool.cron.min": "分钟 · 0–59", "tool.cron.hour": "小时 · 0–23", "tool.cron.dom": "日 · 1–31", "tool.cron.mon": "月 · 1–12", "tool.cron.dow": "星期 · 0–7（0/7=周日）", "tool.cron.p1": "每 5 分钟", "tool.cron.p2": "每小时整点", "tool.cron.p3": "每天 02:00", "tool.cron.p4": "工作日 09:00", "tool.cron.p5": "每周五 18:30", "tool.cron.p6": "每月 1 日 00:00", "tool.cron.p7": "每年 1 月 1 日", "tool.cron.p8": "工作日 9–18 点每 15 分钟", "tool.cron.foot": "说明：部分系统（如 Quartz）使用 6–7 段表达式，含秒与年；此处仅覆盖标准 5 段格式。", "tool.cron.badFields": "需为 5 段表达式，当前 ", "tool.cron.fieldSuffix": " 段", "tool.cron.clickCopy": " · 点击复制", "tool.cron.naturalPrefix": "自然语言：", "tool.cron.naturalSuffix": "（本地模板生成，仅供速查）", "tool.cron.notified": "已生成自然语言描述", "tool.cron.workDesc": "五段式 Cron 字段含义与高频表达式，点击卡片复制。", "tool.cron.badge": "本地运行", "tool.cron.exprLabel": "表达式", "tool.cron.fieldName.minute": "分钟", "tool.cron.fieldName.hour": "小时", "tool.cron.fieldName.day": "天", "tool.cron.fieldName.month": "月", "tool.cron.fieldName.weekday": "星期", "tool.cron.fieldLine": "{name}: {value}", "tool.cron.everyField": "每{name}", "tool.cron.weekday.0": "周日", "tool.cron.weekday.1": "周一", "tool.cron.weekday.2": "周二", "tool.cron.weekday.3": "周三", "tool.cron.weekday.4": "周四", "tool.cron.weekday.5": "周五", "tool.cron.weekday.6": "周六", "tool.cron.weekday.7": "周日", "tool.cron.nat.everyNUnit": "每 {n} {unit}", "tool.cron.nat.onTheHour": "整点", "tool.cron.nat.minuteAt": "第 {n} 分", "tool.cron.nat.everyHour": "每小时", "tool.cron.nat.hourRange": "{n} 点区间内", "tool.cron.nat.hourAt": "{n} 点", "tool.cron.nat.everyMinute": "每分钟", "tool.cron.nat.dailyAt": "每天 {time} 执行", "tool.cron.nat.weekdayAt": "{day} {time} 执行", "tool.cron.nat.weekdayExecute": "{day} 执行", "tool.cron.nat.yearlyAt": "每年 {mon} 月 {dom} 日 {time} 执行", "tool.cron.nat.monthlyAt": "每月 {dom} 日 {time} 执行", "tool.cron.nat.once": "执行一次", "tool.cron.nat.fallback": "分钟({mi}) · 小时({hr}) · 日({dom}) · 月({mon}) · 星期({dow}) 时执行"};
  const I18N_EN = {"tool.cron.name": "Cron Quick Reference", "tool.cron.desc": "Five-field expression guide and common templates", "tool.cron.copy": "Copy expression", "tool.cron.natural": "Generate plain-language description", "tool.cron.f1": "Field 1", "tool.cron.f2": "Field 2", "tool.cron.f3": "Field 3", "tool.cron.f4": "Field 4", "tool.cron.f5": "Field 5", "tool.cron.min": "Minute · 0–59", "tool.cron.hour": "Hour · 0–23", "tool.cron.dom": "Day · 1–31", "tool.cron.mon": "Month · 1–12", "tool.cron.dow": "Weekday · 0–7 (0/7=Sun)", "tool.cron.p1": "Every 5 minutes", "tool.cron.p2": "Every hour on the hour", "tool.cron.p3": "Daily at 02:00", "tool.cron.p4": "Weekdays at 09:00", "tool.cron.p5": "Every Friday at 18:30", "tool.cron.p6": "Monthly on the 1st at 00:00", "tool.cron.p7": "Yearly on Jan 1", "tool.cron.p8": "Weekdays every 15 min, 9–18", "tool.cron.foot": "Note: some systems (e.g. Quartz) use 6–7 fields with seconds/year; only standard 5-field syntax is covered.", "tool.cron.badFields": "Expected 5 fields, got ", "tool.cron.fieldSuffix": " fields", "tool.cron.clickCopy": " · click to copy", "tool.cron.naturalPrefix": "Plain language: ", "tool.cron.naturalSuffix": "(local template, quick reference only)", "tool.cron.notified": "Plain-language description generated", "tool.cron.workDesc": "Five-field Cron reference with common expressions; click a card to copy.", "tool.cron.badge": "Local only", "tool.cron.exprLabel": "Expression", "tool.cron.fieldName.minute": "minute", "tool.cron.fieldName.hour": "hour", "tool.cron.fieldName.day": "day", "tool.cron.fieldName.month": "month", "tool.cron.fieldName.weekday": "weekday", "tool.cron.fieldLine": "{name}: {value}", "tool.cron.everyField": "every {name}", "tool.cron.weekday.0": "Sunday", "tool.cron.weekday.1": "Monday", "tool.cron.weekday.2": "Tuesday", "tool.cron.weekday.3": "Wednesday", "tool.cron.weekday.4": "Thursday", "tool.cron.weekday.5": "Friday", "tool.cron.weekday.6": "Saturday", "tool.cron.weekday.7": "Sunday", "tool.cron.nat.everyNUnit": "every {n} {unit}", "tool.cron.nat.onTheHour": "on the hour", "tool.cron.nat.minuteAt": "minute {n}", "tool.cron.nat.everyHour": "every hour", "tool.cron.nat.hourRange": "during the {n} o'clock range", "tool.cron.nat.hourAt": "at {n}:00", "tool.cron.nat.everyMinute": "every minute", "tool.cron.nat.dailyAt": "daily at {time}", "tool.cron.nat.weekdayAt": "every {day} at {time}", "tool.cron.nat.weekdayExecute": "every {day}", "tool.cron.nat.yearlyAt": "yearly on {mon}/{dom} at {time}", "tool.cron.nat.monthlyAt": "monthly on day {dom} at {time}", "tool.cron.nat.once": "once", "tool.cron.nat.fallback": "minute({mi}) · hour({hr}) · day({dom}) · month({mon}) · weekday({dow})"};
  T.i18n.add('zh', I18N_ZH);
  T.i18n.add('en', I18N_EN);
  T.i18n.add('zh', {
    'tool.common.badge': '本地运行',
    'tool.uuid.name': 'UUID 生成器', 'tool.uuid.desc': '批量生成 RFC 4122 v4 UUID',
    'tool.uuid.title': 'UUID 生成器', 'tool.uuid.workDesc': '使用浏览器加密随机数，批量生成 v4 UUID。',
    'tool.uuid.gen': '生成', 'tool.uuid.copyAll': '全部复制', 'tool.common.clear': '清空',
    'tool.uuid.count': '生成数量', 'tool.uuid.upper': '大写', 'tool.uuid.brace': '带花括号',
    'tool.uuid.result': '结果…', 'tool.uuid.waiting': '等待生成',
    'tool.uuid.generated': '已生成 {n} 个 UUID', 'tool.uuid.cleared': '已清空',
    'tool.password.name': '密码生成器', 'tool.password.desc': '可配置字符集，显示熵值与强度',
    'tool.password.title': '密码生成器', 'tool.password.workDesc': '使用 crypto.getRandomValues 生成，无模式可预测。',
    'tool.password.regenerate': '重新生成', 'tool.common.copy': '复制', 'tool.password.length': '长度',
    'tool.password.lower': '小写', 'tool.password.upper2': '大写', 'tool.password.digit': '数字',
    'tool.password.symbol': '符号', 'tool.password.noAmbiguous': '排除易混淆字符',
    'tool.password.waiting': '等待生成', 'tool.password.needOne': '请至少选择一种字符集',
    'tool.password.entropy': '熵值 ≈ {e} bit · 池大小 {n} · {s}', 'tool.password.strong': '强',
    'tool.password.medium': '中', 'tool.password.weak': '弱',
    'tool.timestamp.name': '时间戳转换', 'tool.timestamp.desc': '秒/毫秒与日期互转，含相对时间',
    'tool.timestamp.title': '时间戳转换', 'tool.timestamp.workDesc': '自动识别秒级或毫秒级时间戳，支持本地与 UTC 显示。',
    'tool.timestamp.convert': '转换', 'tool.timestamp.now': '当前时间',
    'tool.timestamp.label': '时间戳（秒 / 毫秒）或日期字符串', 'tool.timestamp.ph': '1700000000 或 2026-12-08 16:00:00',
    'tool.timestamp.dateToTs': '日期 → 时间戳', 'tool.timestamp.result': '结果',
    'tool.timestamp.waiting': '等待输入', 'tool.timestamp.ms': '毫秒时间戳', 'tool.timestamp.sec': '秒级时间戳',
    'tool.timestamp.local': '本地时间', 'tool.timestamp.utc': 'UTC 时间', 'tool.timestamp.relative': '相对现在',
    'tool.timestamp.done': '转换完成', 'tool.timestamp.invalid': '无效时间',
    'tool.timestamp.needInput': '请输入时间戳或日期', 'tool.timestamp.failed': '转换失败：{msg}',
    'tool.timestamp.ago': '{n} {u}前', 'tool.timestamp.later': '{n} {u}后',
    'tool.timestamp.secUnit': '秒', 'tool.timestamp.minUnit': '分钟', 'tool.timestamp.hourUnit': '小时', 'tool.timestamp.dayUnit': '天',
    'tool.color.name': '颜色转换', 'tool.color.desc': 'HEX / RGB / HSL 互转与对比色',
    'tool.color.title': '颜色转换', 'tool.color.workDesc': '选择颜色或输入任意格式，实时互转。',
    'tool.color.copyHex': '复制 HEX', 'tool.color.copyRgb': '复制 RGB', 'tool.color.random': '随机颜色',
    'tool.color.idealText': '理想文字色', 'tool.color.ready': '就绪',
    'tool.color.hexNeed6': 'HEX 需为 6 位十六进制', 'tool.color.updated': '已更新'
  });
  T.i18n.add('en', {
    'tool.common.badge': 'Runs locally',
    'tool.uuid.name': 'UUID Generator', 'tool.uuid.desc': 'Batch-generate RFC 4122 v4 UUIDs',
    'tool.uuid.title': 'UUID Generator', 'tool.uuid.workDesc': 'Uses browser crypto RNG to batch-generate v4 UUIDs.',
    'tool.uuid.gen': 'Generate', 'tool.uuid.copyAll': 'Copy all', 'tool.common.clear': 'Clear',
    'tool.uuid.count': 'Count', 'tool.uuid.upper': 'Uppercase', 'tool.uuid.brace': 'With braces',
    'tool.uuid.result': 'Result…', 'tool.uuid.waiting': 'Waiting to generate',
    'tool.uuid.generated': 'Generated {n} UUIDs', 'tool.uuid.cleared': 'Cleared',
    'tool.password.name': 'Password Generator', 'tool.password.desc': 'Configurable charset with entropy and strength',
    'tool.password.title': 'Password Generator', 'tool.password.workDesc': 'Generated with crypto.getRandomValues — no predictable pattern.',
    'tool.password.regenerate': 'Regenerate', 'tool.common.copy': 'Copy', 'tool.password.length': 'Length',
    'tool.password.lower': 'Lowercase', 'tool.password.upper2': 'Uppercase', 'tool.password.digit': 'Digits',
    'tool.password.symbol': 'Symbols', 'tool.password.noAmbiguous': 'Exclude ambiguous characters',
    'tool.password.waiting': 'Waiting to generate', 'tool.password.needOne': 'Select at least one charset',
    'tool.password.entropy': 'Entropy ≈ {e} bit · pool {n} · {s}', 'tool.password.strong': 'Strong',
    'tool.password.medium': 'Medium', 'tool.password.weak': 'Weak',
    'tool.timestamp.name': 'Timestamp Converter', 'tool.timestamp.desc': 'Seconds/milliseconds ↔ date, with relative time',
    'tool.timestamp.title': 'Timestamp Converter', 'tool.timestamp.workDesc': 'Auto-detects seconds or milliseconds; local and UTC display.',
    'tool.timestamp.convert': 'Convert', 'tool.timestamp.now': 'Current time',
    'tool.timestamp.label': 'Timestamp (s / ms) or date string', 'tool.timestamp.ph': '1700000000 or 2026-12-08 16:00:00',
    'tool.timestamp.dateToTs': 'Date → timestamp', 'tool.timestamp.result': 'Result',
    'tool.timestamp.waiting': 'Waiting for input', 'tool.timestamp.ms': 'Milliseconds', 'tool.timestamp.sec': 'Seconds',
    'tool.timestamp.local': 'Local time', 'tool.timestamp.utc': 'UTC time', 'tool.timestamp.relative': 'Relative to now',
    'tool.timestamp.done': 'Converted', 'tool.timestamp.invalid': 'Invalid time',
    'tool.timestamp.needInput': 'Enter a timestamp or date', 'tool.timestamp.failed': 'Conversion failed: {msg}',
    'tool.timestamp.ago': '{n} {u} ago', 'tool.timestamp.later': 'in {n} {u}',
    'tool.timestamp.secUnit': 's', 'tool.timestamp.minUnit': 'min', 'tool.timestamp.hourUnit': 'h', 'tool.timestamp.dayUnit': 'd',
    'tool.color.name': 'Color Converter', 'tool.color.desc': 'HEX / RGB / HSL conversion and contrast color',
    'tool.color.title': 'Color Converter', 'tool.color.workDesc': 'Pick a color or enter any format for live conversion.',
    'tool.color.copyHex': 'Copy HEX', 'tool.color.copyRgb': 'Copy RGB', 'tool.color.random': 'Random color',
    'tool.color.idealText': 'Ideal text color', 'tool.color.ready': 'Ready',
    'tool.color.hexNeed6': 'HEX must be 6 hex digits', 'tool.color.updated': 'Updated'
  });
  const t = (key, zh, vars) => I(key, zh, vars);

  T.register({
    id: 'uuid', name: t('tool.uuid.name', 'UUID 生成器'), desc: t('tool.uuid.desc', '批量生成 RFC 4122 v4 UUID'), icon: 'ID', tags: ['uuid', 'guid', '生成', 'generator'], category: 'gen',
    html: U.work({
      title: t('tool.uuid.title', 'UUID 生成器'), desc: t('tool.uuid.workDesc', '使用浏览器加密随机数，批量生成 v4 UUID。'), badge: t('tool.common.badge', '本地运行'),
      bar: '<button class="btn pri" data-a="gen">' + t('tool.uuid.gen', '生成') + '</button><button class="btn" data-a="copy">' + t('tool.uuid.copyAll', '全部复制') + '</button><button class="btn danger" data-a="clear">' + t('tool.common.clear', '清空') + '</button>',
      html: '<div class="row"><div class="field"><label>' + t('tool.uuid.count', '生成数量') + '</label><input class="inp" id="cnt" type="number" value="10" min="1" max="500" style="width:120px"></div>' +
        '<label class="chk"><input type="checkbox" id="up"> ' + t('tool.uuid.upper', '大写') + '</label><label class="chk"><input type="checkbox" id="brace"> ' + t('tool.uuid.brace', '带花括号') + '</label></div>' +
        '<div class="pane"><div class="pane-bd">' + U.area('out', t('tool.uuid.result', '结果…')) + '</div></div><div class="stat" id="st">' + t('tool.uuid.waiting', '等待生成') + '</div>'
    }),
    init(root) {
      const out = root.querySelector('#out'), st = root.querySelector('#st');
      const v4 = () => {
        const b = new Uint8Array(16); crypto.getRandomValues(b);
        b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
        const h = Array.from(b).map(x => x.toString(16).padStart(2, '0'));
        return h.slice(0, 4).join('') + '-' + h.slice(4, 6).join('') + '-' + h.slice(6, 8).join('') + '-' + h.slice(8, 10).join('') + '-' + h.slice(10).join('');
      };
      const gen = () => {
        const n = Math.min(500, Math.max(1, parseInt(root.querySelector('#cnt').value, 10) || 10));
        const up = root.querySelector('#up').checked, brace = root.querySelector('#brace').checked;
        out.value = Array.from({ length: n }, () => {
          let s = v4(); if (up) s = s.toUpperCase(); if (brace) s = '{' + s + '}'; return s;
        }).join('\n');
        st.textContent = t('tool.uuid.generated', '已生成 {n} 个 UUID', { n: n }); st.className = 'stat ok';
      };
      root.querySelector('[data-a="gen"]').onclick = gen;
      root.querySelector('[data-a="copy"]').onclick = () => U.copy(out.value);
      root.querySelector('[data-a="clear"]').onclick = () => { out.value = ''; st.textContent = t('tool.uuid.cleared', '已清空'); st.className = 'stat'; };
      gen();
    }
  });

  T.register({
    id: 'password', name: t('tool.password.name', '密码生成器'), desc: t('tool.password.desc', '可配置字符集，显示熵值与强度'), icon: '***', tags: ['密码', '随机', '安全', 'password'], category: 'gen',
    html: U.work({
      title: t('tool.password.title', '密码生成器'), desc: t('tool.password.workDesc', '使用 crypto.getRandomValues 生成，无模式可预测。'), badge: t('tool.common.badge', '本地运行'),
      bar: '<button class="btn pri" data-a="gen">' + t('tool.password.regenerate', '重新生成') + '</button><button class="btn" data-a="copy">' + t('tool.common.copy', '复制') + '</button>',
      html: '<div class="row"><div class="field"><label>' + t('tool.password.length', '长度') + '</label><input class="inp" id="len" type="number" value="20" min="4" max="128" style="width:90px"></div>' +
        '<label class="chk"><input type="checkbox" data-set="lower" checked> ' + t('tool.password.lower', '小写') + '</label>' +
        '<label class="chk"><input type="checkbox" data-set="upper" checked> ' + t('tool.password.upper2', '大写') + '</label>' +
        '<label class="chk"><input type="checkbox" data-set="digit" checked> ' + t('tool.password.digit', '数字') + '</label>' +
        '<label class="chk"><input type="checkbox" data-set="sym" checked> ' + t('tool.password.symbol', '符号') + '</label>' +
        '<label class="chk"><input type="checkbox" id="noamb"> ' + t('tool.password.noAmbiguous', '排除易混淆字符') + '</label></div>' +
        '<div class="pane"><div class="pane-bd"><pre class="out" id="pw" style="font-size:20px;letter-spacing:2px">—</pre>' +
        '<div class="bar-strength"><i id="bar" style="width:0"></i></div><div class="stat" id="st" style="border:0;padding-left:0">' + t('tool.password.waiting', '等待生成') + '</div></div></div>'
    }),
    init(root) {
      const pw = root.querySelector('#pw'), bar = root.querySelector('#bar'), st = root.querySelector('#st');
      const SETS = { lower: 'abcdefghjkmnpqrstuvwxyz', upper: 'ABCDEFGHJKMNPQRSTUVWXYZ', digit: '23456789', sym: '!@#$%^&*()-_=+[]{}?.' };
      const gen = () => {
        const len = Math.min(128, Math.max(4, parseInt(root.querySelector('#len').value, 10) || 20));
        let pool = Object.keys(SETS).filter(k => root.querySelector('[data-set="' + k + '"]').checked).map(k => SETS[k]).join('');
        if (root.querySelector('#noamb').checked) pool = pool.replace(/[lI1Oo0]/g, '');
        if (!pool) { st.textContent = t('tool.password.needOne', '请至少选择一种字符集'); st.className = 'stat err'; return; }
        const bytes = new Uint32Array(len); crypto.getRandomValues(bytes);
        let s = ''; for (let k = 0; k < len; k++) s += pool[bytes[k] % pool.length];
        pw.textContent = s;
        const entropy = Math.round(len * Math.log2(pool.length));
        bar.style.width = Math.min(100, Math.round(entropy / 2)) + '%';
        bar.style.background = entropy >= 80 ? 'var(--green)' : entropy >= 50 ? 'var(--amber)' : 'var(--red)';
        const strength = entropy >= 80 ? t('tool.password.strong', '强') : entropy >= 50 ? t('tool.password.medium', '中') : t('tool.password.weak', '弱');
        st.textContent = t('tool.password.entropy', '熵值 ≈ {e} bit · 池大小 {n} · {s}', { e: entropy, n: pool.length, s: strength });
        st.className = 'stat ok';
      };
      root.querySelector('[data-a="gen"]').onclick = gen;
      root.querySelector('[data-a="copy"]').onclick = () => U.copy(pw.textContent);
      root.querySelectorAll('input').forEach(el => el.onchange = gen);
      gen();
    }
  });

  T.register({
    id: 'timestamp', name: t('tool.timestamp.name', '时间戳转换'), desc: t('tool.timestamp.desc', '秒/毫秒与日期互转，含相对时间'), icon: 'T', tags: ['时间', 'timestamp', '日期', 'time'], category: 'gen',
    html: U.work({
      title: t('tool.timestamp.title', '时间戳转换'), desc: t('tool.timestamp.workDesc', '自动识别秒级或毫秒级时间戳，支持本地与 UTC 显示。'), badge: t('tool.common.badge', '本地运行'),
      bar: '<button class="btn pri" data-a="conv">' + t('tool.timestamp.convert', '转换') + '</button><button class="btn" data-a="now">' + t('tool.timestamp.now', '当前时间') + '</button><button class="btn" data-a="copy">' + t('tool.common.copy', '复制') + '</button>',
      html: '<div class="row"><div class="field" style="flex:1;min-width:220px"><label>' + t('tool.timestamp.label', '时间戳（秒 / 毫秒）或日期字符串') + '</label>' +
        '<input class="inp" id="in" placeholder="' + t('tool.timestamp.ph', '1700000000 或 2026-12-08 16:00:00') + '"></div>' +
        '<div class="field"><label>' + t('tool.timestamp.dateToTs', '日期 → 时间戳') + '</label><input class="inp" id="dt" type="datetime-local"></div></div>' +
        '<div class="pane"><div class="pane-bd"><dl class="kv" id="res"><dt>' + t('tool.timestamp.result', '结果') + '</dt><dd class="mono">—</dd></dl></div></div><div class="stat" id="st">' + t('tool.timestamp.waiting', '等待输入') + '</div>'
    }),
    init(root) {
      const i = root.querySelector('#in'), dt = root.querySelector('#dt'), res = root.querySelector('#res'), st = root.querySelector('#st');
      const rel = ms => {
        const d = Date.now() - ms, a = Math.abs(d);
        const tmpl = d > 0 ? 'tool.timestamp.ago' : 'tool.timestamp.later';
        if (a < 60000) return t(tmpl, d > 0 ? '{n} {u}前' : '{n} {u}后', { n: Math.round(a / 1000), u: t('tool.timestamp.secUnit', '秒') });
        if (a < 3600000) return t(tmpl, d > 0 ? '{n} {u}前' : '{n} {u}后', { n: Math.round(a / 60000), u: t('tool.timestamp.minUnit', '分钟') });
        if (a < 86400000) return t(tmpl, d > 0 ? '{n} {u}前' : '{n} {u}后', { n: Math.round(a / 3600000), u: t('tool.timestamp.hourUnit', '小时') });
        return t(tmpl, d > 0 ? '{n} {u}前' : '{n} {u}后', { n: Math.round(a / 86400000), u: t('tool.timestamp.dayUnit', '天') });
      };
      const render = ms => {
        const d = new Date(ms);
        if (isNaN(d.getTime())) throw new Error(t('tool.timestamp.invalid', '无效时间'));
        res.replaceChildren();
        [[t('tool.timestamp.ms', '毫秒时间戳'), String(ms)], [t('tool.timestamp.sec', '秒级时间戳'), String(Math.floor(ms / 1000))],
         [t('tool.timestamp.local', '本地时间'), d.toLocaleString(T.i18n.lang === 'en' ? 'en-US' : 'zh-CN')],
         [t('tool.timestamp.utc', 'UTC 时间'), d.toISOString()], [t('tool.timestamp.relative', '相对现在'), rel(ms)]
        ].forEach(([k, v]) => {
          const a = document.createElement('dt'), b = document.createElement('dd');
          a.textContent = k; b.textContent = v; b.className = 'mono';
          res.appendChild(a); res.appendChild(b);
        });
        st.textContent = t('tool.timestamp.done', '转换完成'); st.className = 'stat ok';
      };
      const conv = () => {
        try {
          const s = i.value.trim();
          if (!s) throw new Error(t('tool.timestamp.needInput', '请输入时间戳或日期'));
          let ms;
          if (/^\d+$/.test(s)) { const n = Number(s); ms = s.length <= 10 ? n * 1000 : n; }
          else ms = new Date(s).getTime();
          render(ms);
        } catch (e) { st.textContent = t('tool.timestamp.failed', '转换失败：{msg}', { msg: e.message }); st.className = 'stat err'; }
      };
      root.querySelector('[data-a="conv"]').onclick = conv;
      root.querySelector('[data-a="now"]').onclick = () => { i.value = String(Date.now()); conv(); };
      root.querySelector('[data-a="copy"]').onclick = () => U.copy(Array.from(res.children).map(n => n.textContent).join('\n'));
      dt.onchange = () => { if (dt.value) { i.value = String(new Date(dt.value).getTime()); conv(); } };
      i.value = String(Date.now()); conv();
    }
  });

  T.register({
    id: 'color', name: t('tool.color.name', '颜色转换'), desc: t('tool.color.desc', 'HEX / RGB / HSL 互转与对比色'), icon: '◐', tags: ['颜色', 'hex', 'rgb', 'color'], category: 'gen',
    html: U.work({
      title: t('tool.color.title', '颜色转换'), desc: t('tool.color.workDesc', '选择颜色或输入任意格式，实时互转。'), badge: t('tool.common.badge', '本地运行'),
      bar: '<button class="btn" data-a="copyhex">' + t('tool.color.copyHex', '复制 HEX') + '</button><button class="btn" data-a="copyrgb">' + t('tool.color.copyRgb', '复制 RGB') + '</button><button class="btn pri" data-a="random">' + t('tool.color.random', '随机颜色') + '</button>',
      html: '<div class="row"><input type="color" id="pick" value="#22d3ee" style="width:64px;height:40px;border:1px solid var(--line2);border-radius:8px;background:transparent;cursor:pointer">' +
        '<div class="field" style="flex:1;min-width:140px"><label>HEX</label><input class="inp" id="hex" value="#22d3ee"></div></div>' +
        '<div class="swatch" id="sw"><span id="swtxt">#22d3ee</span></div>' +
        '<div class="tw-grid"><section class="pane"><div class="pane-hd">RGB</div><div class="pane-bd"><div class="row">' +
        ['r', 'g', 'b'].map(c => '<div class="field" style="flex:1"><label>' + c.toUpperCase() + '</label><input class="inp" type="number" min="0" max="255" id="' + c + '"></div>').join('') +
        '</div><pre class="out" id="rgbout">—</pre></div></section>' +
        '<section class="pane"><div class="pane-hd">HSL</div><div class="pane-bd"><dl class="kv">' +
        '<dt>HSL</dt><dd class="mono" id="hslout">—</dd><dt>' + t('tool.color.idealText', '理想文字色') + '</dt><dd class="mono" id="contrast">—</dd></dl></div></section></div>' +
        '<div class="stat" id="st">' + t('tool.color.ready', '就绪') + '</div>'
    }),
    init(root) {
      const pick = root.querySelector('#pick'), hex = root.querySelector('#hex');
      const R = root.querySelector('#r'), G = root.querySelector('#g'), B = root.querySelector('#b');
      const render = (r, g, b) => {
        const h = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
        R.value = r; G.value = g; B.value = b; pick.value = h; hex.value = h;
        const sw = root.querySelector('#sw');
        sw.style.background = h;
        root.querySelector('#swtxt').textContent = h;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        sw.style.color = lum > 0.55 ? '#000' : '#fff';
        root.querySelector('#contrast').textContent = lum > 0.55 ? '#000000' : '#ffffff';
        root.querySelector('#rgbout').textContent = 'rgb(' + r + ', ' + g + ', ' + b + ')';
        const rn = r / 255, gn = g / 255, bn = b / 255;
        const mx = Math.max(rn, gn, bn), mn = Math.min(rn, gn, bn), d = mx - mn;
        let hue = 0;
        if (d) {
          if (mx === rn) hue = ((gn - bn) / d) % 6;
          else if (mx === gn) hue = (bn - rn) / d + 2;
          else hue = (rn - gn) / d + 4;
          hue *= 60; if (hue < 0) hue += 360;
        }
        const l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
        root.querySelector('#hslout').textContent = 'hsl(' + Math.round(hue) + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%)';
      };
      const fromHex = () => {
        const m = hex.value.trim().replace('#', '');
        const st = root.querySelector('#st');
        if (!/^[0-9a-fA-F]{6}$/.test(m)) { st.textContent = t('tool.color.hexNeed6', 'HEX 需为 6 位十六进制'); st.className = 'stat err'; return; }
        render(parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4, 6), 16));
        st.textContent = t('tool.color.updated', '已更新'); st.className = 'stat ok';
      };
      hex.onchange = fromHex;
      pick.oninput = () => { const h = pick.value; render(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)); };
      [R, G, B].forEach(el => el.onchange = () => render(
        Math.min(255, Math.max(0, +R.value || 0)), Math.min(255, Math.max(0, +G.value || 0)), Math.min(255, Math.max(0, +B.value || 0))));
      root.querySelector('[data-a="copyhex"]').onclick = () => U.copy(hex.value);
      root.querySelector('[data-a="copyrgb"]').onclick = () => U.copy(root.querySelector('#rgbout').textContent);
      root.querySelector('[data-a="random"]').onclick = () => { const a = new Uint8Array(3); crypto.getRandomValues(a); render(a[0], a[1], a[2]); };
      fromHex();
    }
  });

  T.register({
    id: 'cron', name: L("Cron 速查","tool.cron.name"), desc: L("五段表达式说明与常用模板","tool.cron.desc"), icon: '*', tags: ['cron', '定时', '表达式', '任务', 'schedule'], category: 'backend',
    html: U.work({
      title: L("Cron 速查","tool.cron.name"), desc: L('五段式 Cron 字段含义与高频表达式，点击卡片复制。','tool.cron.workDesc'), badge: L('本地运行','tool.cron.badge'),
      bar: '<button class="btn pri" data-a="copy">' + L("复制输入框","tool.cron.copy") + '</button><button class="btn" data-a="natural">' + L("生成自然语言描述","tool.cron.natural") + '</button>',
      html: '<div class="field" style="margin-bottom:18px"><label>' + L('表达式','tool.cron.exprLabel') + '</label><input class="inp" id="expr" value="0 2 * * *"></div>' +
        '<div class="tw-grid"><section class="pane"><div class="pane-hd">FIELD MEANING</div><div class="pane-bd"><dl class="kv">' +
        '<dt>' + L('字段 1','tool.cron.f1') + '</dt><dd>' + L('分钟 · 0–59','tool.cron.min') + '</dd><dt>' + L('字段 2','tool.cron.f2') + '</dt><dd>' + L('小时 · 0–23','tool.cron.hour') + '</dd>' +
        '<dt>' + L('字段 3','tool.cron.f3') + '</dt><dd>' + L('日 · 1–31','tool.cron.dom') + '</dd><dt>' + L('字段 4','tool.cron.f4') + '</dt><dd>' + L('月 · 1–12','tool.cron.mon') + '</dd>' +
        '<dt>' + L('字段 5','tool.cron.f5') + '</dt><dd>' + L('星期 · 0–7（0/7=周日）','tool.cron.dow') + '</dd></dl>' +
        '<pre class="out" id="desc" style="margin-top:14px">—</pre>' +
        '<pre class="out" id="nldesc" style="margin-top:10px">—</pre></div></section>' +
        '<section class="pane"><div class="pane-hd">COMMON PRESETS</div><div class="pane-bd"><div class="presets" id="presets"></div></div></section></div>' +
        '<p style="font-size:11px;color:var(--muted);margin-top:14px">' + L("说明：部分系统（如 Quartz）使用 6–7 段表达式，含秒与年；此处仅覆盖标准 5 段格式。","tool.cron.foot") + '</p>'
    }),
    init(root) {
      const expr = root.querySelector('#expr'), desc = root.querySelector('#desc');
      const presets = [
        ['*/5 * * * *', L('每 5 分钟','tool.cron.p1')], ['0 * * * *', L('每小时整点','tool.cron.p2')], ['0 2 * * *', L('每天 02:00','tool.cron.p3')],
        ['0 9 * * 1-5', L('工作日 09:00','tool.cron.p4')], ['30 18 * * 5', L('每周五 18:30','tool.cron.p5')], ['0 0 1 * *', L('每月 1 日 00:00','tool.cron.p6')],
        ['0 0 1 1 *', L('每年 1 月 1 日','tool.cron.p7')], ['*/15 9-18 * * 1-5', L('工作日 9–18 点每 15 分钟','tool.cron.p8')]
      ];
      const box = root.querySelector('#presets');
      const describe = () => {
        const p = expr.value.trim().split(/\s+/);
        if (p.length !== 5) { desc.textContent = L("需为 5 段表达式，当前 ","tool.cron.badFields") + p.length + L(" 段","tool.cron.fieldSuffix"); return; }
        const names = [L('分钟','tool.cron.fieldName.minute'), L('小时','tool.cron.fieldName.hour'), L('日','tool.cron.fieldName.day'), L('月','tool.cron.fieldName.month'), L('星期','tool.cron.fieldName.weekday')];
        desc.textContent = p.map((v, k) => I('tool.cron.fieldLine','{name}: {value}', { name: names[k], value: v === '*' ? I('tool.cron.everyField','每{name}', { name: names[k] }) : v })).join('\n');
      };
      presets.forEach(([e, name]) => {
        const b = document.createElement('button');
        b.className = 'preset';
        b.innerHTML = '<b>' + e + '</b><small>' + name + L(" · 点击复制","tool.cron.clickCopy") + '</small>';
        b.onclick = () => { expr.value = e; describe(); U.copy(e); };
        box.appendChild(b);
      });
      const natural = () => {
        const p = expr.value.trim().split(/\s+/);
        const el = root.querySelector('#nldesc');
        if (p.length !== 5) { el.textContent = L("需为 5 段表达式，当前 ","tool.cron.badFields") + p.length + L(" 段","tool.cron.fieldSuffix"); return; }
        const [mi, hr, dom, mon, dow] = p;
        const step = (v, key, zh) => /^\*\/(\d+)$/.test(v) ? I('tool.cron.nat.everyNUnit','每 {n} {unit}', { n: RegExp.$1, unit: L(zh, key) }) : null;
        let s = '';
        const wd = { '0': L('周日','tool.cron.weekday.0'), '1': L('周一','tool.cron.weekday.1'), '2': L('周二','tool.cron.weekday.2'),
          '3': L('周三','tool.cron.weekday.3'), '4': L('周四','tool.cron.weekday.4'), '5': L('周五','tool.cron.weekday.5'),
          '6': L('周六','tool.cron.weekday.6'), '7': L('周日','tool.cron.weekday.7') };
        const minuteName = L('分钟','tool.cron.fieldName.minute'), hourName = L('小时','tool.cron.fieldName.hour');
        const miTxt = step(mi,'tool.cron.fieldName.minute','分钟') || (mi === '0' ? L('整点','tool.cron.nat.onTheHour') : I('tool.cron.nat.minuteAt','第 {n} 分',{ n: mi }));
        const hrTxt = step(hr,'tool.cron.fieldName.hour','小时') || (hr === '*' ? L('每小时','tool.cron.nat.everyHour') : (/-/.test(hr) ? I('tool.cron.nat.hourRange','{n} 点区间内',{ n: hr }) : I('tool.cron.nat.hourAt','{n} 点',{ n: hr })));
        const dayWd = wd[dow] || dow;
        if (mi === '*' && hr === '*') s = step(dom,'tool.cron.fieldName.day','天') || L('每分钟','tool.cron.nat.everyMinute');
        else if (mi === '0' && hr !== '*' && dom === '*' && mon === '*' && dow === '*') s = I('tool.cron.nat.dailyAt','每天 {time} 执行',{ time: hr + ':00' });
        else if (mi === '0' && hr !== '*' && dow !== '*') s = I('tool.cron.nat.weekdayAt','{day} {time} 执行',{ day: dayWd, time: hr + ':00' });
        else if (dow !== '*' && /\d+:\d+/.test(hr)) s = I('tool.cron.nat.weekdayExecute','{day} 执行',{ day: dayWd });
        else if (dow !== '*' && mi !== '*' && hr !== '*') s = I('tool.cron.nat.weekdayAt','{day} {time} 执行',{ day: dayWd, time: hr + ':' + (mi.length === 1 ? '0' + mi : mi) });
        else if (mon !== '*' && dom !== '*') s = I('tool.cron.nat.yearlyAt','每年 {mon} 月 {dom} 日 {time} 执行',{ mon: Number(mon), dom: Number(dom), time: hr + ':' + mi });
        else if (dom !== '*' && mon === '*') s = I('tool.cron.nat.monthlyAt','每月 {dom} 日 {time} 执行',{ dom: Number(dom), time: hr + ':' + mi });
        else if (step(mi,'tool.cron.fieldName.minute','分钟')) s = s || (step(mi,'tool.cron.fieldName.minute','分钟') + L('执行一次','tool.cron.nat.once'));
        if (!s) s = I('tool.cron.nat.fallback','分钟({mi}) · 小时({hr}) · 日({dom}) · 月({mon}) · 星期({dow}) 时执行',{ mi: miTxt, hr: hrTxt, dom: dom, mon: mon, dow: dayWd });
        el.textContent = L("自然语言：","tool.cron.naturalPrefix") + s + L("（本地模板生成，仅供速查）","tool.cron.naturalSuffix");
      };
      expr.oninput = () => { describe(); natural(); };
      root.querySelector('[data-a="copy"]').onclick = () => U.copy(expr.value);
      root.querySelector('[data-a="natural"]').onclick = () => { natural(); U.notify(L("已生成自然语言描述","tool.cron.notified"), 'ok'); };
      describe(); natural();
    }
  });
})();
