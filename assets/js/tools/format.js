(function () {
  'use strict';
  const T = window.TywKit, U = T.ui;
  const I = T.i18n || { add() {}, t: (k, f) => f, lang: 'zh' };
  const L = (zh, key) => I.t(key, zh);
  const I18N_ZH = {"common.badge": "本地运行", "common.swap": "⇅ 交换", "common.copy": "复制结果", "common.clear": "清空", "common.ready": "就绪", "common.done": "完成 · ", "common.chars": " 字符", "common.fail": "失败：", "common.swapped": "已交换", "common.cleared": "已清空", "tool.url.name": "URL 编解码", "tool.url.desc": "encodeURIComponent / decodeURIComponent", "tool.url.ph": "https://example.com/?q=你好 world", "tool.html-entity.name": "HTML 实体", "tool.html-entity.desc": "特殊字符与实体互相转换，含转义与还原", "tool.html-entity.ph": "<div class=\"a\">你好 & \"tyw\"</div>", "tool.html-entity.extra": "封装为 Prompt 安全块", "tool.html-entity.needText": "请先输入或转义文本", "tool.url.fwd": "编码 →", "tool.url.rev": "← 解码", "tool.html-entity.fwd": "转义 →", "tool.html-entity.rev": "← 还原", "tool.json.name": "JSON 工具箱", "tool.json.desc": "格式化 / 压缩 / 校验 / 转义", "tool.json.workDesc": "粘贴 JSON 后选择操作，格式化支持 2 / 4 空格缩进。", "tool.json.valid": "JSON 有效 · ", "tool.base64.name": "Base64 编解码", "tool.base64.desc": "UTF-8 安全，支持中文与 emoji", "tool.base64.workDesc": "按 UTF-8 字节安全编解码。", "tool.jwt.name": "JWT 解码", "tool.jwt.desc": "解析 Header / Payload，检查过期时间", "tool.jwt.workDesc": "仅本地解析，不校验签名。请勿粘贴真实生产令牌。", "tool.jwt.parseFail": "解析失败：", "tool.hash.name": "哈希计算", "tool.hash.desc": "MD5 / SHA-1 / SHA-256 / SHA-512", "tool.hash.workDesc": "使用 Web Crypto API 与本地 MD5 实现，不发送任何数据。", "tool.hash.calcFail": " 计算失败：", "tool.hash.calcDone": "计算完成 · ", "tool.hash.run": "计算全部", "tool.hash.copyAll": "复制全部", "tool.json.title": "JSON 工具箱", "tool.json.p2": "格式化 · 2 空格", "tool.json.p4": "格式化 · 4 空格", "tool.json.min": "压缩", "tool.json.val": "校验", "tool.json.toYaml": "→ 转 YAML", "tool.json.toTs": "→ 转 TS 类型", "tool.json.esc": "转义为字符串", "tool.json.sample": "示例", "tool.json.copy": "复制", "tool.json.invalid": "JSON 无效：", "tool.json.sampleLoaded": "已载入示例", "tool.json.escaped": "已转义", "common.result": "结果…", "common.waiting": "等待输入", "tool.base64.ph": "输入文本，例如：你好 tyw", "tool.hash.ph": "输入要计算哈希的文本…", "tool.jwt.bad": "不是有效的 JWT（缺少分段）", "tool.jwt.days": " 天", "tool.jwt.expired": "已过期 ", "tool.jwt.minutes": " 分钟", "tool.jwt.ok": "解析成功 · 无 exp 声明", "tool.jwt.ph": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", "tool.jwt.validUntil": "未过期 · 剩余 "};
  const I18N_EN = {"common.badge": "Local only", "common.swap": "⇅ Swap", "common.copy": "Copy result", "common.clear": "Clear", "common.ready": "Ready", "common.done": "done · ", "common.chars": " chars", "common.fail": ": failed: ", "common.swapped": "Swapped", "common.cleared": "Cleared", "tool.url.name": "URL Encode / Decode", "tool.url.desc": "encodeURIComponent / decodeURIComponent", "tool.url.ph": "https://example.com/?q=你好 world", "tool.html-entity.name": "HTML Entities", "tool.html-entity.desc": "Convert special characters and entities, including escaping", "tool.html-entity.ph": "<div class=\"a\">你好 & \"tyw\"</div>", "tool.html-entity.extra": "Wrap as safe Prompt block", "tool.html-entity.needText": "Enter or escape text first", "tool.url.fwd": "Encode →", "tool.url.rev": "← Decode", "tool.html-entity.fwd": "Escape →", "tool.html-entity.rev": "← Unescape", "tool.json.name": "JSON Toolkit", "tool.json.desc": "Format / minify / validate / escape", "tool.json.workDesc": "Paste JSON and choose an action; formatting supports 2 / 4 spaces.", "tool.json.valid": "Valid JSON · ", "tool.base64.name": "Base64 Codec", "tool.base64.desc": "UTF-8 safe, supports CJK and emoji", "tool.base64.workDesc": "Encode and decode with UTF-8 byte safety.", "tool.jwt.name": "JWT Decoder", "tool.jwt.desc": "Parse Header / Payload, check expiry", "tool.jwt.workDesc": "Local parsing only; signature is not verified. Do not paste real production tokens.", "tool.jwt.parseFail": "Parse failed: ", "tool.hash.name": "Hash Calculator", "tool.hash.desc": "MD5 / SHA-1 / SHA-256 / SHA-512", "tool.hash.workDesc": "Uses Web Crypto API and a local MD5 implementation; nothing is sent.", "tool.hash.calcFail": " failed: ", "tool.hash.calcDone": "Calculated · ", "tool.hash.run": "Hash all", "tool.hash.copyAll": "Copy all", "tool.json.title": "JSON Toolbox", "tool.json.p2": "Format · 2 spaces", "tool.json.p4": "Format · 4 spaces", "tool.json.min": "Minify", "tool.json.val": "Validate", "tool.json.toYaml": "→ To YAML", "tool.json.toTs": "→ To TS type", "tool.json.esc": "Escape as string", "tool.json.sample": "Sample", "tool.json.copy": "Copy", "tool.json.invalid": "Invalid JSON: ", "tool.json.sampleLoaded": "Sample loaded", "tool.json.escaped": "Escaped", "common.result": "Result…", "common.waiting": "Waiting for input", "tool.base64.ph": "Enter text, e.g. 你好 tyw", "tool.hash.ph": "Enter text to hash…", "tool.jwt.bad": "Not a valid JWT (missing segments)", "tool.jwt.days": " days ago", "tool.jwt.expired": "Expired ", "tool.jwt.minutes": " min left", "tool.jwt.ok": "Parsed successfully · no exp claim", "tool.jwt.ph": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", "tool.jwt.validUntil": "Not expired · "};
  I.add('zh', I18N_ZH);
  I.add('en', I18N_EN);
  I.add('zh', { 'tool.jwt.dec': '解析', 'tool.jwt.sample': '示例' });
  I.add('en', { 'tool.jwt.dec': 'Decode', 'tool.jwt.sample': 'Sample' });

  function base64encode(s) {
    const bytes = new TextEncoder().encode(s);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
    return btoa(bin);
  }
  function base64decode(s) {
    const bin = atob(s.replace(/\s/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function pairTool(cfg) {
    T.register({
      id: cfg.id, name: cfg.name, desc: cfg.desc, icon: cfg.icon, tags: cfg.tags, category: cfg.category || 'format',
      html: U.work({
        title: cfg.name, desc: cfg.desc, badge: L("本地运行","common.badge"),
        bar: '<button class="btn pri" data-a="fwd">' + cfg.fwd + '</button><button class="btn" data-a="rev">' +
          cfg.rev + '</button><button class="btn" data-a="swap">' + L("⇅ 交换","common.swap") + '</button>' + (cfg.extra || '') +
          '<button class="btn" data-a="copy">' + L("复制结果","common.copy") + '</button><button class="btn danger" data-a="clear">' + L("清空","common.clear") + '</button>',
        html: U.panes({ label: 'INPUT', body: U.area('in', cfg.ph) }, { label: 'OUTPUT', body: U.area('out', L('结果…','common.result')) }) +
          '<div class="stat" id="st">' + L('就绪','common.ready') + '</div>'
      }),
      init(root) {
        const i = root.querySelector('#in'), o = root.querySelector('#out'), st = root.querySelector('#st');
        const set = (m, c) => { st.textContent = m; st.className = 'stat ' + (c || ''); };
        const run = (fn, label) => {
          try { o.value = fn(i.value); set(label + L("完成 · ","common.done") + o.value.length + L(" 字符","common.chars"), 'ok'); }
          catch (e) { set(label + L("失败：","common.fail") + e.message, 'err'); }
        };
        root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          const a = b.dataset.a;
          if (a === 'fwd') run(cfg.enc, cfg.fwd);
          else if (a === 'rev') run(cfg.dec, cfg.rev);
          else if (a === 'swap') { const v = i.value; i.value = o.value; o.value = v; set(L("已交换","common.swapped")); }
          else if (a === 'extra' && cfg.onExtra) cfg.onExtra(i, o, set);
          else if (a === 'copy') U.copy(o.value);
          else if (a === 'clear') { i.value = ''; o.value = ''; set(L("已清空","common.cleared")); }
        });
      }
    });
  }

  T.register({
    id: 'json', name: L("JSON 工具箱","tool.json.name"), desc: L("格式化 / 压缩 / 校验 / 转义","tool.json.desc"), icon: '{ }', tags: ['json', '格式化', '校验', 'format', 'validate'], category: 'format',
    html: U.work({
      title: L('JSON 工具箱','tool.json.title'), desc: L('粘贴 JSON 后选择操作，格式化支持 2 / 4 空格缩进。','tool.json.workDesc'), badge: L("本地运行","common.badge"),
      bar: '<button class="btn pri" data-a="p2">' + L('格式化 · 2 空格','tool.json.p2') + '</button><button class="btn" data-a="p4">' + L('格式化 · 4 空格','tool.json.p4') + '</button>' +
        '<button class="btn" data-a="min">' + L('压缩','tool.json.min') + '</button><button class="btn" data-a="val">' + L('校验','tool.json.val') + '</button>' +
        '<button class="btn" data-a="toYaml">' + L('→ 转 YAML','tool.json.toYaml') + '</button><button class="btn" data-a="toTs">' + L('→ 转 TS 类型','tool.json.toTs') + '</button>' +
        '<button class="btn" data-a="esc">' + L('转义为字符串','tool.json.esc') + '</button><button class="btn" data-a="sample">' + L('示例','tool.json.sample') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制','tool.json.copy') + '</button><button class="btn danger" data-a="clear">' + L("清空","common.clear") + '</button>',
      html: U.panes({ label: 'INPUT', body: U.area('in', '{"name":"tyw","tools":14}') }, { label: 'OUTPUT', body: U.area('out', L('结果…','common.result')) }) +
        '<div class="stat" id="st">' + L('等待输入','common.waiting') + '</div>'
    }),
    init(root) {
      const i = root.querySelector('#in'), o = root.querySelector('#out'), st = root.querySelector('#st');
      const set = (m, c) => { st.textContent = m; st.className = 'stat ' + (c || ''); };
      const parse = () => { try { return JSON.parse(i.value); } catch (e) { set(L('JSON 无效：','tool.json.invalid') + e.message, 'err'); return undefined; } };
      root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
        const a = b.dataset.a;
        if (a === 'sample') {
          i.value = JSON.stringify({ name: 'tangyuewei', role: 'developer', tools: [{ id: 'json' }, { id: 'base64' }], active: true }, null, 2);
          set(L('已载入示例','tool.json.sampleLoaded')); return;
        }
        if (a === 'clear') { i.value = ''; o.value = ''; set(L("已清空","common.cleared")); return; }
        if (a === 'copy') { U.copy(o.value); return; }
        if (a === 'esc') { o.value = JSON.stringify(i.value).slice(1, -1); set(L('已转义','tool.json.escaped'), 'ok'); return; }
        if (a === 'toYaml' || a === 'toTs') {
          if (parse() === undefined) return;
          T.handoff('json', 'schema-convert', { json: i.value, target: a === 'toYaml' ? 'yaml' : 'ts' });
          return;
        }
        const v = parse(); if (v === undefined) return;
        if (a === 'val') { set(L('JSON 有效 · ','tool.json.valid') + i.value.length + L(" 字符","common.chars"), 'ok'); return; }
        if (a === 'p2') o.value = JSON.stringify(v, null, 2);
        else if (a === 'p4') o.value = JSON.stringify(v, null, 4);
        else if (a === 'min') o.value = JSON.stringify(v);
        set(L("完成 · ","common.done") + o.value.length + L(" 字符","common.chars"), 'ok');
      });
    }
  });

  pairTool({
    id: 'base64', name: L("Base64 编解码","tool.base64.name"), desc: L("UTF-8 安全，支持中文与 emoji","tool.base64.desc"), icon: '64', tags: ['base64', '编码', 'encode', 'decode'],
    fwd: L("编码 →","tool.url.fwd"), rev: L("← 解码","tool.url.rev"), ph: L('输入文本，例如：你好 tyw','tool.base64.ph'),
    enc: base64encode, dec: base64decode
  });

  pairTool({
    id: 'url', name: L("URL 编解码","tool.url.name"), desc: L("encodeURIComponent / decodeURIComponent","tool.url.desc"), icon: 'URL', tags: ['url', 'uri', '编码', '后端', '接口', 'encode', 'decode'],
    category: 'backend',
    fwd: L("编码 →","tool.url.fwd"), rev: L("← 解码","tool.url.rev"), ph: L("https://example.com/?q=你好 world","tool.url.ph"),
    enc: s => encodeURIComponent(s), dec: s => decodeURIComponent(s.trim())
  });

  const ENT = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  pairTool({
    id: 'html-entity', name: L("HTML 实体","tool.html-entity.name"), desc: L("特殊字符与实体互相转换，含转义与还原","tool.html-entity.desc"), icon: '&lt;', tags: ['html', 'entity', '实体', '转义', 'xss', '前端', 'escape'],
    category: 'frontend',
    fwd: L("转义 →","tool.html-entity.fwd"), rev: L("← 还原","tool.html-entity.rev"), ph: L("<div class=\"a\">你好 & \"tyw\"</div>","tool.html-entity.ph"),
    extra: '<button class="btn" data-a="extra">' + L("封装为 Prompt 安全块","tool.html-entity.extra") + '</button>',
    onExtra(i, o, set) {
      const text = o.value || i.value;
      if (!text) { set(L("请先输入或转义文本","tool.html-entity.needText"), 'warn'); return; }
      T.handoff('html-entity', 'prompt-forge', { text: text, mode: 'sanitize' });
    },
    enc: s => s.replace(/[&<>"']/g, c => ENT[c]),
    dec: s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; }
  });

  T.register({
    id: 'jwt', name: L("JWT 解码","tool.jwt.name"), desc: L("解析 Header / Payload，检查过期时间","tool.jwt.desc"), icon: 'JWT', tags: ['jwt', 'token', '解码', 'decode'], category: 'format',
    html: U.work({
      title: L('JWT 解码','tool.jwt.name'), desc: L('仅本地解析，不校验签名。请勿粘贴真实生产令牌。','tool.jwt.workDesc'), badge: L("本地运行","common.badge"),
      bar: '<button class="btn pri" data-a="dec">' + L('解析','tool.jwt.dec') + '</button><button class="btn" data-a="sample">' + L('示例','tool.jwt.sample') + '</button><button class="btn danger" data-a="clear">' + L("清空","common.clear") + '</button>',
      html: U.area('in', L('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...','tool.jwt.ph')) +
        '<div class="tw-grid" style="margin-top:18px">' +
        '<section class="pane"><div class="pane-hd">HEADER</div><div class="pane-bd"><pre class="out" id="hd">—</pre></div></section>' +
        '<section class="pane"><div class="pane-hd">PAYLOAD</div><div class="pane-bd"><pre class="out" id="pl">—</pre></div></section></div>' +
        '<div class="stat" id="st">' + L('等待输入','common.waiting') + '</div>'
    }),
    init(root) {
      const i = root.querySelector('#in'), hd = root.querySelector('#hd'), pl = root.querySelector('#pl'), st = root.querySelector('#st');
      const decode = seg => {
        let s = seg.replace(/-/g, '+').replace(/_/g, '/');
        while (s.length % 4) s += '=';
        const bin = atob(s), bytes = new Uint8Array(bin.length);
        for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
        return new TextDecoder().decode(bytes);
      };
      const run = () => {
        try {
          const parts = i.value.trim().split('.');
          if (parts.length < 2) throw new Error(L('不是有效的 JWT（缺少分段）','tool.jwt.bad'));
          const h = JSON.parse(decode(parts[0])), p = JSON.parse(decode(parts[1]));
          hd.textContent = JSON.stringify(h, null, 2); pl.textContent = JSON.stringify(p, null, 2);
          if (p.exp) {
            const left = p.exp * 1000 - Date.now();
            st.textContent = left > 0 ? L('未过期 · 剩余 ','tool.jwt.validUntil') + Math.round(left / 60000) + L(' 分钟','tool.jwt.minutes') : L('已过期 ','tool.jwt.expired') + Math.round(-left / 86400000) + L(' 天','tool.jwt.days');
            st.className = 'stat ' + (left > 0 ? 'ok' : 'warn');
          } else { st.textContent = L('解析成功 · 无 exp 声明','tool.jwt.ok'); st.className = 'stat ok'; }
        } catch (e) { hd.textContent = '—'; pl.textContent = '—'; st.textContent = L('失败：','common.fail') + e.message; st.className = 'stat err'; }
      };
      root.querySelector('[data-a="dec"]').onclick = run;
      root.querySelector('[data-a="sample"]').onclick = () => {
        const b = o => btoa(JSON.stringify(o)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
        i.value = b({ alg: 'HS256', typ: 'JWT' }) + '.' + b({ sub: '1234567890', name: 'tangyuewei', iat: 1516239022, exp: Math.floor(Date.now() / 1000) + 3600 }) + '.signature';
        run();
      };
      root.querySelector('[data-a="clear"]').onclick = () => { i.value = ''; hd.textContent = '—'; pl.textContent = '—'; st.textContent = L("已清空","common.cleared"); st.className = 'stat'; };
    }
  });

  function md5(str) {
    const bytes = new TextEncoder().encode(str), len = bytes.length;
    const buf = new Uint8Array((((len + 8) >> 6) + 1) * 64);
    buf.set(bytes); buf[len] = 0x80;
    const dv = new DataView(buf.buffer), bits = len * 8;
    dv.setUint32(buf.length - 8, bits >>> 0, true);
    dv.setUint32(buf.length - 4, Math.floor(bits / 4294967296), true);
    const S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
      4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
    const K = new Uint32Array(64);
    for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0;
    const M = new Uint32Array(16), rot = (x, n) => (x << n) | (x >>> (32 - n));
    let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    for (let off = 0; off < buf.length; off += 64) {
      for (let i = 0; i < 16; i++) M[i] = dv.getUint32(off + i * 4, true);
      let A = a0, B = b0, C = c0, D = d0;
      for (let i = 0; i < 64; i++) {
        let F, g;
        if (i < 16) { F = (B & C) | (~B & D); g = i; }
        else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
        else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
        else { F = C ^ (B | ~D); g = (7 * i) % 16; }
        const tmp = D; D = C; C = B;
        B = (B + rot((A + F + K[i] + M[g]) >>> 0, S[i])) >>> 0;
        A = tmp;
      }
      a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
    }
    const hex = n => { const v = new DataView(new ArrayBuffer(4)); v.setUint32(0, n, true); let s = ''; for (let i = 0; i < 4; i++) s += v.getUint8(i).toString(16).padStart(2, '0'); return s; };
    return hex(a0) + hex(b0) + hex(c0) + hex(d0);
  }

  T.register({
    id: 'hash', name: L("哈希计算","tool.hash.name"), desc: L("MD5 / SHA-1 / SHA-256 / SHA-512","tool.hash.desc"), icon: '#', tags: ['hash', 'md5', 'sha', 'digest'], category: 'format',
    html: U.work({
      title: L('哈希计算','tool.hash.name'), desc: L('使用 Web Crypto API 与本地 MD5 实现，不发送任何数据。','tool.hash.workDesc'), badge: L("本地运行","common.badge"),
      bar: '<button class="btn pri" data-a="run">' + L('计算全部','tool.hash.run') + '</button><button class="btn" data-a="copy">' + L('复制全部','tool.hash.copyAll') + '</button><button class="btn danger" data-a="clear">' + L("清空","common.clear") + '</button>',
      html: '<div class="pane"><div class="pane-bd">' + U.area('in', L('输入要计算哈希的文本…','tool.hash.ph')) + '</div></div>' +
        '<div class="pane" style="margin-top:18px"><div class="pane-bd"><dl class="kv">' +
        '<dt>MD5</dt><dd class="mono" id="h-md5">—</dd>' +
        '<dt>SHA-1</dt><dd class="mono" id="h-sha1">—</dd>' +
        '<dt>SHA-256</dt><dd class="mono" id="h-sha256">—</dd>' +
        '<dt>SHA-512</dt><dd class="mono" id="h-sha512">—</dd></dl></div></div><div class="stat" id="st">' + L('等待输入','common.waiting') + '</div>'
    }),
    init(root) {
      const i = root.querySelector('#in'), st = root.querySelector('#st');
      const ids = ['md5', 'sha1', 'sha256', 'sha512'];
      const hexOf = buf => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      const run = async () => {
        const s = i.value;
        root.querySelector('#h-md5').textContent = md5(s);
        for (const alg of ['SHA-1', 'SHA-256', 'SHA-512']) {
          try {
            const buf = await crypto.subtle.digest(alg, new TextEncoder().encode(s));
            root.querySelector('#h-' + alg.replace('-', '').toLowerCase()).textContent = hexOf(buf);
          } catch (e) { st.textContent = alg + L(' 计算失败：','tool.hash.calcFail') + e.message; st.className = 'stat err'; }
        }
        st.textContent = L('计算完成 · ','tool.hash.calcDone') + s.length + L(" 字符","common.chars"); st.className = 'stat ok';
      };
      root.querySelector('[data-a="run"]').onclick = run;
      root.querySelector('[data-a="copy"]').onclick = () => {
        U.copy(ids.map(k => k.toUpperCase() + ': ' + root.querySelector('#h-' + k).textContent).join('\n'));
      };
      root.querySelector('[data-a="clear"]').onclick = () => { i.value = ''; ids.forEach(k => root.querySelector('#h-' + k).textContent = '—'); st.textContent = L("已清空","common.cleared"); st.className = 'stat'; };
    }
  });
})();
