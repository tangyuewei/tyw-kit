(function () {
  'use strict';
  const T = window.TywKit, U = T.ui;

  // 工具层 i18n：core.js 已提供 T.i18n；缺失时回退中文，保证独立加载不报错
  if (!T.i18n) T.i18n = { lang: 'zh', t: (k, f) => f, add: () => {} };
  const L = (zh, key) => T.i18n.t(key, zh);
  const F = (zh, key, vars) => {
    let s = L(zh, key);
    if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(String(vars[k])); });
    return s;
  };
  const q = (root, sel) => (root && root.querySelector) ? root.querySelector(sel) : null;
  const setStat = (st, msg, cls) => { if (!st) return; st.textContent = msg; st.className = 'stat' + (cls ? ' ' + cls : ''); };
  const hasDOM = () => typeof document !== 'undefined' && document && typeof document.createElement === 'function';
  const isScalar = v => v === null || v === undefined || typeof v !== 'object' ||
    (Array.isArray(v) && v.every(x => x === null || typeof x !== 'object'));

  const ZH = {
    'tool.convert.badge': '本地运行', 'tool.convert.copy': '复制结果', 'tool.convert.clear': '清空',
    'tool.convert.sample': '示例', 'tool.convert.in': '输入', 'tool.convert.out': '输出',
    'tool.convert.result': '结果…', 'tool.convert.ready': '就绪', 'tool.convert.cleared': '已清空',
    'tool.convert.empty': '请先输入内容', 'tool.convert.tooLarge': '内容过大，上限 {max}',
    'tool.integer-base.name': '整数进制转换', 'tool.integer-base.desc': 'BigInt 大数与负数，2–36 进制互转',
    'tool.integer-base.title': '整数进制转换', 'tool.integer-base.workDesc': '支持 0x / 0b / 0o 前缀识别，非法字符就地提示。',
    'tool.integer-base.ph': 'FF', 'tool.integer-base.from': '源进制', 'tool.integer-base.to': '目标进制',
    'tool.integer-base.auto': '自动识别前缀', 'tool.integer-base.custom': '自定义', 'tool.integer-base.swap': '⇅ 交换',
    'tool.integer-base.run': '转换', 'tool.integer-base.colBase': '进制', 'tool.integer-base.colValue': '值',
    'tool.integer-base.rowBin': '二进制', 'tool.integer-base.rowOct': '八进制', 'tool.integer-base.rowDec': '十进制',
    'tool.integer-base.rowHex': '十六进制', 'tool.integer-base.rowCustom': '自定义（{b}）',
    'tool.integer-base.done': '转换完成 · 源进制 {f} → 目标 {t}', 'tool.integer-base.empty': '请输入整数',
    'tool.integer-base.badBase': '进制必须在 2–36 之间：{b}', 'tool.integer-base.badDigit': '字符「{c}」在 {b} 进制中非法',
    'tool.integer-base.badCustom': '自定义进制必须是 2–36 的整数',
    'tool.list-converter.name': '列表转换', 'tool.list-converter.desc': '分隔符、去重、排序、JSON、SQL IN',
    'tool.list-converter.title': '列表转换', 'tool.list-converter.workDesc': '自动识别分隔方式，实时预览并复制结果。',
    'tool.list-converter.ph': 'apple, banana, apple, cherry', 'tool.list-converter.split': '分隔方式',
    'tool.list-converter.mode': '输出格式', 'tool.list-converter.sep': '分隔符', 'tool.list-converter.prefix': '前缀',
    'tool.list-converter.suffix': '后缀', 'tool.list-converter.dedupe': '去重', 'tool.list-converter.dropEmpty': '去空行',
    'tool.list-converter.sortAsc': '升序', 'tool.list-converter.sortDesc': '降序', 'tool.list-converter.auto': '自动识别',
    'tool.list-converter.newline': '每行', 'tool.list-converter.comma': '逗号', 'tool.list-converter.semicolon': '分号',
    'tool.list-converter.space': '空格', 'tool.list-converter.tab': '制表符', 'tool.list-converter.jsonArray': 'JSON 数组',
    'tool.list-converter.quoted': '带引号逗号串', 'tool.list-converter.sqlIn': 'SQL IN 子句', 'tool.list-converter.plain': '自定义分隔',
    'tool.list-converter.done': '完成 · {n} 项', 'tool.list-converter.empty': '请输入列表内容',
    'tool.list-converter.limit': '列表超过 10000 项上限（当前 {n} 项）',
    'tool.json-csv.name': 'JSON 与 CSV 互转', 'tool.json-csv.desc': '对象数组互转，嵌套字段扁平化',
    'tool.json-csv.title': 'JSON 与 CSV 互转', 'tool.json-csv.workDesc': 'JSON 对象数组与 CSV 互转，自动提取表头并处理引号转义。',
    'tool.json-csv.ph': '在此粘贴 JSON 或 CSV', 'tool.json-csv.toCsv': 'JSON → CSV', 'tool.json-csv.toJson': 'CSV → JSON',
    'tool.json-csv.invalidJson': 'JSON 无效：第 {l} 行第 {c} 列 · {m}', 'tool.json-csv.unclosed': 'CSV 引号未闭合',
    'tool.json-csv.notObject': 'JSON 顶层必须是对象或数组', 'tool.json-csv.doneCsv': 'CSV 已生成 · {n} 行',
    'tool.json-csv.doneJson': 'JSON 已生成 · {n} 条记录',
    'tool.xml-formatter.name': 'XML 格式化', 'tool.xml-formatter.desc': '美化 / 压缩 / 校验，保留注释与 CDATA',
    'tool.xml-formatter.title': 'XML 格式化', 'tool.xml-formatter.workDesc': '本地解析 XML，支持 2/4 空格缩进、压缩与行号报错。',
    'tool.xml-formatter.ph': '在此粘贴 XML', 'tool.xml-formatter.pretty2': '美化 · 2 空格', 'tool.xml-formatter.pretty4': '美化 · 4 空格',
    'tool.xml-formatter.minify': '压缩', 'tool.xml-formatter.validate': '校验', 'tool.xml-formatter.valid': 'XML 有效 · {n} 个元素',
    'tool.xml-formatter.unclosed': '第 {l} 行：标签 <{t}> 未闭合', 'tool.xml-formatter.mismatch': '第 {l} 行：闭合标签 </{t}> 不匹配',
    'tool.xml-formatter.multiRoot': '第 {l} 行：存在多个根节点', 'tool.xml-formatter.badChar': '第 {l} 行：存在非法控制字符',
    'tool.xml-formatter.empty': '请输入 XML', 'tool.xml-formatter.parseFail': '第 {l} 行：XML 解析失败 · {m}',
    'tool.yaml-formatter.name': 'YAML 格式化', 'tool.yaml-formatter.desc': '美化 / 压缩 / 校验，轻量实现',
    'tool.yaml-formatter.title': 'YAML 格式化', 'tool.yaml-formatter.workDesc': '轻量实现，复杂 YAML 特性（锚点/多文档）不支持，上限 200 KB。',
    'tool.yaml-formatter.ph': '在此粘贴 YAML', 'tool.yaml-formatter.pretty': '美化 · 2 空格',
    'tool.yaml-formatter.minify': '压缩', 'tool.yaml-formatter.validate': '校验',
    'tool.yaml-formatter.note': '轻量实现：不支持锚点与多文档', 'tool.yaml-formatter.noColon': '第 {l} 行：映射项缺少冒号',
    'tool.yaml-formatter.badIndent': '第 {l} 行：缩进不一致', 'tool.yaml-formatter.badValue': '第 {l} 行：无法解析值',
    'tool.yaml-formatter.valid': 'YAML 有效 · {n} 行', 'tool.yaml-formatter.empty': '请输入 YAML',
    'tool.toml-convert.name': 'TOML 与 JSON 互转', 'tool.toml-convert.desc': '配置文件互转，支持常用子集',
    'tool.toml-convert.title': 'TOML 与 JSON 互转', 'tool.toml-convert.workDesc': '支持 TOML 1.0 常用子集：表、数组、日期与行内注释。',
    'tool.toml-convert.ph': '在此粘贴 TOML 或 JSON', 'tool.toml-convert.note': '支持 TOML 1.0 常用子集',
    'tool.toml-convert.toJson': 'TOML → JSON', 'tool.toml-convert.toToml': 'JSON → TOML',
    'tool.toml-convert.badLine': '第 {l} 行：TOML 语法错误', 'tool.toml-convert.badValue': '第 {l} 行：无法解析值',
    'tool.toml-convert.doneJson': 'JSON 已生成', 'tool.toml-convert.doneToml': 'TOML 已生成',
    'tool.toml-convert.empty': '请输入 TOML 或 JSON',
    'tool.base64-file.name': '文件与 Base64 互转', 'tool.base64-file.desc': '本地读写文件、图片预览与下载',
    'tool.base64-file.title': '文件与 Base64 互转', 'tool.base64-file.workDesc': '文件不超过 5 MB；全部在浏览器本地完成，不上传。',
    'tool.base64-file.ph': '粘贴 Base64 或 data URL', 'tool.base64-file.pick': '选择文件', 'tool.base64-file.download': '下载文件',
    'tool.base64-file.b64': '纯 Base64', 'tool.base64-file.url': 'Data URL', 'tool.base64-file.preview': '图片预览',
    'tool.base64-file.meta': '文件信息', 'tool.base64-file.fileName': '保存文件名', 'tool.base64-file.mime': 'MIME 类型',
    'tool.base64-file.mimePh': 'text/plain', 'tool.base64-file.namePh': 'output.txt', 'tool.base64-file.large': '文件过大，上限 5 MB',
    'tool.base64-file.bad': 'Base64 内容非法', 'tool.base64-file.loaded': '已读取 · {n} 字节',
    'tool.base64-file.decoded': '已解码 · {n} 字节 · MIME {m}', 'tool.base64-file.empty': '请输入 Base64 或 data URL',
    'tool.base64-file.ready': '本地文件处理就绪', 'tool.base64-file.noReader': '当前环境不支持 FileReader',
    'tool.base64-file.noDownload': '当前环境不支持下载',
    'tool.markdown-html.name': 'Markdown 转 HTML', 'tool.markdown-html.desc': '轻量解析，源码可复制，预览安全转义',
    'tool.markdown-html.title': 'Markdown 转 HTML', 'tool.markdown-html.workDesc': '本地生成 HTML 源码；原文标签先转义，预览只渲染白名单标签。',
    'tool.markdown-html.ph': '在此输入 Markdown', 'tool.markdown-html.source': 'HTML 源码', 'tool.markdown-html.preview': '预览',
    'tool.markdown-html.render': '渲染', 'tool.markdown-html.copySource': '复制源码', 'tool.markdown-html.unclosed': '代码块未闭合，已自动补上',
    'tool.markdown-html.empty': '请输入 Markdown', 'tool.markdown-html.done': '渲染完成 · {n} 字符',
    'tool.markdown-html.safe': '原文标签已转义，预览仅使用白名单标签'
  };

  const EN = {
    'tool.convert.badge': 'Local only', 'tool.convert.copy': 'Copy result', 'tool.convert.clear': 'Clear',
    'tool.convert.sample': 'Sample', 'tool.convert.in': 'INPUT', 'tool.convert.out': 'OUTPUT',
    'tool.convert.result': 'Result…', 'tool.convert.ready': 'Ready', 'tool.convert.cleared': 'Cleared',
    'tool.convert.empty': 'Enter some content first', 'tool.convert.tooLarge': 'Content too large; limit is {max}',
    'tool.integer-base.name': 'Integer Base Converter', 'tool.integer-base.desc': 'BigInt, negatives and bases 2-36',
    'tool.integer-base.title': 'Integer Base Converter', 'tool.integer-base.workDesc': 'Supports 0x / 0b / 0o prefixes and reports invalid digits in place.',
    'tool.integer-base.ph': 'FF', 'tool.integer-base.from': 'Source base', 'tool.integer-base.to': 'Target base',
    'tool.integer-base.auto': 'Detect prefix', 'tool.integer-base.custom': 'Custom', 'tool.integer-base.swap': 'Swap bases',
    'tool.integer-base.run': 'Convert', 'tool.integer-base.colBase': 'Base', 'tool.integer-base.colValue': 'Value',
    'tool.integer-base.rowBin': 'Binary', 'tool.integer-base.rowOct': 'Octal', 'tool.integer-base.rowDec': 'Decimal',
    'tool.integer-base.rowHex': 'Hexadecimal', 'tool.integer-base.rowCustom': 'Custom ({b})',
    'tool.integer-base.done': 'Converted · source {f} to target {t}', 'tool.integer-base.empty': 'Enter an integer',
    'tool.integer-base.badBase': 'Base must be between 2 and 36: {b}', 'tool.integer-base.badDigit': 'Character "{c}" is invalid in base {b}',
    'tool.integer-base.badCustom': 'Custom base must be an integer from 2 to 36',
    'tool.list-converter.name': 'List Converter', 'tool.list-converter.desc': 'Delimiters, dedupe, sorting, JSON and SQL IN',
    'tool.list-converter.title': 'List Converter', 'tool.list-converter.workDesc': 'Auto-detects delimiters; results preview live and are copyable.',
    'tool.list-converter.ph': 'apple, banana, apple, cherry', 'tool.list-converter.split': 'Split by',
    'tool.list-converter.mode': 'Output format', 'tool.list-converter.sep': 'Separator', 'tool.list-converter.prefix': 'Prefix',
    'tool.list-converter.suffix': 'Suffix', 'tool.list-converter.dedupe': 'Dedupe', 'tool.list-converter.dropEmpty': 'Drop blanks',
    'tool.list-converter.sortAsc': 'Sort A to Z', 'tool.list-converter.sortDesc': 'Sort Z to A', 'tool.list-converter.auto': 'Auto',
    'tool.list-converter.newline': 'Newline', 'tool.list-converter.comma': 'Comma', 'tool.list-converter.semicolon': 'Semicolon',
    'tool.list-converter.space': 'Space', 'tool.list-converter.tab': 'Tab', 'tool.list-converter.jsonArray': 'JSON array',
    'tool.list-converter.quoted': 'Quoted comma list', 'tool.list-converter.sqlIn': 'SQL IN clause', 'tool.list-converter.plain': 'Custom separator',
    'tool.list-converter.done': 'Done · {n} items', 'tool.list-converter.empty': 'Enter a list',
    'tool.list-converter.limit': 'List exceeds the 10000-item limit ({n} found)',
    'tool.json-csv.name': 'JSON and CSV Converter', 'tool.json-csv.desc': 'Convert object arrays and flatten nested fields',
    'tool.json-csv.title': 'JSON and CSV Converter', 'tool.json-csv.workDesc': 'Convert between JSON object arrays and CSV, with automatic headers and quote escaping.',
    'tool.json-csv.ph': 'Paste JSON or CSV here', 'tool.json-csv.toCsv': 'JSON to CSV', 'tool.json-csv.toJson': 'CSV to JSON',
    'tool.json-csv.invalidJson': 'Invalid JSON: line {l}, column {c} - {m}', 'tool.json-csv.unclosed': 'Unclosed quote in CSV',
    'tool.json-csv.notObject': 'JSON root must be an object or array', 'tool.json-csv.doneCsv': 'CSV generated · {n} rows',
    'tool.json-csv.doneJson': 'JSON generated · {n} records',
    'tool.xml-formatter.name': 'XML Formatter', 'tool.xml-formatter.desc': 'Pretty-print, minify and validate; keeps comments and CDATA',
    'tool.xml-formatter.title': 'XML Formatter', 'tool.xml-formatter.workDesc': 'Parses XML locally with 2/4-space indent, minify and line-number errors.',
    'tool.xml-formatter.ph': 'Paste XML here', 'tool.xml-formatter.pretty2': 'Pretty · 2 spaces', 'tool.xml-formatter.pretty4': 'Pretty · 4 spaces',
    'tool.xml-formatter.minify': 'Minify', 'tool.xml-formatter.validate': 'Validate', 'tool.xml-formatter.valid': 'Valid XML · {n} elements',
    'tool.xml-formatter.unclosed': 'Line {l}: tag <{t}> is not closed', 'tool.xml-formatter.mismatch': 'Line {l}: closing tag </{t}> does not match',
    'tool.xml-formatter.multiRoot': 'Line {l}: multiple root elements', 'tool.xml-formatter.badChar': 'Line {l}: illegal control character',
    'tool.xml-formatter.empty': 'Enter XML', 'tool.xml-formatter.parseFail': 'Line {l}: XML parse failed - {m}',
    'tool.yaml-formatter.name': 'YAML Formatter', 'tool.yaml-formatter.desc': 'Pretty-print, minify and validate; lightweight',
    'tool.yaml-formatter.title': 'YAML Formatter', 'tool.yaml-formatter.workDesc': 'Lightweight implementation; advanced YAML features (anchors / multi-document) are not supported. Limit 200 KB.',
    'tool.yaml-formatter.ph': 'Paste YAML here', 'tool.yaml-formatter.pretty': 'Pretty · 2 spaces',
    'tool.yaml-formatter.minify': 'Minify', 'tool.yaml-formatter.validate': 'Validate',
    'tool.yaml-formatter.note': 'Lightweight: anchors and multi-document files are not supported', 'tool.yaml-formatter.noColon': 'Line {l}: mapping entry has no colon',
    'tool.yaml-formatter.badIndent': 'Line {l}: inconsistent indentation', 'tool.yaml-formatter.badValue': 'Line {l}: cannot parse value',
    'tool.yaml-formatter.valid': 'Valid YAML · {n} lines', 'tool.yaml-formatter.empty': 'Enter YAML',
    'tool.toml-convert.name': 'TOML and JSON Converter', 'tool.toml-convert.desc': 'Convert config files, common subset',
    'tool.toml-convert.title': 'TOML and JSON Converter', 'tool.toml-convert.workDesc': 'Supports a common subset of TOML 1.0: tables, arrays, dates and inline comments.',
    'tool.toml-convert.ph': 'Paste TOML or JSON here', 'tool.toml-convert.note': 'Supports a common subset of TOML 1.0',
    'tool.toml-convert.toJson': 'TOML to JSON', 'tool.toml-convert.toToml': 'JSON to TOML',
    'tool.toml-convert.badLine': 'Line {l}: TOML syntax error', 'tool.toml-convert.badValue': 'Line {l}: cannot parse value',
    'tool.toml-convert.doneJson': 'JSON generated', 'tool.toml-convert.doneToml': 'TOML generated',
    'tool.toml-convert.empty': 'Enter TOML or JSON',
    'tool.base64-file.name': 'File and Base64 Converter', 'tool.base64-file.desc': 'Local file I/O, image preview and download',
    'tool.base64-file.title': 'File and Base64 Converter', 'tool.base64-file.workDesc': 'Files up to 5 MB; everything stays in your browser.',
    'tool.base64-file.ph': 'Paste Base64 or a data URL', 'tool.base64-file.pick': 'Choose file', 'tool.base64-file.download': 'Download file',
    'tool.base64-file.b64': 'Pure Base64', 'tool.base64-file.url': 'Data URL', 'tool.base64-file.preview': 'Image preview',
    'tool.base64-file.meta': 'File info', 'tool.base64-file.fileName': 'Save as', 'tool.base64-file.mime': 'MIME type',
    'tool.base64-file.mimePh': 'text/plain', 'tool.base64-file.namePh': 'output.txt', 'tool.base64-file.large': 'File too large; limit is 5 MB',
    'tool.base64-file.bad': 'Invalid Base64 content', 'tool.base64-file.loaded': 'Loaded · {n} bytes',
    'tool.base64-file.decoded': 'Decoded · {n} bytes · MIME {m}', 'tool.base64-file.empty': 'Enter Base64 or a data URL',
    'tool.base64-file.ready': 'Local file processing ready', 'tool.base64-file.noReader': 'FileReader is not available in this environment',
    'tool.base64-file.noDownload': 'Download is not available in this environment',
    'tool.markdown-html.name': 'Markdown to HTML', 'tool.markdown-html.desc': 'Lightweight parsing, copyable source and safe preview',
    'tool.markdown-html.title': 'Markdown to HTML', 'tool.markdown-html.workDesc': 'HTML source is generated locally; raw tags are escaped and the preview only renders whitelisted tags.',
    'tool.markdown-html.ph': 'Enter Markdown here', 'tool.markdown-html.source': 'HTML source', 'tool.markdown-html.preview': 'Preview',
    'tool.markdown-html.render': 'Render', 'tool.markdown-html.copySource': 'Copy source', 'tool.markdown-html.unclosed': 'Unclosed code fence; auto-closed',
    'tool.markdown-html.empty': 'Enter Markdown', 'tool.markdown-html.done': 'Rendered · {n} characters',
    'tool.markdown-html.safe': 'Raw tags escaped; preview uses whitelisted tags only'
  };

  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const bar = (main, copy) => '<button class="btn pri" data-a="run">' + main + '</button>' +
    '<button class="btn" data-a="copy">' + copy + '</button>' +
    '<button class="btn danger" data-a="clear">' + L('清空', 'tool.convert.clear') + '</button>';
  const panes = (ph, outPh) => U.panes(
    { label: L('输入', 'tool.convert.in'), body: U.area('in', ph) },
    { label: L('输出', 'tool.convert.out'), body: U.area('out', outPh || L('结果…', 'tool.convert.result')) }
  );

  /* ================= 1. integer-base ================= */
  T.register({
    id: 'integer-base', name: L('整数进制转换', 'tool.integer-base.name'), desc: L('BigInt 大数与负数，2–36 进制互转', 'tool.integer-base.desc'),
    icon: '2→36', tags: ['进制', '二进制', '十六进制', 'binary', 'hex', 'base'], category: 'format',
    html: U.work({
      title: L('整数进制转换', 'tool.integer-base.title'), desc: L('支持 0x / 0b / 0o 前缀识别，非法字符就地提示。', 'tool.integer-base.workDesc'),
      badge: L('本地运行', 'tool.convert.badge'),
      bar: bar(L('转换', 'tool.integer-base.run'), L('复制结果', 'tool.convert.copy')).replace('data-a="run"', 'data-a="run"') +
        '<button class="btn" data-a="swap">' + L('⇅ 交换', 'tool.integer-base.swap') + '</button>',
      html: '<div class="row">' +
        '<div class="field" style="flex:1"><label>' + L('源进制', 'tool.integer-base.from') + '</label><select class="inp" id="from">' +
        '<option value="auto">' + L('自动识别前缀', 'tool.integer-base.auto') + '</option>' +
        '<option value="2">2</option><option value="8">8</option><option value="10">10</option><option value="16" selected>16</option><option value="36">36</option>' +
        '<option value="custom">' + L('自定义', 'tool.integer-base.custom') + '</option></select></div>' +
        '<div class="field" style="flex:1"><label>' + L('目标进制', 'tool.integer-base.to') + '</label><select class="inp" id="to">' +
        '<option value="2">2</option><option value="8">8</option><option value="10" selected>10</option><option value="16">16</option><option value="36">36</option>' +
        '<option value="custom">' + L('自定义', 'tool.integer-base.custom') + '</option></select></div></div>' +
        '<div class="row">' +
        '<div class="field" style="flex:1"><label>' + L('源进制', 'tool.integer-base.from') + ' · ' + L('自定义', 'tool.integer-base.custom') + '</label><input class="inp" id="fromCustom" type="number" min="2" max="36" value="16"></div>' +
        '<div class="field" style="flex:1"><label>' + L('目标进制', 'tool.integer-base.to') + ' · ' + L('自定义', 'tool.integer-base.custom') + '</label><input class="inp" id="toCustom" type="number" min="2" max="36" value="10"></div></div>' +
        panes(L('FF', 'tool.integer-base.ph')) +
        '<div class="pane" style="margin-top:18px"><div class="pane-hd">' + L('进制对照', 'tool.integer-base.colBase') + '</div><div class="pane-bd" id="tbl"></div></div>' +
        '<div class="stat" id="st">' + L('就绪', 'tool.convert.ready') + '</div>'
    }),
    init(root) {
      const i = q(root, '#in'), o = q(root, '#out'), st = q(root, '#st');
      const from = q(root, '#from'), to = q(root, '#to'), fc = q(root, '#fromCustom'), tc = q(root, '#toCustom'), tbl = q(root, '#tbl');
      if (i && !i.value) i.value = 'FF';
      const baseOf = (sel, custom, preset) => {
        const v = sel && sel.value;
        if (v === 'auto') return 0;
        if (v === 'custom') return Number(custom && custom.value);
        return Number(v || preset);
      };
      const label = b => b === 2 ? L('二进制', 'tool.integer-base.rowBin') : b === 8 ? L('八进制', 'tool.integer-base.rowOct') :
        b === 10 ? L('十进制', 'tool.integer-base.rowDec') : b === 16 ? L('十六进制', 'tool.integer-base.rowHex') :
          F('自定义（{b}）', 'tool.integer-base.rowCustom', { b: b });
      const run = () => {
        const raw = (i && i.value || '').trim();
        if (!raw) { setStat(st, L('请输入整数', 'tool.integer-base.empty'), 'warn'); return; }
        const src = baseOf(from, fc, 16), dst = baseOf(to, tc, 10);
        if (!Number.isInteger(src) || (src !== 0 && (src < 2 || src > 36))) { setStat(st, F('进制必须在 2–36 之间：{b}', 'tool.integer-base.badBase', { b: src }), 'err'); return; }
        if (!Number.isInteger(dst) || dst < 2 || dst > 36) { setStat(st, F('进制必须在 2–36 之间：{b}', 'tool.integer-base.badBase', { b: dst }), 'err'); return; }
        let body = raw, neg = false;
        if (body.charAt(0) === '-' || body.charAt(0) === '+') { neg = body.charAt(0) === '-'; body = body.slice(1); }
        let base = src;
        if (base === 0) {
          const m = /^(0[xX]|0[bB]|0[oO])/.exec(body);
          if (m) { const ch = m[1].charAt(1).toLowerCase(); base = ch === 'x' ? 16 : ch === 'b' ? 2 : 8; body = body.slice(2); }
          else base = 10;
        }
        const digits = '0123456789abcdefghijklmnopqrstuvwxyz'.slice(0, base);
        let v = BigInt(0);
        for (let k = 0; k < body.length; k++) {
          const d = digits.indexOf(body.charAt(k).toLowerCase());
          if (d < 0) { setStat(st, F('字符「{c}」在 {b} 进制中非法', 'tool.integer-base.badDigit', { c: body.charAt(k), b: base }), 'err'); return; }
          v = v * BigInt(base) + BigInt(d);
        }
        if (neg) v = -v;
        const bases = [2, 8, 10, 16];
        if (bases.indexOf(dst) < 0) bases.push(dst);
        const rows = bases.map(b => [label(b), v.toString(b).toUpperCase()]);
        if (o) o.value = rows.map(r => r[0] + ' : ' + r[1]).join('\n');
        if (tbl && hasDOM()) {
          try {
            tbl.textContent = '';
            tbl.appendChild(U.table([L('进制', 'tool.integer-base.colBase'), L('值', 'tool.integer-base.colValue')],
              rows.map(r => [r[0], r[1]])));
          } catch (e) { /* 桩环境无完整 DOM 时跳过表格 */ }
        }
        setStat(st, F('转换完成 · 源进制 {f} → 目标 {t}', 'tool.integer-base.done', { f: base, t: dst }), 'ok');
      };
      const bind = el => { if (el) { el.addEventListener('input', run); el.addEventListener('change', run); } };
      [i, from, to, fc, tc].forEach(bind);
      const btn = a => q(root, '[data-a="' + a + '"]');
      if (btn('run')) btn('run').onclick = run;
      if (btn('swap')) btn('swap').onclick = () => {
        const sb = baseOf(from, fc, 16) || 10, db = baseOf(to, tc, 10);
        const setSel = (sel, custom, val) => {
          if (!sel) return;
          if (['2', '8', '10', '16', '36'].indexOf(String(val)) >= 0) sel.value = String(val);
          else { sel.value = 'custom'; if (custom) custom.value = String(val); }
        };
        setSel(from, fc, db); setSel(to, tc, sb);
        run();
      };
      if (btn('copy')) btn('copy').onclick = () => U.copy(o ? o.value : '');
      if (btn('clear')) btn('clear').onclick = () => { if (i) i.value = ''; if (o) o.value = ''; setStat(st, L('已清空', 'tool.convert.cleared')); };
      run();
    }
  });

  /* ================= 2. list-converter ================= */
  T.register({
    id: 'list-converter', name: L('列表转换', 'tool.list-converter.name'), desc: L('分隔符、去重、排序、JSON、SQL IN', 'tool.list-converter.desc'),
    icon: '⋯', tags: ['列表', 'list', '去重', '排序', 'dedupe', 'sort'], category: 'format',
    html: U.work({
      title: L('列表转换', 'tool.list-converter.title'), desc: L('自动识别分隔方式，实时预览并复制结果。', 'tool.list-converter.workDesc'),
      badge: L('本地运行', 'tool.convert.badge'),
      bar: '<button class="btn" data-a="copy">' + L('复制结果', 'tool.convert.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.convert.clear') + '</button>',
      html: '<div class="row">' +
        '<div class="field" style="flex:1"><label>' + L('分隔方式', 'tool.list-converter.split') + '</label><select class="inp" id="split">' +
        '<option value="auto">' + L('自动识别', 'tool.list-converter.auto') + '</option><option value="line">' + L('每行', 'tool.list-converter.newline') + '</option>' +
        '<option value="comma">' + L('逗号', 'tool.list-converter.comma') + '</option><option value="semi">' + L('分号', 'tool.list-converter.semicolon') + '</option>' +
        '<option value="space">' + L('空格', 'tool.list-converter.space') + '</option><option value="tab">' + L('制表符', 'tool.list-converter.tab') + '</option></select></div>' +
        '<div class="field" style="flex:1"><label>' + L('输出格式', 'tool.list-converter.mode') + '</label><select class="inp" id="mode">' +
        '<option value="plain">' + L('自定义分隔', 'tool.list-converter.plain') + '</option><option value="json">' + L('JSON 数组', 'tool.list-converter.jsonArray') + '</option>' +
        '<option value="quoted">' + L('带引号逗号串', 'tool.list-converter.quoted') + '</option><option value="sql">' + L('SQL IN 子句', 'tool.list-converter.sqlIn') + '</option></select></div></div>' +
        '<div class="row">' +
        '<div class="field" style="flex:1"><label>' + L('分隔符', 'tool.list-converter.sep') + '</label><select class="inp" id="sep">' +
        '<option value="comma">' + L('逗号', 'tool.list-converter.comma') + '</option><option value="line" selected>' + L('每行', 'tool.list-converter.newline') + '</option>' +
        '<option value="semi">' + L('分号', 'tool.list-converter.semicolon') + '</option><option value="space">' + L('空格', 'tool.list-converter.space') + '</option>' +
        '<option value="custom">' + L('自定义', 'tool.integer-base.custom') + '</option></select></div>' +
        '<div class="field" style="flex:1"><label>' + L('前缀', 'tool.list-converter.prefix') + '</label><input class="inp" id="prefix" placeholder="' + L('前缀', 'tool.list-converter.prefix') + '"></div>' +
        '<div class="field" style="flex:1"><label>' + L('后缀', 'tool.list-converter.suffix') + '</label><input class="inp" id="suffix" placeholder="' + L('后缀', 'tool.list-converter.suffix') + '"></div></div>' +
        '<div class="row" style="gap:16px;flex-wrap:wrap">' +
        '<label class="chk"><input type="checkbox" id="dedupe" checked>' + L('去重', 'tool.list-converter.dedupe') + '</label>' +
        '<label class="chk"><input type="checkbox" id="dropEmpty" checked>' + L('去空行', 'tool.list-converter.dropEmpty') + '</label>' +
        '<label class="chk"><input type="checkbox" id="asc">' + L('升序', 'tool.list-converter.sortAsc') + '</label>' +
        '<label class="chk"><input type="checkbox" id="desc">' + L('降序', 'tool.list-converter.sortDesc') + '</label></div>' +
        panes(L('apple, banana, apple, cherry', 'tool.list-converter.ph')) +
        '<div class="stat" id="st">' + L('就绪', 'tool.convert.ready') + '</div>'
    }),
    init(root) {
      const ids = ['in', 'out', 'st', 'split', 'mode', 'sep', 'prefix', 'suffix', 'dedupe', 'dropEmpty', 'asc', 'desc'];
      const el = {}; ids.forEach(k => { el[k] = q(root, '#' + k); });
      if (el.in && !el.in.value) el.in.value = 'apple, banana, apple, cherry';
      const run = () => {
        const raw = el.in && el.in.value || '';
        if (!raw.trim()) { setStat(el.st, L('请输入列表内容', 'tool.list-converter.empty'), 'warn'); if (el.out) el.out.value = ''; return; }
        let how = el.split && el.split.value || 'auto';
        if (how === 'auto') how = /\r?\n/.test(raw) ? 'line' : /;/.test(raw) ? 'semi' : /\t/.test(raw) ? 'tab' : /,/.test(raw) ? 'comma' : 'space';
        const re = how === 'line' ? /\r?\n/ : how === 'comma' ? /,/ : how === 'semi' ? /;/ : how === 'tab' ? /\t/ : /\s+/;
        let items = raw.split(re).map(x => String(x).trim());
        if (el.dropEmpty && el.dropEmpty.checked) items = items.filter(Boolean);
        if (el.dedupe && el.dedupe.checked) items = Array.from(new Set(items));
        if (el.asc && el.asc.checked) items.sort((a, b) => a.localeCompare(b));
        if (el.desc && el.desc.checked) items.sort((a, b) => b.localeCompare(a));
        if (items.length > 10000) { setStat(el.st, F('列表超过 10000 项上限（当前 {n} 项）', 'tool.list-converter.limit', { n: items.length }), 'err'); return; }
        const pre = el.prefix && el.prefix.value || '', suf = el.suffix && el.suffix.value || '';
        if (pre || suf) items = items.map(x => pre + x + suf);
        const mode = el.mode && el.mode.value || 'plain';
        const sepSel = el.sep && el.sep.value || 'line';
        const joiner = sepSel === 'comma' ? ', ' : sepSel === 'line' ? '\n' : sepSel === 'semi' ? '; ' : sepSel === 'space' ? ' ' : '\t';
        let out;
        if (mode === 'json') out = JSON.stringify(items, null, 2);
        else if (mode === 'quoted') out = items.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(',');
        else if (mode === 'sql') out = '(' + items.map(x => "'" + String(x).replace(/'/g, "''") + "'").join(', ') + ')';
        else out = items.join(joiner);
        if (el.out) el.out.value = out;
        setStat(el.st, F('完成 · {n} 项', 'tool.list-converter.done', { n: items.length }), 'ok');
      };
      ids.forEach(k => { const node = el[k]; if (node) { node.addEventListener('input', run); node.addEventListener('change', run); } });
      const btn = a => q(root, '[data-a="' + a + '"]');
      if (btn('copy')) btn('copy').onclick = () => U.copy(el.out ? el.out.value : '');
      if (btn('clear')) btn('clear').onclick = () => { if (el.in) el.in.value = ''; if (el.out) el.out.value = ''; setStat(el.st, L('已清空', 'tool.convert.cleared')); };
      run();
    }
  });

  /* ================= 3. json-csv ================= */
  function flattenJSON(obj, prefix, out) {
    if (Array.isArray(obj)) {
      if (!obj.length) out[prefix] = '';
      else obj.forEach((v, k) => flattenJSON(v, prefix ? prefix + '.' + k : String(k), out));
    } else if (obj && typeof obj === 'object') {
      Object.keys(obj).forEach(k => flattenJSON(obj[k], prefix ? prefix + '.' + k : k, out));
    } else out[prefix] = obj == null ? '' : String(obj);
  }
  function csvCell(v) { const s = String(v == null ? '' : v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  function parseCSV(text) {
    const rows = []; let row = [], field = '', quoted = false;
    for (let k = 0; k < text.length; k++) {
      const c = text.charAt(k);
      if (quoted) {
        if (c === '"') { if (text.charAt(k + 1) === '"') { field += '"'; k++; } else quoted = false; }
        else field += c;
      } else if (c === '"' && field === '') quoted = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text.charAt(k + 1) === '\n') k++; row.push(field); field = ''; rows.push(row); row = []; }
      else field += c;
    }
    if (quoted) throw { code: 'unclosed' };
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return rows.filter(r => r.some(x => String(x).trim() !== ''));
  }
  function jsonErrorLine(src, e) {
    const m = /position\s+(\d+)/i.exec(String(e && e.message || ''));
    let p = m ? Number(m[1]) : 0;
    p = Math.max(0, Math.min(p, src.length));
    const before = src.slice(0, p);
    const line = before.split('\n').length;
    const col = p - before.lastIndexOf('\n');
    return F('JSON 无效：第 {l} 行第 {c} 列 · {m}', 'tool.json-csv.invalidJson', { l: line, c: col, m: String(e && e.message || e) });
  }

  T.register({
    id: 'json-csv', name: L('JSON 与 CSV 互转', 'tool.json-csv.name'), desc: L('对象数组互转，嵌套字段扁平化', 'tool.json-csv.desc'),
    icon: '{,}', tags: ['csv', 'json', '表格', 'excel', '转换'], category: 'format',
    html: U.work({
      title: L('JSON 与 CSV 互转', 'tool.json-csv.title'), desc: L('JSON 对象数组与 CSV 互转，自动提取表头并处理引号转义。', 'tool.json-csv.workDesc'),
      badge: L('本地运行', 'tool.convert.badge'),
      bar: '<button class="btn pri" data-a="j2c">' + L('JSON → CSV', 'tool.json-csv.toCsv') + '</button>' +
        '<button class="btn" data-a="c2j">' + L('CSV → JSON', 'tool.json-csv.toJson') + '</button>' +
        '<button class="btn" data-a="sample">' + L('示例', 'tool.convert.sample') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.convert.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.convert.clear') + '</button>',
      html: panes(L('在此粘贴 JSON 或 CSV', 'tool.json-csv.ph')) +
        '<div class="stat" id="st">' + L('就绪', 'tool.convert.ready') + '</div>'
    }),
    init(root) {
      const i = q(root, '#in'), o = q(root, '#out'), st = q(root, '#st');
      let dir = 'j2c';
      const sample = () => JSON.stringify([{ name: 'tyw', info: { age: 30 }, tags: ['a', 'b'], note: 'hello, "world"' }], null, 2);
      if (i && !i.value) i.value = sample();
      const run = () => {
        const src = i && i.value || '';
        if (!src.trim()) { setStat(st, L('请先输入内容', 'tool.convert.empty'), 'warn'); return; }
        if (src.length > 500 * 1024) { setStat(st, F('内容过大，上限 {max}', 'tool.convert.tooLarge', { max: '500 KB' }), 'err'); return; }
        try {
          if (dir === 'j2c') {
            let data;
            try { data = JSON.parse(src); } catch (e) { setStat(st, jsonErrorLine(src, e), 'err'); return; }
            const rows = Array.isArray(data) ? data : (data && typeof data === 'object' ? [data] : null);
            if (!rows) { setStat(st, L('JSON 顶层必须是对象或数组', 'tool.json-csv.notObject'), 'err'); return; }
            const flat = rows.map(r => { const m = {}; flattenJSON(r && typeof r === 'object' ? r : {}, '', m); return m; });
            const heads = []; flat.forEach(m => Object.keys(m).forEach(k => { if (heads.indexOf(k) < 0) heads.push(k); }));
            const lines = [heads.map(csvCell).join(',')];
            flat.forEach(m => lines.push(heads.map(h => csvCell(m[h])).join(',')));
            if (o) o.value = lines.join('\n');
            setStat(st, F('CSV 已生成 · {n} 行', 'tool.json-csv.doneCsv', { n: Math.max(0, lines.length - 1) }), 'ok');
          } else {
            const table = parseCSV(src);
            if (!table.length) { setStat(st, L('请先输入内容', 'tool.convert.empty'), 'warn'); return; }
            const heads = table[0];
            const data = table.slice(1).map(r => {
              const obj = {};
              heads.forEach((h, k) => { obj[h] = r[k] == null ? '' : r[k]; });
              return obj;
            });
            if (o) o.value = JSON.stringify(data, null, 2);
            setStat(st, F('JSON 已生成 · {n} 条记录', 'tool.json-csv.doneJson', { n: data.length }), 'ok');
          }
        } catch (e) {
          setStat(st, e && e.code === 'unclosed' ? L('CSV 引号未闭合', 'tool.json-csv.unclosed') : String(e && e.message || e), 'err');
        }
      };
      if (i) i.addEventListener('input', run);
      const btn = a => q(root, '[data-a="' + a + '"]');
      if (btn('j2c')) btn('j2c').onclick = () => { dir = 'j2c'; run(); };
      if (btn('c2j')) btn('c2j').onclick = () => { dir = 'c2j'; run(); };
      if (btn('sample')) btn('sample').onclick = () => { if (i) i.value = sample(); dir = 'j2c'; run(); };
      if (btn('copy')) btn('copy').onclick = () => U.copy(o ? o.value : '');
      if (btn('clear')) btn('clear').onclick = () => { if (i) i.value = ''; if (o) o.value = ''; setStat(st, L('已清空', 'tool.convert.cleared')); };
      run();
    }
  });

  /* ================= 4. xml-formatter ================= */
  function xmlTokens(src) {
    const toks = []; let i = 0, line = 1;
    while (i < src.length) {
      if (src.charAt(i) === '\n') { line++; i++; continue; }
      if (src.charAt(i) !== '<') {
        let j = src.indexOf('<', i); if (j < 0) j = src.length;
        const text = src.slice(i, j);
        toks.push({ type: 'text', text: text, line: line });
        line += (text.match(/\n/g) || []).length; i = j; continue;
      }
      const ln = line, rest = src.slice(i);
      let m, j;
      if (rest.indexOf('<!--') === 0) {
        j = src.indexOf('-->', i + 4); if (j < 0) throw { code: 'parseFail', line: ln, msg: 'comment' };
        toks.push({ type: 'comment', text: src.slice(i, j + 3), line: ln }); i = j + 3;
      } else if (rest.indexOf('<![CDATA[') === 0) {
        j = src.indexOf(']]>', i + 9); if (j < 0) throw { code: 'parseFail', line: ln, msg: 'CDATA' };
        toks.push({ type: 'cdata', text: src.slice(i, j + 3), line: ln }); i = j + 3;
      } else if (rest.indexOf('<?') === 0) {
        j = src.indexOf('?>', i + 2); if (j < 0) throw { code: 'parseFail', line: ln, msg: 'PI' };
        toks.push({ type: 'pi', text: src.slice(i, j + 2), line: ln }); i = j + 2;
      } else if (rest.indexOf('<!') === 0) {
        j = src.indexOf('>', i + 2); if (j < 0) throw { code: 'parseFail', line: ln, msg: 'DOCTYPE' };
        toks.push({ type: 'pi', text: src.slice(i, j + 1), line: ln }); i = j + 1;
      } else if ((m = /^<\/([^\s>]+)\s*>/.exec(rest))) {
        toks.push({ type: 'close', name: m[1], text: m[0], line: ln }); i += m[0].length;
      } else if ((m = /^<([A-Za-z_][^\s/>]*)/.exec(rest))) {
        let k = i + 1 + m[1].length, quote = '';
        while (k < src.length) {
          const c = src.charAt(k);
          if (quote) { if (c === quote) quote = ''; }
          else if (c === '"' || c === "'") quote = c;
          else if (c === '>') break;
          k++;
        }
        if (k >= src.length) throw { code: 'parseFail', line: ln, msg: 'tag' };
        const text = src.slice(i, k + 1);
        toks.push({ type: 'open', name: m[1], text: text, self: /\/>$/.test(text), line: ln });
        i = k + 1;
      } else throw { code: 'parseFail', line: ln, msg: 'markup' };
      const last = toks[toks.length - 1];
      if (last) line += (last.text.match(/\n/g) || []).length;
    }
    return toks;
  }
  function xmlValidate(src) {
    if (typeof DOMParser !== 'undefined') {
      try {
        const doc = new DOMParser().parseFromString(src, 'application/xml');
        const pe = doc && doc.getElementsByTagName && doc.getElementsByTagName('parsererror')[0];
        if (pe) {
          const txt = pe.textContent || '';
          const m = /line\s+(\d+)/i.exec(txt);
          throw { code: 'parseFail', line: m ? Number(m[1]) : 1, msg: txt.slice(0, 120) };
        }
      } catch (e) { if (e && e.code) throw e; }
    }
    const toks = xmlTokens(src);
    const stack = []; let roots = 0, count = 0;
    for (let k = 0; k < src.length; k++) {
      const c = src.charCodeAt(k);
      if (c < 32 && c !== 9 && c !== 10 && c !== 13) {
        const line = src.slice(0, k).split('\n').length;
        throw { code: 'badChar', line: line };
      }
    }
    toks.forEach(t => {
      if (t.type === 'open') {
        count++;
        if (!stack.length) { roots++; if (roots > 1) throw { code: 'multiRoot', line: t.line }; }
        if (!t.self) stack.push(t);
      } else if (t.type === 'close') {
        const top = stack[stack.length - 1];
        if (!top || top.name !== t.name) throw { code: 'mismatch', line: t.line, name: t.name };
        stack.pop();
      }
    });
    if (stack.length) { const last = stack[stack.length - 1]; throw { code: 'unclosed', line: last.line, name: last.name }; }
    return { tokens: toks, count: count };
  }
  function xmlTree(toks) {
    const root = { type: 'elem', children: [] }, stack = [root];
    toks.forEach(t => {
      if (t.type === 'open') {
        const node = { type: 'elem', name: t.name, raw: t.text, self: t.self, children: [] };
        stack[stack.length - 1].children.push(node);
        if (!t.self) stack.push(node);
      } else if (t.type === 'close') { if (stack.length > 1) stack.pop(); }
      else stack[stack.length - 1].children.push({ type: t.type, text: t.text });
    });
    return root.children;
  }
  function xmlPretty(nodes, size, pad) {
    const out = [];
    nodes.forEach(n => {
      if (n.type === 'elem') {
        const kids = n.children.filter(c => !(c.type === 'text' && !c.text.trim()));
        if (n.self || !kids.length) out.push(pad + n.raw);
        else if (kids.length === 1 && kids[0].type === 'text') out.push(pad + n.raw + kids[0].text + '</' + n.name + '>');
        else {
          out.push(pad + n.raw);
          xmlPretty(kids, size, pad + ' '.repeat(size)).forEach(x => out.push(x));
          out.push(pad + '</' + n.name + '>');
        }
      } else { const t = String(n.text).trim(); if (t) out.push(pad + t); }
    });
    return out;
  }

  T.register({
    id: 'xml-formatter', name: L('XML 格式化', 'tool.xml-formatter.name'), desc: L('美化 / 压缩 / 校验，保留注释与 CDATA', 'tool.xml-formatter.desc'),
    icon: '<>', tags: ['xml', '格式化', 'format', '压缩', '校验'], category: 'format',
    html: U.work({
      title: L('XML 格式化', 'tool.xml-formatter.title'), desc: L('本地解析 XML，支持 2/4 空格缩进、压缩与行号报错。', 'tool.xml-formatter.workDesc'),
      badge: L('本地运行', 'tool.convert.badge'),
      bar: '<button class="btn pri" data-a="p2">' + L('美化 · 2 空格', 'tool.xml-formatter.pretty2') + '</button>' +
        '<button class="btn" data-a="p4">' + L('美化 · 4 空格', 'tool.xml-formatter.pretty4') + '</button>' +
        '<button class="btn" data-a="min">' + L('压缩', 'tool.xml-formatter.minify') + '</button>' +
        '<button class="btn" data-a="val">' + L('校验', 'tool.xml-formatter.validate') + '</button>' +
        '<button class="btn" data-a="sample">' + L('示例', 'tool.convert.sample') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.convert.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.convert.clear') + '</button>',
      html: panes(L('在此粘贴 XML', 'tool.xml-formatter.ph')) +
        '<div class="stat" id="st">' + L('就绪', 'tool.convert.ready') + '</div>'
    }),
    init(root) {
      const i = q(root, '#in'), o = q(root, '#out'), st = q(root, '#st');
      let mode = 'p2';
      const sample = '<?xml version="1.0"?>\n<catalog><book id="1"><title>TywKit</title></book><!-- keep me --><note><![CDATA[a < b]]></note></catalog>';
      if (i && !i.value) i.value = sample;
      const errMsg = e => {
        const name = e && e.name || '';
        if (e && e.code === 'unclosed') return F('第 {l} 行：标签 <{t}> 未闭合', 'tool.xml-formatter.unclosed', { l: e.line, t: name });
        if (e && e.code === 'mismatch') return F('第 {l} 行：闭合标签 </{t}> 不匹配', 'tool.xml-formatter.mismatch', { l: e.line, t: name });
        if (e && e.code === 'multiRoot') return F('第 {l} 行：存在多个根节点', 'tool.xml-formatter.multiRoot', { l: e.line });
        if (e && e.code === 'badChar') return F('第 {l} 行：存在非法控制字符', 'tool.xml-formatter.badChar', { l: e.line });
        if (e && e.code === 'parseFail') return F('第 {l} 行：XML 解析失败 · {m}', 'tool.xml-formatter.parseFail', { l: e.line || 1, m: e.msg || '' });
        return String(e && e.message || e);
      };
      const run = () => {
        const src = i && i.value || '';
        if (!src.trim()) { setStat(st, L('请输入 XML', 'tool.xml-formatter.empty'), 'warn'); return; }
        if (src.length > 500 * 1024) { setStat(st, F('内容过大，上限 {max}', 'tool.convert.tooLarge', { max: '500 KB' }), 'err'); return; }
        let parsed;
        try { parsed = xmlValidate(src); } catch (e) { setStat(st, errMsg(e), 'err'); return; }
        if (mode === 'val') {
          if (o) o.value = 'XML OK · ' + parsed.count;
          setStat(st, F('XML 有效 · {n} 个元素', 'tool.xml-formatter.valid', { n: parsed.count }), 'ok');
          return;
        }
        if (mode === 'min') {
          if (o) o.value = parsed.tokens.filter(t => !(t.type === 'text' && !t.text.trim())).map(t => t.text).join('');
        } else {
          const size = mode === 'p4' ? 4 : 2;
          if (o) o.value = xmlPretty(xmlTree(parsed.tokens), size, '').join('\n');
        }
        setStat(st, F('XML 有效 · {n} 个元素', 'tool.xml-formatter.valid', { n: parsed.count }), 'ok');
      };
      if (i) i.addEventListener('input', run);
      const btn = a => q(root, '[data-a="' + a + '"]');
      [['p2', 'p2'], ['p4', 'p4'], ['min', 'min'], ['val', 'val']].forEach(p => {
        if (btn(p[0])) btn(p[0]).onclick = () => { mode = p[1]; run(); };
      });
      if (btn('sample')) btn('sample').onclick = () => { if (i) i.value = sample; mode = 'p2'; run(); };
      if (btn('copy')) btn('copy').onclick = () => U.copy(o ? o.value : '');
      if (btn('clear')) btn('clear').onclick = () => { if (i) i.value = ''; if (o) o.value = ''; setStat(st, L('已清空', 'tool.convert.cleared')); };
      run();
    }
  });

  /* ================= 5. yaml-formatter ================= */
  function yamlScalar(s, no) {
    let v = String(s == null ? '' : s).trim();
    const qm = /^(['"])([\s\S]*)\1$/.exec(v);
    if (qm) return qm[2];
    v = v.replace(/\s+#.*$/, '').trim();
    if (v === '' || v === '~' || /^null$/i.test(v)) return null;
    if (/^true$/i.test(v)) return true;
    if (/^false$/i.test(v)) return false;
    if (/^-?\d+$/.test(v)) return Number(v);
    if (/^-?\d+\.\d+$/.test(v)) return Number(v);
    if (/^\[[\s\S]*\]$/.test(v)) return v.slice(1, -1).split(',').map(x => yamlScalar(x, no));
    return v;
  }
  function yamlParse(src) {
    const lines = [];
    src.replace(/\r\n?/g, '\n').split('\n').forEach((ln, idx) => {
      if (!ln.trim() || /^\s*#/.test(ln)) return;
      const indent = ln.search(/\S/);
      if (indent % 2 !== 0) throw { code: 'badIndent', line: idx + 1 };
      lines.push({ indent: indent, text: ln.slice(indent), no: idx + 1 });
    });
    if (!lines.length) return null;
    let pos = 0;
    const block = indent => {
      if (pos >= lines.length || lines[pos].indent < indent) return null;
      const isList = /^-\s*/.test(lines[pos].text);
      const result = isList ? [] : {};
      while (pos < lines.length && lines[pos].indent === indent) {
        const cur = lines[pos], txt = cur.text;
        if (isList) {
          if (!/^-\s*/.test(txt)) break;
          const rest = txt.replace(/^-\s*/, '');
          pos++;
          if (!rest) { const child = block(indent + 2); result.push(child === null ? null : child); }
          else if (/^[^:#]+:/.test(rest)) {
            const m = /^([^:#]+?)\s*:\s*(.*)$/.exec(rest);
            const obj = {};
            const val = String(m[2]).trim();
            obj[m[1].trim()] = val ? yamlScalar(val, cur.no) : block(indent + 2);
            while (pos < lines.length && lines[pos].indent === indent + 2 && !/^-\s*/.test(lines[pos].text)) {
              const nx = lines[pos++], m2 = /^([^:#]+?)\s*:\s*(.*)$/.exec(nx.text);
              if (!m2) throw { code: 'noColon', line: nx.no };
              const v2 = String(m2[2]).trim();
              obj[m2[1].trim()] = v2 ? yamlScalar(v2, nx.no) : block(indent + 4);
            }
            result.push(obj);
          } else result.push(yamlScalar(rest, cur.no));
        } else {
          const m = /^([^:#]+?)\s*:\s*(.*)$/.exec(txt);
          if (!m) throw { code: 'noColon', line: cur.no };
          const key = m[1].trim().replace(/^['"]|['"]$/g, '');
          const val = String(m[2]).trim();
          pos++;
          if (val === '|' || val === '>') {
            const parts = [];
            while (pos < lines.length && lines[pos].indent > indent) { parts.push(lines[pos].text); pos++; }
            result[key] = val === '|' ? parts.join('\n') : parts.join(' ');
          } else if (!val) {
            const child = block(indent + 2);
            result[key] = child === null ? null : child;
          } else result[key] = yamlScalar(val, cur.no);
        }
        if (pos < lines.length && lines[pos].indent > indent) throw { code: 'badIndent', line: lines[pos].no };
      }
      return result;
    };
    return block(lines[0].indent);
  }
  const yScalar = v => v === null || v === undefined || typeof v !== 'object';
  function yamlStr(v) {
    if (v === null || v === undefined) return 'null';
    if (typeof v === 'boolean' || typeof v === 'number') return String(v);
    const s = String(v);
    if (s.indexOf('\n') >= 0) return '|';
    if (!s || /[:#]/.test(s) || /^\s|\s$/.test(s) || /^(true|false|null|~)$/i.test(s)) return '"' + s.replace(/"/g, '\\"') + '"';
    return s;
  }
  function yamlDump(v, indent) {
    const pad = ' '.repeat(indent);
    if (Array.isArray(v)) {
      if (!v.length) return pad + '[]';
      return v.map(x => {
        if (x && typeof x === 'object' && !Array.isArray(x)) {
          const keys = Object.keys(x);
          if (!keys.length) return pad + '- {}';
          const lines = [];
          keys.forEach((k, idx) => {
            const val = x[k], head = (idx === 0 ? pad + '- ' : ' '.repeat(indent + 2)) + yamlStr(k) + ': ';
            if (yScalar(val)) {
              lines.push(head + yamlStr(val));
              if (String(val).indexOf('\n') >= 0) String(val).split('\n').forEach(t => lines.push(' '.repeat(indent + 4) + t));
            } else lines.push(head.trimEnd() + '\n' + yamlDump(val, indent + 4));
          });
          return lines.join('\n');
        }
        return pad + '- ' + yamlStr(x);
      }).join('\n');
    }
    if (v && typeof v === 'object') {
      const keys = Object.keys(v);
      if (!keys.length) return pad + '{}';
      return keys.map(k => {
        const val = v[k];
        if (yScalar(val)) {
          const line = pad + yamlStr(k) + ': ' + yamlStr(val);
          if (String(val).indexOf('\n') >= 0) return line + '\n' + String(val).split('\n').map(t => ' '.repeat(indent + 2) + t).join('\n');
          return line;
        }
        return pad + yamlStr(k) + ':\n' + yamlDump(val, indent + 2);
      }).join('\n');
    }
    return pad + yamlStr(v);
  }

  T.register({
    id: 'yaml-formatter', name: L('YAML 格式化', 'tool.yaml-formatter.name'), desc: L('美化 / 压缩 / 校验，轻量实现', 'tool.yaml-formatter.desc'),
    icon: 'Y', tags: ['yaml', '格式化', 'format', '压缩', '配置'], category: 'format',
    html: U.work({
      title: L('YAML 格式化', 'tool.yaml-formatter.title'), desc: L('轻量实现，复杂 YAML 特性（锚点/多文档）不支持，上限 200 KB。', 'tool.yaml-formatter.workDesc'),
      badge: L('本地运行', 'tool.convert.badge'),
      bar: '<button class="btn pri" data-a="pretty">' + L('美化 · 2 空格', 'tool.yaml-formatter.pretty') + '</button>' +
        '<button class="btn" data-a="min">' + L('压缩', 'tool.yaml-formatter.minify') + '</button>' +
        '<button class="btn" data-a="val">' + L('校验', 'tool.yaml-formatter.validate') + '</button>' +
        '<button class="btn" data-a="sample">' + L('示例', 'tool.convert.sample') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.convert.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.convert.clear') + '</button>',
      html: panes(L('在此粘贴 YAML', 'tool.yaml-formatter.ph')) +
        '<div class="stat" id="st">' + L('轻量实现：不支持锚点与多文档', 'tool.yaml-formatter.note') + '</div>'
    }),
    init(root) {
      const i = q(root, '#in'), o = q(root, '#out'), st = q(root, '#st');
      const sample = 'name: TywKit\nversion: 1.0\nfeatures:\n  - offline\n  - local\nserver:\n  host: localhost\n  port: 8080\n# comment\ndescription: |\n  Line one\n  Line two';
      if (i && !i.value) i.value = sample;
      const errMsg = e => {
        if (e && e.code === 'noColon') return F('第 {l} 行：映射项缺少冒号', 'tool.yaml-formatter.noColon', { l: e.line });
        if (e && e.code === 'badIndent') return F('第 {l} 行：缩进不一致', 'tool.yaml-formatter.badIndent', { l: e.line });
        if (e && e.code === 'badValue') return F('第 {l} 行：无法解析值', 'tool.yaml-formatter.badValue', { l: e.line });
        return String(e && e.message || e);
      };
      const run = mode => {
        const src = i && i.value || '';
        if (!src.trim()) { setStat(st, L('请输入 YAML', 'tool.yaml-formatter.empty'), 'warn'); return; }
        if (src.length > 200 * 1024) { setStat(st, F('内容过大，上限 {max}', 'tool.convert.tooLarge', { max: '200 KB' }), 'err'); return; }
        let data;
        try { data = yamlParse(src); } catch (e) { setStat(st, errMsg(e), 'err'); return; }
        if (mode === 'min') {
          if (o) o.value = src.replace(/\r\n?/g, '\n').split('\n').filter(l => l.trim() && !/^\s*#/.test(l)).map(l => l.replace(/\s+$/, '')).join('\n');
          setStat(st, L('压缩完成', 'tool.yaml-formatter.minify'), 'ok');
          return;
        }
        const text = yamlDump(data === null ? {} : data, 0);
        if (o) o.value = text;
        setStat(st, F('YAML 有效 · {n} 行', 'tool.yaml-formatter.valid', { n: text.split('\n').length }), 'ok');
      };
      if (i) i.addEventListener('input', () => run('pretty'));
      const btn = a => q(root, '[data-a="' + a + '"]');
      if (btn('pretty')) btn('pretty').onclick = () => run('pretty');
      if (btn('min')) btn('min').onclick = () => run('min');
      if (btn('val')) btn('val').onclick = () => run('val');
      if (btn('sample')) btn('sample').onclick = () => { if (i) i.value = sample; run('pretty'); };
      if (btn('copy')) btn('copy').onclick = () => U.copy(o ? o.value : '');
      if (btn('clear')) btn('clear').onclick = () => { if (i) i.value = ''; if (o) o.value = ''; setStat(st, L('已清空', 'tool.convert.cleared')); };
      run('pretty');
    }
  });

  /* ================= 6. toml-convert ================= */
  function tomlStripComment(line) {
    let quote = '';
    for (let k = 0; k < line.length; k++) {
      const c = line.charAt(k);
      if (quote) { if (c === quote) quote = ''; }
      else if (c === '"' || c === "'") quote = c;
      else if (c === '#') return line.slice(0, k);
    }
    return line;
  }
  function tomlUnquote(k) { const s = String(k).trim(); return /^(['"]).*\1$/.test(s) ? s.slice(1, -1) : s; }
  function tomlSplit(s) {
    const parts = []; let depth = 0, quote = '', cur = '';
    for (let k = 0; k < s.length; k++) {
      const c = s.charAt(k);
      if (quote) { cur += c; if (c === quote) quote = ''; continue; }
      if (c === '"' || c === "'") { quote = c; cur += c; }
      else if (c === '[' || c === '{') { depth++; cur += c; }
      else if (c === ']' || c === '}') { depth--; cur += c; }
      else if (c === ',' && depth === 0) { parts.push(cur.trim()); cur = ''; }
      else cur += c;
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }
  function tomlValue(v, no) {
    const s = String(v).trim();
    if (!s) throw { code: 'badValue', line: no };
    if (s.charAt(0) === '"') { try { return JSON.parse(s); } catch (e) { throw { code: 'badValue', line: no }; } }
    if (s.charAt(0) === "'" && s.charAt(s.length - 1) === "'") return s.slice(1, -1);
    if (s === 'true') return true;
    if (s === 'false') return false;
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s;
    if (s.charAt(0) === '[' && s.charAt(s.length - 1) === ']') return tomlSplit(s.slice(1, -1)).map(x => tomlValue(x, no));
    if (s.charAt(0) === '{' && s.charAt(s.length - 1) === '}') {
      const obj = {};
      tomlSplit(s.slice(1, -1)).forEach(pair => {
        const eq = pair.indexOf('=');
        if (eq < 0) throw { code: 'badValue', line: no };
        obj[tomlUnquote(pair.slice(0, eq))] = tomlValue(pair.slice(eq + 1), no);
      });
      return obj;
    }
    const n = s.replace(/_/g, '');
    if (/^0x[0-9a-f]+$/i.test(n)) return Number.parseInt(n.slice(2), 16);
    if (/^0o[0-7]+$/i.test(n)) return Number.parseInt(n.slice(2), 8);
    if (/^0b[01]+$/i.test(n)) return Number.parseInt(n.slice(2), 2);
    if (/^[+-]?\d+$/.test(n)) return Number(n);
    if (/^[+-]?(\d+\.\d*|\.\d+|\d+)([eE][+-]?\d+)?$/.test(n)) return Number(n);
    if (/^[+-]?inf$/i.test(n)) return n.charAt(0) === '-' ? -Infinity : Infinity;
    if (/^[+-]?nan$/i.test(n)) return NaN;
    throw { code: 'badValue', line: no };
  }
  function tomlParse(src) {
    const root = {}; let cur = root;
    src.replace(/\r\n?/g, '\n').split('\n').forEach((line, idx) => {
      const no = idx + 1, s = tomlStripComment(line).trim();
      if (!s) return;
      if (/^\[\[[\s\S]+\]\]$/.test(s)) {
        const path = s.slice(2, -2).trim().split('.').map(tomlUnquote);
        let obj = root;
        path.slice(0, -1).forEach(k => { obj = obj[k] || (obj[k] = {}); });
        const key = path[path.length - 1];
        if (!Array.isArray(obj[key])) obj[key] = [];
        const item = {};
        obj[key].push(item); cur = item; return;
      }
      if (/^\[[^\]]+\]$/.test(s)) {
        const path = s.slice(1, -1).trim().split('.').map(tomlUnquote);
        cur = root;
        path.forEach(k => { cur = cur[k] || (cur[k] = {}); });
        return;
      }
      const eq = s.indexOf('=');
      if (eq < 0) throw { code: 'badLine', line: no };
      const keys = s.slice(0, eq).trim().split('.').map(tomlUnquote);
      if (!keys.length || !keys[0]) throw { code: 'badLine', line: no };
      let obj = cur;
      for (let k = 0; k < keys.length - 1; k++) obj = obj[keys[k]] || (obj[keys[k]] = {});
      obj[keys[keys.length - 1]] = tomlValue(s.slice(eq + 1), no);
    });
    return root;
  }
  function tomlVal(v) {
    if (v === null || v === undefined) return '""';
    if (typeof v === 'string') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(tomlVal).join(', ') + ']';
    if (typeof v === 'number' && !Number.isFinite(v)) return String(v);
    return String(v);
  }
  function tomlDump(obj) {
    const lines = [];
    const emit = (o, path) => {
      const scalars = [], tables = [], arrays = [];
      Object.keys(o).forEach(k => {
        const v = o[k];
        if (isScalar(v)) scalars.push([k, v]);
        else if (Array.isArray(v)) arrays.push([k, v]);
        else tables.push([k, v]);
      });
      scalars.forEach(p => lines.push(tomlUnquote(p[0]) + ' = ' + tomlVal(p[1])));
      tables.forEach(p => {
        const next = path.concat([tomlUnquote(p[0])]);
        lines.push('', '[' + next.join('.') + ']');
        emit(p[1], next);
      });
      arrays.forEach(p => {
        const next = path.concat([tomlUnquote(p[0])]);
        p[1].forEach(item => {
          lines.push('', '[[' + next.join('.') + ']]');
          if (item && typeof item === 'object') emit(item, next);
          else lines.push('value = ' + tomlVal(item));
        });
      });
    };
    emit(obj && typeof obj === 'object' ? obj : {}, []);
    return lines.join('\n').trim();
  }

  T.register({
    id: 'toml-convert', name: L('TOML 与 JSON 互转', 'tool.toml-convert.name'), desc: L('配置文件互转，支持常用子集', 'tool.toml-convert.desc'),
    icon: 'T', tags: ['toml', '配置', '转换', 'config', 'json'], category: 'format',
    html: U.work({
      title: L('TOML 与 JSON 互转', 'tool.toml-convert.title'), desc: L('支持 TOML 1.0 常用子集：表、数组、日期与行内注释。', 'tool.toml-convert.workDesc'),
      badge: L('本地运行', 'tool.convert.badge'),
      bar: '<button class="btn pri" data-a="t2j">' + L('TOML → JSON', 'tool.toml-convert.toJson') + '</button>' +
        '<button class="btn" data-a="j2t">' + L('JSON → TOML', 'tool.toml-convert.toToml') + '</button>' +
        '<button class="btn" data-a="sample">' + L('示例', 'tool.convert.sample') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.convert.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.convert.clear') + '</button>',
      html: panes(L('在此粘贴 TOML 或 JSON', 'tool.toml-convert.ph')) +
        '<div class="stat" id="st">' + L('支持 TOML 1.0 常用子集', 'tool.toml-convert.note') + '</div>'
    }),
    init(root) {
      const i = q(root, '#in'), o = q(root, '#out'), st = q(root, '#st');
      let dir = 't2j';
      const sample = 'title = "TywKit"\nport = 8080\ndebug = true\n# inline comment follows\n[server]\nhost = "localhost"\ntags = ["local", "offline"]\n[[users]]\nname = "tyw"\n[[users]]\nname = "ai"';
      if (i && !i.value) i.value = sample;
      const errMsg = e => {
        if (e && e.code === 'badLine') return F('第 {l} 行：TOML 语法错误', 'tool.toml-convert.badLine', { l: e.line });
        if (e && e.code === 'badValue') return F('第 {l} 行：无法解析值', 'tool.toml-convert.badValue', { l: e.line });
        return String(e && e.message || e);
      };
      const run = () => {
        const src = i && i.value || '';
        if (!src.trim()) { setStat(st, L('请输入 TOML 或 JSON', 'tool.toml-convert.empty'), 'warn'); return; }
        if (src.length > 200 * 1024) { setStat(st, F('内容过大，上限 {max}', 'tool.convert.tooLarge', { max: '200 KB' }), 'err'); return; }
        try {
          if (dir === 't2j') {
            let data;
            try { data = tomlParse(src); } catch (e) { setStat(st, errMsg(e), 'err'); return; }
            if (o) o.value = JSON.stringify(data, null, 2);
            setStat(st, L('JSON 已生成', 'tool.toml-convert.doneJson'), 'ok');
          } else {
            let data;
            try { data = JSON.parse(src); } catch (e) { setStat(st, String(e && e.message || e), 'err'); return; }
            if (o) o.value = tomlDump(data);
            setStat(st, L('TOML 已生成', 'tool.toml-convert.doneToml'), 'ok');
          }
        } catch (e) { setStat(st, errMsg(e), 'err'); }
      };
      if (i) i.addEventListener('input', run);
      const btn = a => q(root, '[data-a="' + a + '"]');
      if (btn('t2j')) btn('t2j').onclick = () => { dir = 't2j'; run(); };
      if (btn('j2t')) btn('j2t').onclick = () => { dir = 'j2t'; run(); };
      if (btn('sample')) btn('sample').onclick = () => { if (i) i.value = sample; dir = 't2j'; run(); };
      if (btn('copy')) btn('copy').onclick = () => U.copy(o ? o.value : '');
      if (btn('clear')) btn('clear').onclick = () => { if (i) i.value = ''; if (o) o.value = ''; setStat(st, L('已清空', 'tool.convert.cleared')); };
      run();
    }
  });

  /* ================= 7. base64-file ================= */
  T.register({
    id: 'base64-file', name: L('文件与 Base64 互转', 'tool.base64-file.name'), desc: L('本地读写文件、图片预览与下载', 'tool.base64-file.desc'),
    icon: '64', tags: ['base64', '文件', 'file', '图片', 'image'], category: 'format',
    html: U.work({
      title: L('文件与 Base64 互转', 'tool.base64-file.title'), desc: L('文件不超过 5 MB；全部在浏览器本地完成，不上传。', 'tool.base64-file.workDesc'),
      badge: L('本地运行', 'tool.convert.badge'),
      bar: '<label class="btn" for="file">' + L('选择文件', 'tool.base64-file.pick') + '</label>' +
        '<button class="btn pri" data-a="dl">' + L('下载文件', 'tool.base64-file.download') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.convert.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.convert.clear') + '</button>',
      html: '<input type="file" id="file" style="display:none">' +
        '<div class="row" style="gap:16px;flex-wrap:wrap">' +
        '<div class="field" style="flex:1"><label>' + L('MIME 类型', 'tool.base64-file.mime') + '</label><input class="inp" id="mime" placeholder="' + L('text/plain', 'tool.base64-file.mimePh') + '"></div>' +
        '<div class="field" style="flex:1"><label>' + L('保存文件名', 'tool.base64-file.fileName') + '</label><input class="inp" id="fname" placeholder="' + L('output.txt', 'tool.base64-file.namePh') + '"></div></div>' +
        U.panes({ label: L('输入', 'tool.convert.in'), body: U.area('in', L('粘贴 Base64 或 data URL', 'tool.base64-file.ph')) }, {
          label: L('输出', 'tool.convert.out'), body:
            '<div class="field"><label>' + L('纯 Base64', 'tool.base64-file.b64') + '</label>' + U.area('b64', L('结果…', 'tool.convert.result')) + '</div>' +
            '<div class="field"><label>' + L('Data URL', 'tool.base64-file.url') + '</label>' + U.area('url', L('结果…', 'tool.convert.result')) + '</div>' +
            '<div class="field"><label>' + L('图片预览', 'tool.base64-file.preview') + '</label><div id="imgbox"><img id="prev" alt="" style="display:none;max-width:100%;max-height:240px;border-radius:8px"></div></div>' +
            U.area('out', L('结果…', 'tool.convert.result'))
        }) +
        '<div class="stat" id="st">' + L('本地文件处理就绪', 'tool.base64-file.ready') + '</div>'
    }),
    init(root) {
      const ids = ['in', 'out', 'st', 'b64', 'url', 'mime', 'fname', 'file', 'prev'];
      const el = {}; ids.forEach(k => { el[k] = q(root, '#' + k); });
      if (el.in && !el.in.value) el.in.value = 'SGVsbG8sIFR5d0tpdCE=';
      if (el.mime && !el.mime.value) el.mime.value = 'text/plain';
      const decodeInput = () => {
        const raw = (el.in && el.in.value || '').trim();
        if (!raw) { setStat(el.st, L('请输入 Base64 或 data URL', 'tool.base64-file.empty'), 'warn'); return null; }
        let b64 = raw, mime = (el.mime && el.mime.value || 'application/octet-stream').trim();
        const dm = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(raw);
        if (dm) { mime = dm[1] || mime; b64 = dm[3]; }
        const clean = b64.replace(/\s/g, '');
        if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean) || clean.length % 4 !== 0 || typeof atob !== 'function') {
          setStat(el.st, L('Base64 内容非法', 'tool.base64-file.bad'), 'err'); return null;
        }
        try {
          const bin = atob(clean), bytes = new Uint8Array(bin.length);
          for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
          return { bytes: bytes, mime: mime };
        } catch (e) { setStat(el.st, L('Base64 内容非法', 'tool.base64-file.bad'), 'err'); return null; }
      };
      const run = () => {
        const d = decodeInput();
        if (!d) return;
        if (el.out) el.out.value = F('已解码 · {n} 字节 · MIME {m}', 'tool.base64-file.decoded', { n: d.bytes.length, m: d.mime });
        setStat(el.st, F('已解码 · {n} 字节 · MIME {m}', 'tool.base64-file.decoded', { n: d.bytes.length, m: d.mime }), 'ok');
      };
      if (el.file) el.file.onchange = () => {
        const f = el.file.files && el.file.files[0];
        if (!f) return;
        if (f.size > 5 * 1024 * 1024) { setStat(el.st, L('文件过大，上限 5 MB', 'tool.base64-file.large'), 'err'); return; }
        if (typeof FileReader === 'undefined') { setStat(el.st, L('当前环境不支持 FileReader', 'tool.base64-file.noReader'), 'err'); return; }
        const reader = new FileReader();
        reader.onload = () => {
          const dataURL = String(reader.result || '');
          const b64 = dataURL.indexOf(',') >= 0 ? dataURL.slice(dataURL.indexOf(',') + 1) : '';
          if (el.b64) el.b64.value = b64;
          if (el.url) el.url.value = dataURL;
          if (el.mime) el.mime.value = f.type || 'application/octet-stream';
          if (el.fname && !el.fname.value) el.fname.value = f.name;
          if (el.in) el.in.value = b64;
          if (el.out) el.out.value = F('已读取 · {n} 字节', 'tool.base64-file.loaded', { n: f.size });
          if (el.prev) {
            if (/^image\//.test(f.type)) { el.prev.src = dataURL; el.prev.style.display = 'block'; }
            else { el.prev.removeAttribute('src'); el.prev.style.display = 'none'; }
          }
          setStat(el.st, F('已读取 · {n} 字节', 'tool.base64-file.loaded', { n: f.size }), 'ok');
        };
        reader.readAsDataURL(f);
      };
      if (el.in) el.in.addEventListener('input', run);
      const btn = a => q(root, '[data-a="' + a + '"]');
      if (btn('dl')) btn('dl').onclick = () => {
        const d = decodeInput(); if (!d) return;
        if (typeof Blob === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) {
          setStat(el.st, L('当前环境不支持下载', 'tool.base64-file.noDownload'), 'err'); return;
        }
        try {
          const blob = new Blob([d.bytes], { type: d.mime || 'application/octet-stream' });
          const href = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = href;
          a.download = (el.fname && el.fname.value || 'output.txt').trim() || 'output.txt';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(href), 1000);
          setStat(el.st, L('下载已触发', 'tool.base64-file.download'), 'ok');
        } catch (e) { setStat(el.st, L('当前环境不支持下载', 'tool.base64-file.noDownload'), 'err'); }
      };
      if (btn('copy')) btn('copy').onclick = () => U.copy((el.b64 && el.b64.value) || (el.in && el.in.value) || '');
      if (btn('clear')) btn('clear').onclick = () => {
        ['in', 'out', 'b64', 'url'].forEach(k => { if (el[k]) el[k].value = ''; });
        if (el.prev) { el.prev.removeAttribute('src'); el.prev.style.display = 'none'; }
        setStat(el.st, L('已清空', 'tool.convert.cleared'));
      };
      run();
    }
  });

  /* ================= 8. markdown-html ================= */
  function renderMarkdown(src, state) {
    const lines = String(src).replace(/\r\n?/g, '\n').split('\n');
    const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const safeUrl = u => { const t = String(u).trim(); return /^(javascript|vbscript|data):/i.test(t) ? null : t; };
    const inline = s => {
      const codes = [];
      let t = esc(s);
      t = t.replace(/`([^`]+)`/g, (m, c) => { const k = '\u0001' + codes.length + '\u0001'; codes.push('<code>' + c + '</code>'); return k; });
      t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      t = t.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
      t = t.replace(/(^|[^_])_([^_\n]+)_/g, '$1<em>$2</em>');
      t = t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (m, alt, url) => { const u = safeUrl(url); return u ? '<img src="' + u + '" alt="' + alt + '">' : alt; });
      t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, txt, url) => { const u = safeUrl(url); return u ? '<a href="' + u + '">' + txt + '</a>' : txt; });
      codes.forEach((c, k) => { t = t.split('\u0001' + k + '\u0001').join(c); });
      return t;
    };
    const out = []; let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const fm = /^\s*```\s*([\w+-]*)\s*$/.exec(line);
      if (fm) {
        i++; const buf = [];
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) { buf.push(lines[i]); i++; }
        if (i >= lines.length) state.unclosed = true; else i++;
        out.push('<pre><code' + (fm[1] ? ' class="language-' + fm[1] + '"' : '') + '>' + esc(buf.join('\n')) + '</code></pre>');
        continue;
      }
      if (!line.trim()) { i++; continue; }
      const hm = /^\s*(#{1,6})\s+(.*)$/.exec(line);
      if (hm) { const n = hm[1].length; out.push('<h' + n + '>' + inline(hm[2].replace(/\s+#+\s*$/, '')) + '</h' + n + '>'); i++; continue; }
      if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
      if (line.indexOf('|') >= 0 && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1])) {
        const row = s => s.trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim());
        const heads = row(line); i += 2; const body = [];
        while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') >= 0) { body.push(row(lines[i])); i++; }
        let t = '<table><thead><tr>' + heads.map(h => '<th>' + inline(h) + '</th>').join('') + '</tr></thead><tbody>';
        body.forEach(r => { t += '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>'; });
        out.push(t + '</tbody></table>');
        continue;
      }
      if (/^\s*>\s?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
        out.push('<blockquote>' + renderMarkdown(buf.join('\n'), state) + '</blockquote>');
        continue;
      }
      const um = /^\s*([-*+])\s+(.*)$/.exec(line), om = /^\s*(\d+)[.)]\s+(.*)$/.exec(line);
      if (um || om) {
        const ordered = !!om, re = ordered ? /^\s*\d+[.)]\s+(.*)$/ : /^\s*[-*+]\s+(.*)$/;
        const items = [];
        while (i < lines.length) {
          const m = re.exec(lines[i]);
          if (!m) break;
          items.push(m[1]); i++;
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !re.test(lines[i])) { items[items.length - 1] += ' ' + lines[i].trim(); i++; }
        }
        const tag = ordered ? 'ol' : 'ul';
        out.push('<' + tag + '>' + items.map(x => '<li>' + inline(x) + '</li>').join('') + '</' + tag + '>');
        continue;
      }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^\s*(#{1,6}\s|```|>|\d+[.)]\s|[-*+]\s|-{3,}\s*$)/.test(lines[i])) { buf.push(lines[i].trim()); i++; }
      if (buf.length) out.push('<p>' + buf.map(inline).join('<br>') + '</p>'); else i++;
    }
    return out.join('\n');
  }
  function setSafeHTML(el, html) {
    if (!el) return;
    try {
      if (U && typeof U.el === 'function' && hasDOM()) {
        const wrap = U.el('<div>' + html + '</div>');
        el.textContent = '';
        while (wrap && wrap.firstChild) el.appendChild(wrap.firstChild);
        return;
      }
    } catch (e) { /* 桩环境回退为纯文本 */ }
    el.textContent = html;
  }

  T.register({
    id: 'markdown-html', name: L('Markdown 转 HTML', 'tool.markdown-html.name'), desc: L('轻量解析，源码可复制，预览安全转义', 'tool.markdown-html.desc'),
    icon: 'M↓', tags: ['markdown', 'md', 'html', '文档', '转换'], category: 'format',
    html: U.work({
      title: L('Markdown 转 HTML', 'tool.markdown-html.title'), desc: L('本地生成 HTML 源码；原文标签先转义，预览只渲染白名单标签。', 'tool.markdown-html.workDesc'),
      badge: L('本地运行', 'tool.convert.badge'),
      bar: '<button class="btn pri" data-a="run">' + L('渲染', 'tool.markdown-html.render') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制源码', 'tool.markdown-html.copySource') + '</button>' +
        '<button class="btn" data-a="sample">' + L('示例', 'tool.convert.sample') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.convert.clear') + '</button>',
      html: '<div class="tw-grid">' +
        '<section class="pane"><div class="pane-hd">' + L('输入', 'tool.convert.in') + '</div><div class="pane-bd">' + U.area('in', L('在此输入 Markdown', 'tool.markdown-html.ph')) + '</div></section>' +
        '<section class="pane"><div class="pane-hd">' + L('预览', 'tool.markdown-html.preview') + '</div><div class="pane-bd"><div id="prev" style="padding:12px;border:1px solid var(--bd,#ccc);border-radius:8px;overflow:auto"></div></div></section></div>' +
        '<div class="pane" style="margin-top:18px"><div class="pane-hd">' + L('HTML 源码', 'tool.markdown-html.source') + '</div><div class="pane-bd">' + U.area('out', L('结果…', 'tool.convert.result')) + '</div></div>' +
        '<div class="stat" id="st">' + L('原文标签已转义，预览仅使用白名单标签', 'tool.markdown-html.safe') + '</div>'
    }),
    init(root) {
      const i = q(root, '#in'), o = q(root, '#out'), st = q(root, '#st'), prev = q(root, '#prev');
      const sample = [
        '# TywKit', '', '本地 **离线** 工具站，支持 *Markdown* 与 `代码`。', '',
        '- 项目 A', '- 项目 B', '', '1. 第一步', '2. 第二步', '',
        '> 这是一段引用', '', '| 名称 | 值 |', '| --- | --- |', '| 工具 | 54 |', '',
        '```js', 'console.log("hello");', '```', '',
        '<script>alert(1)</script>', '', '[示例链接](https://example.com)'
      ].join('\n');
      if (i && !i.value) i.value = sample;
      const run = () => {
        const src = i && i.value || '';
        if (!src.trim()) { setStat(st, L('请输入 Markdown', 'tool.markdown-html.empty'), 'warn'); return; }
        if (src.length > 200 * 1024) { setStat(st, F('内容过大，上限 {max}', 'tool.convert.tooLarge', { max: '200 KB' }), 'err'); return; }
        const state = { unclosed: false };
        const html = renderMarkdown(src, state);
        if (o) o.value = html;
        setSafeHTML(prev, html);
        setStat(st, state.unclosed ? L('代码块未闭合，已自动补上', 'tool.markdown-html.unclosed') :
          F('渲染完成 · {n} 字符', 'tool.markdown-html.done', { n: html.length }), state.unclosed ? 'warn' : 'ok');
      };
      if (i) i.addEventListener('input', run);
      const btn = a => q(root, '[data-a="' + a + '"]');
      if (btn('run')) btn('run').onclick = run;
      if (btn('sample')) btn('sample').onclick = () => { if (i) i.value = sample; run(); };
      if (btn('copy')) btn('copy').onclick = () => U.copy(o ? o.value : '');
      if (btn('clear')) btn('clear').onclick = () => { if (i) i.value = ''; if (o) o.value = ''; if (prev) prev.textContent = ''; setStat(st, L('已清空', 'tool.convert.cleared')); };
      run();
    }
  });
})();
