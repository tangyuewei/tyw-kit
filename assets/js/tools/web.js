(function () {
  'use strict';
  const T = window.TywKit, U = T.ui;

  // —— 工具层 i18n：整句级词条，zh/en 一一对应；core.js 缺失时回退中文 ——
  if (!T.i18n) T.i18n = { lang: 'zh', t: (key, fallback) => fallback, add: () => {} };
  const L = (zh, key) => T.i18n.t(key, zh);
  const I = (zh, key, vars) => {
    let s = L(zh, key);
    if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(String(vars[k])); });
    return s;
  };

  const ZH = {
    'tool.web.badge': '本地运行 · 不上传 · 零 API',
    'tool.web.copy': '复制',
    'tool.web.clear': '清空',
    'tool.web.unsupported': '不支持',
    'tool.web.item': '项目',
    'tool.web.input': '输入',
    'tool.web.value': '值',
    'tool.web.cleared': '已清空',

    'tool.url-parser.name': 'URL 解析与重建',
    'tool.url-parser.desc': '解析协议 / 主机 / 路径 / 参数，编辑后一键重建',
    'tool.url-parser.title': 'URL 解析与重建',
    'tool.url-parser.workDesc': '原生 URL 解析；查询参数可编辑，改完点「重建 URL」写回地址。',
    'tool.url-parser.pane.in': '输入 URL',
    'tool.url-parser.pane.out': '解析结果',
    'tool.url-parser.pane.params': '查询参数（可编辑）',
    'tool.url-parser.ph.in': 'https://example.com:8443/path/page?name=%E5%BC%A0%E4%B8%89&q=hello%20world#sec2',
    'tool.url-parser.col.key': '键',
    'tool.url-parser.col.val': '值',
    'tool.url-parser.col.op': '操作',
    'tool.url-parser.protocol': '协议',
    'tool.url-parser.host': '主机名',
    'tool.url-parser.port': '端口',
    'tool.url-parser.path': '路径',
    'tool.url-parser.search': '查询字符串',
    'tool.url-parser.hash': '片段',
    'tool.url-parser.href': '完整 URL',
    'tool.url-parser.defaultPort': '（默认端口）',
    'tool.url-parser.paramHeader': '查询参数：',
    'tool.url-parser.line.href': '完整 URL：{v}',
    'tool.url-parser.line.protocol': '协议：{v}',
    'tool.url-parser.line.host': '主机名：{v}',
    'tool.url-parser.line.port': '端口：{v}',
    'tool.url-parser.line.path': '路径：{v}',
    'tool.url-parser.line.search': '查询字符串：{v}',
    'tool.url-parser.line.hash': '片段：{v}',
    'tool.url-parser.line.param': '  {k} = {v}',
    'tool.url-parser.btn.parse': '解析',
    'tool.url-parser.btn.rebuild': '重建 URL',
    'tool.url-parser.btn.add': '添加参数',
    'tool.url-parser.btn.del': '删除',
    'tool.url-parser.btn.copy': '复制结果',
    'tool.url-parser.stat.ready': '已解析示例 URL · 可编辑参数后重建',
    'tool.url-parser.stat.parsed': '解析完成 · {n} 个查询参数',
    'tool.url-parser.stat.relative': '相对 URL 已按占位基准补全 · {n} 个查询参数',
    'tool.url-parser.stat.rebuilt': '已重建 URL，可复制或继续编辑',
    'tool.url-parser.stat.empty': '请输入 URL',
    'tool.url-parser.stat.invalid': 'URL 无效：{msg}；请输入含协议与主机名的完整地址',
    'tool.url-parser.stat.tooLong': '输入 {n} 字符，超过 8KB 上限；请缩短后重试',
    'tool.url-parser.stat.noParams': '（无查询参数）',
    'tool.url-parser.stat.noUrl': '请先解析一个有效的 URL',

    'tool.slugify.name': 'URL Slug 生成',
    'tool.slugify.desc': '文本转小写别名，支持中文保留 / 码点 / 移除',
    'tool.slugify.title': 'URL Slug 生成',
    'tool.slugify.workDesc': '输入文本实时生成 slug；标点移除、空格转分隔符、连续分隔符合并。',
    'tool.slugify.ph.in': 'Hello, World! 你好 TywKit  2026',
    'tool.slugify.label.sep': '分隔符',
    'tool.slugify.label.cjk': '中文处理',
    'tool.slugify.sep.hyphen': '连字符 (-)',
    'tool.slugify.sep.underscore': '下划线 (_)',
    'tool.slugify.cjk.keep': '保留中文',
    'tool.slugify.cjk.code': '转 Unicode 码点',
    'tool.slugify.cjk.remove': '移除中文',
    'tool.slugify.pane.out': 'Slug 预览',
    'tool.slugify.btn.copy': '复制 Slug',
    'tool.slugify.btn.clear': '清空',
    'tool.slugify.stat.empty': '请输入文本',
    'tool.slugify.stat.done': '已生成 {n} 字符的 slug',
    'tool.slugify.stat.tooLong': '输入 {n} 字符，超过 4KB 上限；请缩短后重试',

    'tool.basic-auth.name': 'Basic Auth 编解码',
    'tool.basic-auth.desc': '用户名:密码 与 Authorization: Basic 互转，UTF-8 安全',
    'tool.basic-auth.title': 'Basic Auth 编解码',
    'tool.basic-auth.workDesc': '本地 Base64 编解码，支持中文；同时给出 curl 示例。',
    'tool.basic-auth.label.user': '用户名',
    'tool.basic-auth.label.pass': '密码',
    'tool.basic-auth.label.src': 'Basic 头或 Base64',
    'tool.basic-auth.label.header': 'Authorization 头',
    'tool.basic-auth.label.curl': 'curl 示例',
    'tool.basic-auth.label.decoded': '解码结果',
    'tool.basic-auth.ph.user': 'admin',
    'tool.basic-auth.ph.pass': '中文密码123',
    'tool.basic-auth.ph.src': 'Basic YWRtaW46cGFzcw==',
    'tool.basic-auth.pane.encode': '编码：用户名 + 密码',
    'tool.basic-auth.pane.decode': '反向：解析 Header',
    'tool.basic-auth.btn.encode': '生成 Header',
    'tool.basic-auth.btn.decode': '解析',
    'tool.basic-auth.btn.copyHeader': '复制 Header',
    'tool.basic-auth.btn.copyCurl': '复制 curl',
    'tool.basic-auth.btn.copyPair': '复制账号密码',
    'tool.basic-auth.warn': '仅本地编码：Base64 不是加密，请勿在不可信信道明文传输。',
    'tool.basic-auth.copy.pair': '用户名：{u}\n密码：{p}',
    'tool.basic-auth.stat.ready': '已生成示例 Header 并完成反向解析',
    'tool.basic-auth.stat.encoded': '已生成 Authorization 头',
    'tool.basic-auth.stat.decoded': '解析成功：用户名与密码已按首个冒号分离',
    'tool.basic-auth.stat.colonEncode': '用户名含冒号时无法唯一切分，请核对反向解析结果。',
    'tool.basic-auth.stat.colonDecode': '解码结果含多个冒号；已按首个冒号拆分，请核对用户名与密码。',
    'tool.basic-auth.stat.emptyEncode': '用户名与密码不能同时为空',
    'tool.basic-auth.stat.emptyDecode': '请输入 Basic 头或 Base64 字符串',
    'tool.basic-auth.stat.badBase64': 'Base64 无效或不是 UTF-8 文本，请检查后重试',
    'tool.basic-auth.stat.noColon': '解码结果中没有冒号分隔符，应为 用户名:密码 格式',
    'tool.basic-auth.stat.tooLong': '输入超过 8KB 上限，请缩短后重试',

    'tool.device-info.name': '设备与环境信息',
    'tool.device-info.desc': '本地读取浏览器、屏幕、时区、存储与 Web API 支持情况',
    'tool.device-info.title': '设备与环境信息',
    'tool.device-info.workDesc': '全部来自当前浏览器本地读取，不上传；不支持的项明确标注。',
    'tool.device-info.btn.refresh': '重新读取',
    'tool.device-info.btn.copy': '复制全部',
    'tool.device-info.field.ua': 'User-Agent',
    'tool.device-info.field.engine': '浏览器引擎',
    'tool.device-info.field.platform': '平台 / 操作系统',
    'tool.device-info.field.screen': '屏幕宽高',
    'tool.device-info.field.dpr': '设备像素比 DPR',
    'tool.device-info.field.colorDepth': '颜色深度',
    'tool.device-info.field.timezone': '时区',
    'tool.device-info.field.utcOffset': 'UTC 偏移',
    'tool.device-info.field.language': '语言',
    'tool.device-info.field.languages': '首选语言列表',
    'tool.device-info.field.cores': '硬件并发数',
    'tool.device-info.field.memory': '设备内存',
    'tool.device-info.field.online': '网络状态',
    'tool.device-info.field.cookie': 'Cookie 开启',
    'tool.device-info.field.localStorage': 'localStorage 可用',
    'tool.device-info.field.sessionStorage': 'sessionStorage 可用',
    'tool.device-info.field.crypto': 'Web Crypto 可用',
    'tool.device-info.field.touch': '触控支持',
    'tool.device-info.field.maxTouch': '最大触摸点数',
    'tool.device-info.val.online': '在线',
    'tool.device-info.val.offline': '离线',
    'tool.device-info.val.yes': '是',
    'tool.device-info.val.no': '否',
    'tool.device-info.val.support': '支持',
    'tool.device-info.val.unknown': '未知',
    'tool.device-info.stat.ready': '已读取 {n} 项本地环境信息 · 全部不上传',

    'tool.svg-placeholder.name': 'SVG 占位图生成',
    'tool.svg-placeholder.desc': '宽高 / 颜色 / 形状 / 文字生成 SVG 源码、预览与下载',
    'tool.svg-placeholder.title': 'SVG 占位图生成',
    'tool.svg-placeholder.workDesc': '纯本地生成 SVG 源码；预览通过 data URI 加载，不执行脚本。',
    'tool.svg-placeholder.label.w': '宽度',
    'tool.svg-placeholder.label.h': '高度',
    'tool.svg-placeholder.label.bg': '背景色',
    'tool.svg-placeholder.label.fg': '文字色',
    'tool.svg-placeholder.label.text': '占位文字',
    'tool.svg-placeholder.ph.text': 'Hello TywKit 你好',
    'tool.svg-placeholder.label.shape': '形状',
    'tool.svg-placeholder.shape.rect': '矩形',
    'tool.svg-placeholder.shape.rounded': '圆角矩形',
    'tool.svg-placeholder.shape.circle': '圆形',
    'tool.svg-placeholder.pane.out': 'SVG 源码',
    'tool.svg-placeholder.pane.preview': '预览',
    'tool.svg-placeholder.alt': 'SVG 占位图预览',
    'tool.svg-placeholder.btn.gen': '生成 SVG',
    'tool.svg-placeholder.btn.copy': '复制源码',
    'tool.svg-placeholder.btn.download': '下载 .svg',
    'tool.svg-placeholder.stat.ready': '已生成示例 SVG · 修改参数后重新生成',
    'tool.svg-placeholder.stat.generated': 'SVG 已生成 · {w} x {h} · {shape}',
    'tool.svg-placeholder.stat.invalidSize': '宽度和高度需为 1 ~ 5000 的整数',
    'tool.svg-placeholder.stat.badColor': '颜色需为 HEX 格式（如 #4f46e5）；已使用默认值',
    'tool.svg-placeholder.stat.truncated': '文字超过 {n} 字符，已截断显示',
    'tool.svg-placeholder.stat.downloadFail': '导出失败，请检查浏览器下载权限后重试'
  };
  const EN = {
    'tool.web.badge': 'Local only - No upload - Zero API',
    'tool.web.copy': 'Copy',
    'tool.web.clear': 'Clear',
    'tool.web.unsupported': 'Unsupported',
    'tool.web.item': 'Item',
    'tool.web.input': 'Input',
    'tool.web.value': 'Value',
    'tool.web.cleared': 'Cleared',

    'tool.url-parser.name': 'URL Parser and Rebuilder',
    'tool.url-parser.desc': 'Inspect scheme, host, path and query; edit and rebuild',
    'tool.url-parser.title': 'URL Parser and Rebuilder',
    'tool.url-parser.workDesc': 'Native URL parsing. Query parameters are editable; click Rebuild URL to write them back.',
    'tool.url-parser.pane.in': 'Input URL',
    'tool.url-parser.pane.out': 'Parsed result',
    'tool.url-parser.pane.params': 'Query parameters (editable)',
    'tool.url-parser.ph.in': 'https://example.com:8443/path/page?name=%E5%BC%A0%E4%B8%89&q=hello%20world#sec2',
    'tool.url-parser.col.key': 'Key',
    'tool.url-parser.col.val': 'Value',
    'tool.url-parser.col.op': 'Action',
    'tool.url-parser.protocol': 'Scheme',
    'tool.url-parser.host': 'Host',
    'tool.url-parser.port': 'Port',
    'tool.url-parser.path': 'Path',
    'tool.url-parser.search': 'Query string',
    'tool.url-parser.hash': 'Fragment',
    'tool.url-parser.href': 'Full URL',
    'tool.url-parser.defaultPort': '(default port)',
    'tool.url-parser.paramHeader': 'Query parameters:',
    'tool.url-parser.line.href': 'Full URL: {v}',
    'tool.url-parser.line.protocol': 'Scheme: {v}',
    'tool.url-parser.line.host': 'Host: {v}',
    'tool.url-parser.line.port': 'Port: {v}',
    'tool.url-parser.line.path': 'Path: {v}',
    'tool.url-parser.line.search': 'Query string: {v}',
    'tool.url-parser.line.hash': 'Fragment: {v}',
    'tool.url-parser.line.param': '  {k} = {v}',
    'tool.url-parser.btn.parse': 'Parse',
    'tool.url-parser.btn.rebuild': 'Rebuild URL',
    'tool.url-parser.btn.add': 'Add param',
    'tool.url-parser.btn.del': 'Remove',
    'tool.url-parser.btn.copy': 'Copy result',
    'tool.url-parser.stat.ready': 'Sample URL parsed - edit params and rebuild',
    'tool.url-parser.stat.parsed': 'Parsed - {n} query parameters',
    'tool.url-parser.stat.relative': 'Relative URL resolved against a placeholder base - {n} query parameters',
    'tool.url-parser.stat.rebuilt': 'URL rebuilt; copy it or keep editing',
    'tool.url-parser.stat.empty': 'Enter a URL',
    'tool.url-parser.stat.invalid': 'Invalid URL: {msg}. Enter a full address with scheme and host',
    'tool.url-parser.stat.tooLong': 'Input is {n} characters, over the 8 KB limit; shorten it and retry',
    'tool.url-parser.stat.noParams': '(no query parameters)',
    'tool.url-parser.stat.noUrl': 'Parse a valid URL first',

    'tool.slugify.name': 'URL Slug Generator',
    'tool.slugify.desc': 'Text to lowercase slug, with CJK kept, encoded or removed',
    'tool.slugify.title': 'URL Slug Generator',
    'tool.slugify.workDesc': 'Type text to generate a slug live. Punctuation is removed, spaces and repeated separators are collapsed.',
    'tool.slugify.ph.in': 'Hello, World! TywKit 2026',
    'tool.slugify.label.sep': 'Separator',
    'tool.slugify.label.cjk': 'Chinese characters',
    'tool.slugify.sep.hyphen': 'Hyphen (-)',
    'tool.slugify.sep.underscore': 'Underscore (_)',
    'tool.slugify.cjk.keep': 'Keep Chinese',
    'tool.slugify.cjk.code': 'To Unicode code points',
    'tool.slugify.cjk.remove': 'Remove Chinese',
    'tool.slugify.pane.out': 'Slug preview',
    'tool.slugify.btn.copy': 'Copy slug',
    'tool.slugify.btn.clear': 'Clear',
    'tool.slugify.stat.empty': 'Enter some text',
    'tool.slugify.stat.done': 'Generated a {n}-character slug',
    'tool.slugify.stat.tooLong': 'Input is {n} characters, over the 4 KB limit; shorten it and retry',

    'tool.basic-auth.name': 'Basic Auth Encode and Decode',
    'tool.basic-auth.desc': 'user:pass and Authorization: Basic converted both ways, UTF-8 safe',
    'tool.basic-auth.title': 'Basic Auth Encode and Decode',
    'tool.basic-auth.workDesc': 'Local Base64 encoding and decoding with UTF-8 support, plus a curl example.',
    'tool.basic-auth.label.user': 'Username',
    'tool.basic-auth.label.pass': 'Password',
    'tool.basic-auth.label.src': 'Basic header or Base64',
    'tool.basic-auth.label.header': 'Authorization header',
    'tool.basic-auth.label.curl': 'curl example',
    'tool.basic-auth.label.decoded': 'Decoded credentials',
    'tool.basic-auth.ph.user': 'admin',
    'tool.basic-auth.ph.pass': 'password123',
    'tool.basic-auth.ph.src': 'Basic YWRtaW46cGFzcw==',
    'tool.basic-auth.pane.encode': 'Encode: username and password',
    'tool.basic-auth.pane.decode': 'Decode: parse header',
    'tool.basic-auth.btn.encode': 'Generate header',
    'tool.basic-auth.btn.decode': 'Decode',
    'tool.basic-auth.btn.copyHeader': 'Copy header',
    'tool.basic-auth.btn.copyCurl': 'Copy curl',
    'tool.basic-auth.btn.copyPair': 'Copy credentials',
    'tool.basic-auth.warn': 'Local encoding only: Base64 is not encryption. Never send credentials in clear text over an untrusted channel.',
    'tool.basic-auth.copy.pair': 'Username: {u}\nPassword: {p}',
    'tool.basic-auth.stat.ready': 'Sample header generated and decoded',
    'tool.basic-auth.stat.encoded': 'Authorization header generated',
    'tool.basic-auth.stat.decoded': 'Decoded; username and password split at the first colon',
    'tool.basic-auth.stat.colonEncode': 'A username containing a colon is ambiguous; please check the decoded result.',
    'tool.basic-auth.stat.colonDecode': 'Multiple colons found; split at the first one, please check username and password.',
    'tool.basic-auth.stat.emptyEncode': 'Username and password cannot both be empty',
    'tool.basic-auth.stat.emptyDecode': 'Enter a Basic header or a Base64 string',
    'tool.basic-auth.stat.badBase64': 'Invalid Base64 or not UTF-8 text; check and retry',
    'tool.basic-auth.stat.noColon': 'No colon separator in decoded text; expected username:password',
    'tool.basic-auth.stat.tooLong': 'Input exceeds the 8 KB limit; shorten it and retry',

    'tool.device-info.name': 'Device and Environment Info',
    'tool.device-info.desc': 'Locally read browser, screen, timezone, storage and Web API support',
    'tool.device-info.title': 'Device and Environment Info',
    'tool.device-info.workDesc': 'Everything is read from the current browser and never uploaded. Unsupported items are labelled.',
    'tool.device-info.btn.refresh': 'Refresh',
    'tool.device-info.btn.copy': 'Copy all',
    'tool.device-info.field.ua': 'User-Agent',
    'tool.device-info.field.engine': 'Browser engine',
    'tool.device-info.field.platform': 'Platform / OS',
    'tool.device-info.field.screen': 'Screen size',
    'tool.device-info.field.dpr': 'Device pixel ratio',
    'tool.device-info.field.colorDepth': 'Color depth',
    'tool.device-info.field.timezone': 'Time zone',
    'tool.device-info.field.utcOffset': 'UTC offset',
    'tool.device-info.field.language': 'Language',
    'tool.device-info.field.languages': 'Preferred languages',
    'tool.device-info.field.cores': 'Hardware concurrency',
    'tool.device-info.field.memory': 'Device memory',
    'tool.device-info.field.online': 'Network status',
    'tool.device-info.field.cookie': 'Cookies enabled',
    'tool.device-info.field.localStorage': 'localStorage available',
    'tool.device-info.field.sessionStorage': 'sessionStorage available',
    'tool.device-info.field.crypto': 'Web Crypto available',
    'tool.device-info.field.touch': 'Touch support',
    'tool.device-info.field.maxTouch': 'Max touch points',
    'tool.device-info.val.online': 'Online',
    'tool.device-info.val.offline': 'Offline',
    'tool.device-info.val.yes': 'Yes',
    'tool.device-info.val.no': 'No',
    'tool.device-info.val.support': 'Supported',
    'tool.device-info.val.unknown': 'Unknown',
    'tool.device-info.stat.ready': 'Read {n} local environment items - nothing is uploaded',

    'tool.svg-placeholder.name': 'SVG Placeholder Generator',
    'tool.svg-placeholder.desc': 'Size, colors, shape and text to SVG source, preview and download',
    'tool.svg-placeholder.title': 'SVG Placeholder Generator',
    'tool.svg-placeholder.workDesc': 'Generates SVG source locally. The preview loads through a data URI and runs no scripts.',
    'tool.svg-placeholder.label.w': 'Width',
    'tool.svg-placeholder.label.h': 'Height',
    'tool.svg-placeholder.label.bg': 'Background',
    'tool.svg-placeholder.label.fg': 'Text color',
    'tool.svg-placeholder.label.text': 'Placeholder text',
    'tool.svg-placeholder.ph.text': 'Hello TywKit',
    'tool.svg-placeholder.label.shape': 'Shape',
    'tool.svg-placeholder.shape.rect': 'Rectangle',
    'tool.svg-placeholder.shape.rounded': 'Rounded rectangle',
    'tool.svg-placeholder.shape.circle': 'Circle',
    'tool.svg-placeholder.pane.out': 'SVG source',
    'tool.svg-placeholder.pane.preview': 'Preview',
    'tool.svg-placeholder.alt': 'SVG placeholder preview',
    'tool.svg-placeholder.btn.gen': 'Generate SVG',
    'tool.svg-placeholder.btn.copy': 'Copy source',
    'tool.svg-placeholder.btn.download': 'Download .svg',
    'tool.svg-placeholder.stat.ready': 'Sample SVG generated - edit fields and regenerate',
    'tool.svg-placeholder.stat.generated': 'SVG generated - {w} x {h} - {shape}',
    'tool.svg-placeholder.stat.invalidSize': 'Width and height must be integers from 1 to 5000',
    'tool.svg-placeholder.stat.badColor': 'Colors must be HEX values (e.g. #4f46e5); defaults applied',
    'tool.svg-placeholder.stat.truncated': 'Text exceeds {n} characters and was truncated',
    'tool.svg-placeholder.stat.downloadFail': 'Export failed; check browser download permissions and retry'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  // —— 通用小工具：所有用户文本只走 textContent / input.value / U.table ——
  const q = (root, sel) => { try { return root && root.querySelector ? root.querySelector(sel) : null; } catch (e) { return null; } };
  const qa = (root, sel) => { try { return root && root.querySelectorAll ? Array.from(root.querySelectorAll(sel)) : []; } catch (e) { return []; } };
  const setVal = (el, v) => { if (el) { try { el.value = String(v); } catch (e) {} } };
  const setTxt = (el, v) => { if (el) { try { el.textContent = String(v); } catch (e) {} } };
  const setStat = (root, msg, cls) => {
    const st = q(root, '#st');
    setTxt(st, msg);
    if (st) { try { st.className = 'stat' + (cls ? ' ' + cls : ''); } catch (e) {} }
  };
  const mount = (el, node) => {
    if (!el || !node) return;
    try {
      if (typeof el.replaceChildren === 'function') el.replaceChildren(node);
      else if (typeof el.appendChild === 'function') { setTxt(el, ''); el.appendChild(node); }
    } catch (e) {}
  };
  const dom = (tag, cls, text) => {
    try { return U.dom(tag, cls, text); }
    catch (e) {
      return { style: {}, dataset: {}, children: [], value: '', textContent: String(text == null ? '' : text),
        appendChild() {}, setAttribute() {}, addEventListener() {}, remove() {} };
    }
  };
  const bind = (el, ev, fn) => { if (el && typeof el.addEventListener === 'function') el.addEventListener(ev, fn); };
  const click = (el, fn) => { if (!el) return; try { el.onclick = fn; } catch (e) { bind(el, 'click', fn); } };
  const debounce = (fn, ms) => {
    let timer = null;
    return function () {
      const self = this, args = arguments;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => { timer = null; fn.apply(self, args); }, ms || 150);
    };
  };
  const badge = L('本地运行 · 不上传 · 零 API', 'tool.web.badge');
  const renderTable = (el, headers, rows) => {
    let tbl = null;
    try { tbl = U.table(headers, rows); } catch (e) { tbl = null; }
    mount(el, tbl);
  };
  const download = (name, text, type) => {
    try {
      const blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) {
      try { U.notify(L('导出失败，请检查浏览器下载权限后重试', 'tool.svg-placeholder.stat.downloadFail'), 'warn'); } catch (e2) {}
    }
  };

  /* ============================ 1. url-parser ============================ */
  const safeDecode = s => {
    let v = String(s == null ? '' : s).replace(/\+/g, ' ');
    if (/%[0-9a-fA-F]{2}/.test(v)) { try { v = decodeURIComponent(v); } catch (e) {} }
    return v;
  };
  const placeholderBase = () => {
    try { return (document.baseURI || (typeof location !== 'undefined' ? location.href : '') || 'https://example.com/'); }
    catch (e) { return 'https://example.com/'; }
  };

  T.register({
    id: 'url-parser',
    name: L('URL 解析与重建', 'tool.url-parser.name'),
    desc: L('解析协议 / 主机 / 路径 / 参数，编辑后一键重建', 'tool.url-parser.desc'),
    icon: 'URL',
    tags: ['url', '解析', 'parse', '参数', 'query', 'querystring', '地址'],
    category: 'frontend',
    html: U.work({
      title: L('URL 解析与重建', 'tool.url-parser.title'),
      desc: L('原生 URL 解析；查询参数可编辑，改完点「重建 URL」写回地址。', 'tool.url-parser.workDesc'),
      badge: badge,
      bar: '<button class="btn pri" data-a="parse">' + L('解析', 'tool.url-parser.btn.parse') + '</button>' +
        '<button class="btn" data-a="rebuild">' + L('重建 URL', 'tool.url-parser.btn.rebuild') + '</button>' +
        '<button class="btn" data-a="add">' + L('添加参数', 'tool.url-parser.btn.add') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.url-parser.btn.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.web.clear') + '</button>',
      html: U.panes(
        { label: L('输入 URL', 'tool.url-parser.pane.in'), body: '<div class="pane-bd">' + U.area('in', L('https://example.com:8443/path/page?name=%E5%BC%A0%E4%B8%89&q=hello%20world#sec2', 'tool.url-parser.ph.in')) + '</div>' },
        { label: L('解析结果', 'tool.url-parser.pane.out'), body: '<div class="pane-bd"><div id="parts"></div>' +
          '<div class="field" style="margin-top:14px"><label>' + L('查询参数（可编辑）', 'tool.url-parser.pane.params') + '</label><div id="params"></div></div>' +
          '<div class="field" style="margin-top:14px"><label>' + L('解析结果', 'tool.url-parser.pane.out') + '</label>' +
          '<textarea class="ta short" id="out" spellcheck="false" readonly></textarea></div></div>' }
      ) + '<div class="stat" id="st">' + L('已解析示例 URL · 可编辑参数后重建', 'tool.url-parser.stat.ready') + '</div>'
    }),
    init(root) {
      let cur = null;
      const input = q(root, '#in'), out = q(root, '#out'), parts = q(root, '#parts'), paramsBox = q(root, '#params');

      const renderParams = list => {
        const wrap = dom('div', 'tbl-wrap'), tbl = dom('table', 'tbl'), thead = dom('thead'), hr = dom('tr');
        [L('键', 'tool.url-parser.col.key'), L('值', 'tool.url-parser.col.val'), L('操作', 'tool.url-parser.col.op')].forEach(h => hr.appendChild(dom('th', '', h)));
        thead.appendChild(hr); tbl.appendChild(thead);
        const tbody = dom('tbody');
        list.forEach(p => {
          const tr = dom('tr');
          const c1 = dom('td'), ki = dom('input', 'inp');
          ki.type = 'text'; ki.className = 'inp param-key'; ki.value = p[0];
          c1.appendChild(ki); tr.appendChild(c1);
          const c2 = dom('td'), vi = dom('input', 'inp');
          vi.type = 'text'; vi.className = 'inp param-val'; vi.value = p[1];
          c2.appendChild(vi); tr.appendChild(c2);
          const c3 = dom('td'), del = dom('button', 'mini', L('删除', 'tool.url-parser.btn.del'));
          del.type = 'button';
          click(del, () => { tr.remove(); });
          c3.appendChild(del); tr.appendChild(c3);
          tbody.appendChild(tr);
        });
        tbl.appendChild(tbody); wrap.appendChild(tbl);
        mount(paramsBox, wrap);
      };
      const currentParams = () => qa(root, '.param-key').map((el, i) => [el.value, (qa(root, '.param-val')[i] || {}).value || '']);

      const parse = () => {
        const raw = (input && input.value ? input.value : '').trim();
        if (raw.length > 8 * 1024) {
          setStat(root, I('输入 {n} 字符，超过 8KB 上限；请缩短后重试', 'tool.url-parser.stat.tooLong', { n: raw.length }), 'err');
          renderTable(parts, [], []); renderParams([]); setVal(out, ''); cur = null; return;
        }
        if (!raw) {
          setStat(root, L('请输入 URL', 'tool.url-parser.stat.empty'), 'warn');
          renderTable(parts, [], []); renderParams([]); setVal(out, ''); cur = null; return;
        }
        let url = null, relative = false, err = null;
        try { url = new URL(raw); }
        catch (e1) {
          err = e1;
          if (/^\/\//.test(raw)) {
            try { url = new URL(raw, 'https:'); relative = true; err = null; }
            catch (e2) { err = e2; }
          } else if (!/^[a-z][a-z0-9+.-]*:/i.test(raw)) {
            try { url = new URL(raw, placeholderBase()); relative = true; err = null; }
            catch (e2) { err = e2; }
          }
        }
        if (!url) {
          setStat(root, I('URL 无效：{msg}；请输入含协议与主机名的完整地址', 'tool.url-parser.stat.invalid', { msg: err && err.message ? err.message : 'invalid' }), 'err');
          renderTable(parts, [], []); renderParams([]); setVal(out, ''); cur = null; return;
        }
        cur = url;
        const U0 = L('不支持', 'tool.web.unsupported');
        renderTable(parts, [L('项目', 'tool.web.item'), L('值', 'tool.web.value')], [
          [L('协议', 'tool.url-parser.protocol'), url.protocol || U0],
          [L('主机名', 'tool.url-parser.host'), url.hostname || U0],
          [L('端口', 'tool.url-parser.port'), url.port || L('（默认端口）', 'tool.url-parser.defaultPort')],
          [L('路径', 'tool.url-parser.path'), url.pathname || '/'],
          [L('查询字符串', 'tool.url-parser.search'), url.search || U0],
          [L('片段', 'tool.url-parser.hash'), url.hash || U0]
        ]);
        const list = [];
        url.searchParams.forEach((v, k) => list.push([k, safeDecode(v)]));
        renderParams(list);
        const lines = [
          I('完整 URL：{v}', 'tool.url-parser.line.href', { v: url.href }),
          I('协议：{v}', 'tool.url-parser.line.protocol', { v: url.protocol || U0 }),
          I('主机名：{v}', 'tool.url-parser.line.host', { v: url.hostname || U0 }),
          I('端口：{v}', 'tool.url-parser.line.port', { v: url.port || L('（默认端口）', 'tool.url-parser.defaultPort') }),
          I('路径：{v}', 'tool.url-parser.line.path', { v: url.pathname || '/' }),
          I('查询字符串：{v}', 'tool.url-parser.line.search', { v: url.search || U0 }),
          I('片段：{v}', 'tool.url-parser.line.hash', { v: url.hash || U0 }),
          L('查询参数：', 'tool.url-parser.paramHeader')
        ];
        if (list.length) list.forEach(p => lines.push(I('  {k} = {v}', 'tool.url-parser.line.param', { k: p[0], v: p[1] })));
        else lines.push(L('（无查询参数）', 'tool.url-parser.stat.noParams'));
        setVal(out, lines.join('\n'));
        setStat(root, relative
          ? I('相对 URL 已按占位基准补全 · {n} 个查询参数', 'tool.url-parser.stat.relative', { n: list.length })
          : I('解析完成 · {n} 个查询参数', 'tool.url-parser.stat.parsed', { n: list.length }), relative ? 'info' : 'ok');
      };
      const rebuild = () => {
        if (!cur) { setStat(root, L('请先解析一个有效的 URL', 'tool.url-parser.stat.noUrl'), 'warn'); return; }
        const u = new URL(cur.href);
        u.search = '';
        currentParams().forEach(p => { if (p[0] !== '') u.searchParams.append(p[0], p[1]); });
        setVal(input, u.href);
        parse();
        setStat(root, L('已重建 URL，可复制或继续编辑', 'tool.url-parser.stat.rebuilt'), 'ok');
      };
      click(q(root, '[data-a="parse"]'), parse);
      click(q(root, '[data-a="rebuild"]'), rebuild);
      click(q(root, '[data-a="add"]'), () => { const list = currentParams(); list.push(['', '']); renderParams(list); });
      click(q(root, '[data-a="copy"]'), () => U.copy((out && out.value) || ''));
      click(q(root, '[data-a="clear"]'), () => {
        setVal(input, ''); setVal(out, ''); cur = null;
        renderTable(parts, [], []); renderParams([]);
        setStat(root, L('已清空', 'tool.web.cleared'));
      });
      bind(input, 'input', debounce(parse, 150));
      setVal(input, L('https://example.com:8443/path/page?name=%E5%BC%A0%E4%B8%89&q=hello%20world#sec2', 'tool.url-parser.ph.in'));
      parse();
    }
  });

  /* ============================ 2. slugify ============================ */
  const slugifyText = (text, sep, mode) => {
    let s = String(text == null ? '' : text).toLowerCase();
    if (mode === 'code') s = s.replace(/[^\x00-\x7f]/g, ch => 'u' + ch.codePointAt(0).toString(16).padStart(4, '0') + sep);
    else if (mode === 'remove') s = s.replace(/[^\x00-\x7f]/g, '');
    const keep = mode === 'keep' ? /[a-z0-9\u3400-\u9fff\s_-]/ : /[a-z0-9\s_-]/;
    s = Array.from(s).map(ch => keep.test(ch) ? ch : sep).join('');
    s = s.replace(/[\s_-]+/g, sep);
    return s.split(sep).filter(Boolean).join(sep);
  };

  T.register({
    id: 'slugify',
    name: L('URL Slug 生成', 'tool.slugify.name'),
    desc: L('文本转小写别名，支持中文保留 / 码点 / 移除', 'tool.slugify.desc'),
    icon: 'a-b',
    tags: ['slug', 'url', '别名', '连字符', 'slugify', 'kebab'],
    category: 'frontend',
    html: U.work({
      title: L('URL Slug 生成', 'tool.slugify.title'),
      desc: L('输入文本实时生成 slug；标点移除、空格转分隔符、连续分隔符合并。', 'tool.slugify.workDesc'),
      badge: badge,
      bar: '<button class="btn" data-a="copy">' + L('复制 Slug', 'tool.slugify.btn.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.slugify.btn.clear') + '</button>',
      html: '<div class="row">' +
        '<div class="field"><label>' + L('分隔符', 'tool.slugify.label.sep') + '</label><select class="sel" id="sep">' +
        '<option value="-">' + L('连字符 (-)', 'tool.slugify.sep.hyphen') + '</option>' +
        '<option value="_">' + L('下划线 (_)', 'tool.slugify.sep.underscore') + '</option></select></div>' +
        '<div class="field"><label>' + L('中文处理', 'tool.slugify.label.cjk') + '</label><select class="sel" id="cjk">' +
        '<option value="keep">' + L('保留中文', 'tool.slugify.cjk.keep') + '</option>' +
        '<option value="code">' + L('转 Unicode 码点', 'tool.slugify.cjk.code') + '</option>' +
        '<option value="remove">' + L('移除中文', 'tool.slugify.cjk.remove') + '</option></select></div></div>' +
        U.panes(
          { label: L('输入', 'tool.web.input'), body: '<div class="pane-bd">' + U.area('in', L('Hello, World! 你好 TywKit  2026', 'tool.slugify.ph.in')) + '</div>' },
          { label: L('Slug 预览', 'tool.slugify.pane.out'), body: '<div class="pane-bd"><textarea class="ta" id="out" spellcheck="false" readonly></textarea></div>' }
        ) + '<div class="stat" id="st">' + L('请输入文本', 'tool.slugify.stat.empty') + '</div>'
    }),
    init(root) {
      const input = q(root, '#in'), out = q(root, '#out'), sep = q(root, '#sep'), cjk = q(root, '#cjk');
      const run = () => {
        const raw = (input && input.value) || '';
        if (raw.length > 4 * 1024) {
          setStat(root, I('输入 {n} 字符，超过 4KB 上限；请缩短后重试', 'tool.slugify.stat.tooLong', { n: raw.length }), 'err');
          setVal(out, ''); return;
        }
        if (!raw.trim()) { setStat(root, L('请输入文本', 'tool.slugify.stat.empty'), 'warn'); setVal(out, ''); return; }
        const result = slugifyText(raw, (sep && sep.value) || '-', (cjk && cjk.value) || 'keep');
        setVal(out, result);
        setStat(root, I('已生成 {n} 字符的 slug', 'tool.slugify.stat.done', { n: result.length }), 'ok');
      };
      bind(input, 'input', run);
      bind(sep, 'change', run);
      bind(cjk, 'change', run);
      click(q(root, '[data-a="copy"]'), () => U.copy((out && out.value) || ''));
      click(q(root, '[data-a="clear"]'), () => { setVal(input, ''); setVal(out, ''); setStat(root, L('已清空', 'tool.web.cleared')); });
      setVal(input, L('Hello, World! 你好 TywKit  2026', 'tool.slugify.ph.in'));
      run();
    }
  });

  /* ============================ 3. basic-auth ============================ */
  const utf8bin = str => {
    if (typeof TextEncoder === 'function') {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return bin;
    }
    return unescape(encodeURIComponent(str));
  };
  const binUtf8 = bin => {
    if (typeof TextDecoder === 'function') {
      return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bin, ch => ch.charCodeAt(0)));
    }
    return decodeURIComponent(escape(bin));
  };
  const shellQuote = s => "'" + String(s == null ? '' : s).replace(/'/g, "'\\''") + "'";

  T.register({
    id: 'basic-auth',
    name: L('Basic Auth 编解码', 'tool.basic-auth.name'),
    desc: L('用户名:密码 与 Authorization: Basic 互转，UTF-8 安全', 'tool.basic-auth.desc'),
    icon: 'B64',
    tags: ['basic', 'auth', '授权', 'base64', '认证', 'authorization'],
    category: 'backend',
    html: U.work({
      title: L('Basic Auth 编解码', 'tool.basic-auth.title'),
      desc: L('本地 Base64 编解码，支持中文；同时给出 curl 示例。', 'tool.basic-auth.workDesc'),
      badge: badge,
      bar: '<button class="btn pri" data-a="encode">' + L('生成 Header', 'tool.basic-auth.btn.encode') + '</button>' +
        '<button class="btn" data-a="decode">' + L('解析', 'tool.basic-auth.btn.decode') + '</button>' +
        '<button class="btn" data-a="copyHeader">' + L('复制 Header', 'tool.basic-auth.btn.copyHeader') + '</button>' +
        '<button class="btn" data-a="copyCurl">' + L('复制 curl', 'tool.basic-auth.btn.copyCurl') + '</button>' +
        '<button class="btn" data-a="copyPair">' + L('复制账号密码', 'tool.basic-auth.btn.copyPair') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.web.clear') + '</button>',
      html: '<div class="row">' +
        '<div class="field"><label>' + L('用户名', 'tool.basic-auth.label.user') + '</label><input class="inp" id="user" spellcheck="false" placeholder="' + L('admin', 'tool.basic-auth.ph.user') + '"></div>' +
        '<div class="field"><label>' + L('密码', 'tool.basic-auth.label.pass') + '</label><input class="inp" id="pass" type="password" spellcheck="false" placeholder="' + L('中文密码123', 'tool.basic-auth.ph.pass') + '"></div></div>' +
        U.panes(
          { label: L('编码：用户名 + 密码', 'tool.basic-auth.pane.encode'), body: '<div class="pane-bd">' +
            '<div class="field"><label>' + L('Authorization 头', 'tool.basic-auth.label.header') + '</label><textarea class="ta short" id="hdr" spellcheck="false" readonly></textarea></div>' +
            '<div class="field" style="margin-top:12px"><label>' + L('curl 示例', 'tool.basic-auth.label.curl') + '</label><textarea class="ta short" id="curl" spellcheck="false" readonly></textarea></div></div>' },
          { label: L('反向：解析 Header', 'tool.basic-auth.pane.decode'), body: '<div class="pane-bd">' +
            '<div class="field"><label>' + L('Basic 头或 Base64', 'tool.basic-auth.label.src') + '</label><input class="inp" id="src" spellcheck="false" placeholder="' + L('Basic YWRtaW46cGFzcw==', 'tool.basic-auth.ph.src') + '"></div>' +
            '<div class="field" style="margin-top:12px"><label>' + L('解码结果', 'tool.basic-auth.label.decoded') + '</label>' +
            '<input class="inp" id="userOut" spellcheck="false" readonly><input class="inp" id="passOut" style="margin-top:8px" spellcheck="false" readonly></div></div>' }
        ) +
        '<p class="hint" style="margin-top:14px">' + L('仅本地编码：Base64 不是加密，请勿在不可信信道明文传输。', 'tool.basic-auth.warn') + '</p>' +
        '<div class="stat" id="st">' + L('已生成示例 Header 并完成反向解析', 'tool.basic-auth.stat.ready') + '</div>'
    }),
    init(root) {
      const user = q(root, '#user'), pass = q(root, '#pass'), src = q(root, '#src');
      const hdr = q(root, '#hdr'), curl = q(root, '#curl'), userOut = q(root, '#userOut'), passOut = q(root, '#passOut');

      const decode = () => {
        const raw = ((src && src.value) || '').trim();
        if (!raw) { setStat(root, L('请输入 Basic 头或 Base64 字符串', 'tool.basic-auth.stat.emptyDecode'), 'warn'); return false; }
        if (raw.length > 8 * 1024) { setStat(root, L('输入超过 8KB 上限，请缩短后重试', 'tool.basic-auth.stat.tooLong'), 'err'); return false; }
        let text = '';
        try {
          const b64 = raw.replace(/^basic\s+/i, '').replace(/\s+/g, '');
          if (!b64 || !/^[A-Za-z0-9+/]+={0,2}$/.test(b64) || b64.length % 4 === 1) throw new Error('bad');
          const pad = b64.length % 4 ? '='.repeat(4 - b64.length % 4) : '';
          text = binUtf8(atob(b64 + pad));
        } catch (e) {
          setStat(root, L('Base64 无效或不是 UTF-8 文本，请检查后重试', 'tool.basic-auth.stat.badBase64'), 'err');
          return false;
        }
        const pos = text.indexOf(':');
        if (pos < 0) {
          setStat(root, L('解码结果中没有冒号分隔符，应为 用户名:密码 格式', 'tool.basic-auth.stat.noColon'), 'err');
          return false;
        }
        setVal(userOut, text.slice(0, pos));
        setVal(passOut, text.slice(pos + 1));
        setStat(root, text.slice(pos + 1).indexOf(':') >= 0
          ? L('解码结果含多个冒号；已按首个冒号拆分，请核对用户名与密码。', 'tool.basic-auth.stat.colonDecode')
          : L('解析成功：用户名与密码已按首个冒号分离', 'tool.basic-auth.stat.decoded'), 'ok');
        return true;
      };
      const encode = () => {
        const u = (user && user.value) || '', p = (pass && pass.value) || '';
        if (!u && !p) { setStat(root, L('用户名与密码不能同时为空', 'tool.basic-auth.stat.emptyEncode'), 'warn'); return; }
        if (u.length + p.length > 8 * 1024) { setStat(root, L('输入超过 8KB 上限，请缩短后重试', 'tool.basic-auth.stat.tooLong'), 'err'); return; }
        let b64 = '';
        try { b64 = btoa(utf8bin(u + ':' + p)); }
        catch (e) { setStat(root, L('Base64 无效或不是 UTF-8 文本，请检查后重试', 'tool.basic-auth.stat.badBase64'), 'err'); return; }
        const header = 'Basic ' + b64;
        setVal(hdr, header);
        setVal(curl, 'curl -H ' + shellQuote('Authorization: ' + header) + ' https://example.com/api\n' +
          'curl -u ' + shellQuote(u + ':' + p) + ' https://example.com/api');
        setVal(src, header);
        const ok = decode();
        if (ok) setStat(root, u.indexOf(':') >= 0
          ? L('用户名含冒号时无法唯一切分，请核对反向解析结果。', 'tool.basic-auth.stat.colonEncode')
          : L('已生成 Authorization 头', 'tool.basic-auth.stat.encoded'), u.indexOf(':') >= 0 ? 'warn' : 'ok');
      };
      click(q(root, '[data-a="encode"]'), encode);
      click(q(root, '[data-a="decode"]'), decode);
      click(q(root, '[data-a="copyHeader"]'), () => U.copy((hdr && hdr.value) || ''));
      click(q(root, '[data-a="copyCurl"]'), () => U.copy((curl && curl.value) || ''));
      click(q(root, '[data-a="copyPair"]'), () => U.copy(I('用户名：{u}\n密码：{p}', 'tool.basic-auth.copy.pair', {
        u: (userOut && userOut.value) || '', p: (passOut && passOut.value) || ''
      })));
      click(q(root, '[data-a="clear"]'), () => {
        ['user', 'pass', 'src', 'hdr', 'curl', 'userOut', 'passOut'].forEach(id => setVal(q(root, '#' + id), ''));
        setStat(root, L('已清空', 'tool.web.cleared'));
      });
      setVal(user, 'admin');
      setVal(pass, '中文密码123');
      encode();
      setStat(root, L('已生成示例 Header 并完成反向解析', 'tool.basic-auth.stat.ready'), 'ok');
    }
  });

  /* ============================ 4. device-info ============================ */
  const probeStorage = (win, name) => {
    try {
      const s = win[name];
      if (!s) return false;
      const k = '__tywkit_probe__';
      s.setItem(k, '1'); s.removeItem(k);
      return true;
    } catch (e) { return false; }
  };
  const utcOffsetText = () => {
    const mins = -new Date().getTimezoneOffset();
    const sign = mins >= 0 ? '+' : '-';
    const a = Math.abs(mins);
    return 'UTC' + sign + String(Math.floor(a / 60)).padStart(2, '0') + ':' + String(a % 60).padStart(2, '0');
  };

  T.register({
    id: 'device-info',
    name: L('设备与环境信息', 'tool.device-info.name'),
    desc: L('本地读取浏览器、屏幕、时区、存储与 Web API 支持情况', 'tool.device-info.desc'),
    icon: 'i',
    tags: ['设备', '浏览器', 'user-agent', '信息', '环境', 'device', 'navigator'],
    category: 'frontend',
    html: U.work({
      title: L('设备与环境信息', 'tool.device-info.title'),
      desc: L('全部来自当前浏览器本地读取，不上传；不支持的项明确标注。', 'tool.device-info.workDesc'),
      badge: badge,
      bar: '<button class="btn pri" data-a="refresh">' + L('重新读取', 'tool.device-info.btn.refresh') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制全部', 'tool.device-info.btn.copy') + '</button>',
      html: '<div id="devTbl"></div><pre class="out" id="devRaw" style="display:none"></pre>' +
        '<div class="stat" id="st">' + L('已读取 {n} 项本地环境信息 · 全部不上传', 'tool.device-info.stat.ready') + '</div>'
    }),
    init(root) {
      let copyText = '';
      const read = () => {
        const win = (typeof window !== 'undefined' && window) || {};
        const na = (typeof navigator !== 'undefined' && navigator) || win.navigator || {};
        const sc = (typeof screen !== 'undefined' && screen) || win.screen || {};
        const N = L('不支持', 'tool.web.unsupported');
        const yes = L('是', 'tool.device-info.val.yes'), no = L('否', 'tool.device-info.val.no');
        const support = L('支持', 'tool.device-info.val.support');
        const ua = String(na.userAgent || '');
        let engine = L('未知', 'tool.device-info.val.unknown');
        if (/Edg\//.test(ua)) engine = 'Edge';
        else if (/Firefox\//.test(ua)) engine = 'Firefox';
        else if (/Chrome\//.test(ua) || /CriOS\//.test(ua)) engine = 'Chrome';
        else if (/Safari\//.test(ua)) engine = 'Safari';
        if (!ua) engine = N;
        let tz = N;
        try { if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) tz = Intl.DateTimeFormat().resolvedOptions().timeZone || N; }
        catch (e) { tz = N; }
        const rows = [
          [L('User-Agent', 'tool.device-info.field.ua'), ua || N],
          [L('浏览器引擎', 'tool.device-info.field.engine'), engine],
          [L('平台 / 操作系统', 'tool.device-info.field.platform'), (na.userAgentData && na.userAgentData.platform) || na.platform || N],
          [L('屏幕宽高', 'tool.device-info.field.screen'), sc.width > 0 && sc.height > 0 ? sc.width + ' x ' + sc.height : N],
          [L('设备像素比 DPR', 'tool.device-info.field.dpr'), win.devicePixelRatio != null ? String(win.devicePixelRatio) : N],
          [L('颜色深度', 'tool.device-info.field.colorDepth'), sc.colorDepth != null ? String(sc.colorDepth) + ' bit' : N],
          [L('时区', 'tool.device-info.field.timezone'), tz],
          [L('UTC 偏移', 'tool.device-info.field.utcOffset'), utcOffsetText()],
          [L('语言', 'tool.device-info.field.language'), na.language || N],
          [L('首选语言列表', 'tool.device-info.field.languages'), Array.isArray(na.languages) && na.languages.length ? na.languages.join(', ') : N],
          [L('硬件并发数', 'tool.device-info.field.cores'), na.hardwareConcurrency > 0 ? String(na.hardwareConcurrency) : N],
          [L('设备内存', 'tool.device-info.field.memory'), na.deviceMemory != null ? String(na.deviceMemory) + ' GB' : N],
          [L('网络状态', 'tool.device-info.field.online'), typeof na.onLine === 'boolean' ? (na.onLine ? L('在线', 'tool.device-info.val.online') : L('离线', 'tool.device-info.val.offline')) : N],
          [L('Cookie 开启', 'tool.device-info.field.cookie'), typeof na.cookieEnabled === 'boolean' ? (na.cookieEnabled ? yes : no) : N],
          [L('localStorage 可用', 'tool.device-info.field.localStorage'), probeStorage(win, 'localStorage') ? yes : no],
          [L('sessionStorage 可用', 'tool.device-info.field.sessionStorage'), probeStorage(win, 'sessionStorage') ? yes : no],
          [L('Web Crypto 可用', 'tool.device-info.field.crypto'), (win.crypto && win.crypto.subtle) ? support : N],
          [L('触控支持', 'tool.device-info.field.touch'), ('ontouchstart' in win || na.maxTouchPoints > 0) ? support : N],
          [L('最大触摸点数', 'tool.device-info.field.maxTouch'), na.maxTouchPoints != null ? String(na.maxTouchPoints) : N]
        ];
        renderTable(q(root, '#devTbl'), [L('项目', 'tool.web.item'), L('值', 'tool.web.value')], rows);
        copyText = rows.map(r => r[0] + ': ' + r[1]).join('\n');
        setTxt(q(root, '#devRaw'), copyText);
        setStat(root, I('已读取 {n} 项本地环境信息 · 全部不上传', 'tool.device-info.stat.ready', { n: rows.length }), 'ok');
      };
      click(q(root, '[data-a="refresh"]'), read);
      click(q(root, '[data-a="copy"]'), () => U.copy(copyText));
      read();
    }
  });

  /* ============================ 5. svg-placeholder ============================ */
  const escXml = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  const HEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

  T.register({
    id: 'svg-placeholder',
    name: L('SVG 占位图生成', 'tool.svg-placeholder.name'),
    desc: L('宽高 / 颜色 / 形状 / 文字生成 SVG 源码、预览与下载', 'tool.svg-placeholder.desc'),
    icon: 'SVG',
    tags: ['svg', '占位图', 'placeholder', '图片', 'image', 'mock'],
    category: 'frontend',
    html: U.work({
      title: L('SVG 占位图生成', 'tool.svg-placeholder.title'),
      desc: L('纯本地生成 SVG 源码；预览通过 data URI 加载，不执行脚本。', 'tool.svg-placeholder.workDesc'),
      badge: badge,
      bar: '<button class="btn pri" data-a="gen">' + L('生成 SVG', 'tool.svg-placeholder.btn.gen') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制源码', 'tool.svg-placeholder.btn.copy') + '</button>' +
        '<button class="btn" data-a="download">' + L('下载 .svg', 'tool.svg-placeholder.btn.download') + '</button>',
      html: '<div class="row">' +
        '<div class="field"><label>' + L('宽度', 'tool.svg-placeholder.label.w') + '</label><input class="inp" id="w" value="800" inputmode="numeric"></div>' +
        '<div class="field"><label>' + L('高度', 'tool.svg-placeholder.label.h') + '</label><input class="inp" id="h" value="400" inputmode="numeric"></div>' +
        '<div class="field"><label>' + L('背景色', 'tool.svg-placeholder.label.bg') + '</label><input class="inp" id="bg" value="#4f46e5" spellcheck="false"></div>' +
        '<div class="field"><label>' + L('文字色', 'tool.svg-placeholder.label.fg') + '</label><input class="inp" id="fg" value="#ffffff" spellcheck="false"></div>' +
        '<div class="field"><label>' + L('形状', 'tool.svg-placeholder.label.shape') + '</label><select class="sel" id="shape">' +
        '<option value="rect">' + L('矩形', 'tool.svg-placeholder.shape.rect') + '</option>' +
        '<option value="rounded">' + L('圆角矩形', 'tool.svg-placeholder.shape.rounded') + '</option>' +
        '<option value="circle">' + L('圆形', 'tool.svg-placeholder.shape.circle') + '</option></select></div></div>' +
        '<div class="field" style="margin-bottom:18px"><label>' + L('占位文字', 'tool.svg-placeholder.label.text') + '</label>' +
        U.area('text', L('Hello TywKit 你好', 'tool.svg-placeholder.ph.text')) + '</div>' +
        U.panes(
          { label: L('SVG 源码', 'tool.svg-placeholder.pane.out'), body: '<div class="pane-bd"><textarea class="ta" id="out" spellcheck="false" readonly></textarea></div>' },
          { label: L('预览', 'tool.svg-placeholder.pane.preview'), body: '<div class="pane-bd"><img id="preview" alt="' + L('SVG 占位图预览', 'tool.svg-placeholder.alt') + '" style="max-width:100%;height:auto;display:block"></div>' }
        ) + '<div class="stat" id="st">' + L('已生成示例 SVG · 修改参数后重新生成', 'tool.svg-placeholder.stat.ready') + '</div>'
    }),
    init(root) {
      let lastSvg = '', lastW = 800, lastH = 400;
      const gen = () => {
        const w = parseInt(((q(root, '#w') || {}).value), 10);
        const h = parseInt(((q(root, '#h') || {}).value), 10);
        if (!(w >= 1 && w <= 5000 && h >= 1 && h <= 5000)) {
          setStat(root, L('宽度和高度需为 1 ~ 5000 的整数', 'tool.svg-placeholder.stat.invalidSize'), 'err');
          return false;
        }
        let bg = ((q(root, '#bg') || {}).value || '').trim();
        let fg = ((q(root, '#fg') || {}).value || '').trim();
        let colorWarn = false;
        if (!HEX.test(bg)) { bg = '#4f46e5'; colorWarn = true; }
        if (!HEX.test(fg)) { fg = '#ffffff'; colorWarn = true; }
        const chars = Array.from(((q(root, '#text') || {}).value || ''));
        const truncated = chars.length > 60;
        const text = truncated ? chars.slice(0, 60).join('') : chars.join('');
        const shape = ((q(root, '#shape') || {}).value) || 'rect';
        let body;
        if (shape === 'circle') {
          body = '<circle cx="' + (w / 2) + '" cy="' + (h / 2) + '" r="' + (Math.min(w, h) / 2) + '" fill="' + escXml(bg) + '"/>';
        } else if (shape === 'rounded') {
          body = '<rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="' + Math.min(24, Math.floor(Math.min(w, h) / 8)) + '" fill="' + escXml(bg) + '"/>';
        } else {
          body = '<rect width="' + w + '" height="' + h + '" fill="' + escXml(bg) + '"/>';
        }
        const fs = Math.max(10, Math.min(64, Math.floor(Math.min(w, h) / 6)));
        body += '<text x="50%" y="50%" fill="' + escXml(fg) + '" font-family="sans-serif" font-size="' + fs +
          '" text-anchor="middle" dominant-baseline="middle">' + escXml(text) + '</text>';
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h +
          '" viewBox="0 0 ' + w + ' ' + h + '" role="img"><title>Placeholder</title>' + body + '</svg>';
        setVal(q(root, '#out'), svg);
        const img = q(root, '#preview');
        if (img) { try { img.setAttribute('src', 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)); } catch (e) {} }
        lastSvg = svg; lastW = w; lastH = h;
        const shapeLabel = shape === 'circle' ? L('圆形', 'tool.svg-placeholder.shape.circle')
          : shape === 'rounded' ? L('圆角矩形', 'tool.svg-placeholder.shape.rounded')
            : L('矩形', 'tool.svg-placeholder.shape.rect');
        setStat(root, truncated
          ? I('文字超过 {n} 字符，已截断显示', 'tool.svg-placeholder.stat.truncated', { n: 60 })
          : colorWarn ? L('颜色需为 HEX 格式（如 #4f46e5）；已使用默认值', 'tool.svg-placeholder.stat.badColor')
            : I('SVG 已生成 · {w} x {h} · {shape}', 'tool.svg-placeholder.stat.generated', { w: w, h: h, shape: shapeLabel }), truncated || colorWarn ? 'warn' : 'ok');
        return true;
      };
      click(q(root, '[data-a="gen"]'), gen);
      click(q(root, '[data-a="copy"]'), () => U.copy((q(root, '#out') || {}).value || ''));
      click(q(root, '[data-a="download"]'), () => {
        if (!lastSvg && !gen()) return;
        download('placeholder-' + lastW + 'x' + lastH + '.svg', lastSvg, 'image/svg+xml;charset=utf-8');
      });
      ['w', 'h', 'bg', 'fg', 'text', 'shape'].forEach(id => {
        const el = q(root, '#' + id);
        bind(el, 'input', debounce(gen, 150));
        bind(el, 'change', debounce(gen, 150));
      });
      setVal(q(root, '#text'), 'Hello TywKit 你好');
      gen();
      setStat(root, L('已生成示例 SVG · 修改参数后重新生成', 'tool.svg-placeholder.stat.ready'), 'ok');
    }
  });
})();
