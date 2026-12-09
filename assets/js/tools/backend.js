(function () {
  'use strict';
  const T = window.TywKit, U = T.ui;
  const I = T.i18n || { add() {}, t: (k, f) => f, lang: 'zh' };
  const L = (zh, key) => I.t(key, zh);
  const I18N_ZH = {"tool.chinese-encode.stat.unicodeBad": " 处 \\u 序列不完整，已原样保留", "tool.chinese-encode.stat.badByteGbk": " 个字节不在有限字库中，已标为 ?", "tool.chinese-encode.stat.missingChars": " 个字不在有限字库中，已原样保留", "tool.chinese-encode.stat.badDomain": " 个域名无法解析，已原样保留", "tool.chinese-encode.stat.badBytes": " 个非法字节已标为 ?", "tool.chinese-encode.stat.failSuffix": "；请检查输入格式后重试", "tool.chinese-encode.stat.done": "完成 · ", "tool.chinese-encode.stat.failPrefix": "转换失败：", "tool.chinese-encode.stat.chars": " 字符", "tool.chinese-encode.note.unicode": "Unicode 转义：按 UTF-16 码元输出 \\uXXXX；超过 U+FFFF 的字符拆成代理对，解码时自动还原。", "tool.chinese-encode.note.gbk": "GBK 有限字库：仅 GB2312 一级常用字 3755 字，未覆盖字原样保留并提示数量；不是完整 GBK 实现。", "tool.chinese-encode.note.punycode": "punycode 域名：编码用浏览器 URL.hostname 原生转换，解码用本地 RFC 3492 实现。", "tool.chinese-encode.note.utf8hex": "UTF-8 十六进制：TextEncoder 生成字节流，输出 \\xNN；非法字节在解码时逐字节标 ?。", "tool.chinese-encode.note.url": "URL 编码：encodeURIComponent，保留未保留字符；解码失败会就地报错。", "tool.chinese-encode.desc": "Unicode / UTF-8 / URL / punycode / 有限 GBK", "tool.chinese-encode.desc2": "中文专属编码转换。GBK 仅覆盖 GB2312 一级常用字子集，非完整 GBK。", "tool.chinese-encode.mode.url": "URL 编码（encodeURIComponent）", "tool.chinese-encode.mode.unicode": "Unicode 转义（\\uXXXX）", "tool.chinese-encode.mode.punycode": "punycode 域名（xn--）", "tool.chinese-encode.mode.gbk": "GBK（有限字库，非完整 GBK）", "tool.chinese-encode.stat.switched": "已切换编码方式，请重新点编码或解码", "tool.chinese-encode.mode.utf8hex": "UTF-8 十六进制（\\xNN）", "tool.chinese-encode.ph.in": "你好 tyw 😀", "tool.chinese-encode.name": "中文编码转换", "tool.chinese-encode.ph.out": "结果…", "tool.chinese-encode.stat.cleared": "已清空", "tool.chinese-encode.dir.enc": "编码", "tool.chinese-encode.dir.dec": "解码", "tool.chinese-encode.common.input": "输入", "tool.chinese-encode.note.short": "GBK 采用 GB2312 一级常用字有限字库，未覆盖字原样保留并计数；不是完整 GBK 实现。", "tool.chinese-encode.stat.ready": "就绪 · 文本上限 10KB", "tool.chinese-encode.bar.toUrl": "→ URL 编解码", "tool.chinese-encode.bar.enc": "编码 →", "tool.chinese-encode.bar.dec": "← 解码", "tool.chinese-encode.bar.copy": "复制结果", "tool.chinese-encode.label.mode": "目标编码", "tool.chinese-encode.bar.clear": "清空", "tool.chinese-encode.label.dir": "方向", "tool.json-xml.stat.keepLast": "；上次输出已保留", "tool.json-xml.stat.done": "完成 · ", "tool.json-xml.stat.chars": " 字符", "tool.json-xml.stat.fail": "失败：", "tool.json-xml.note.json": "JSON → XML：数组元素统一包 <item>；非法 XML 字段名替换为 field，原名放入 name 属性；null 输出空元素。", "tool.json-xml.err.unknownFormat": "无法判断源格式，请输入以 { / [ 开头的 JSON 或以 < 开头的 XML", "tool.json-xml.desc2": "全部在浏览器内解析；XML 属性与子节点统一作为子节点输出。", "tool.json-xml.desc": "JSON 与 XML 互转、格式化、字段名兼容处理", "tool.json-xml.err.multiRoot": "XML 只能有一个根节点，请包裹到一个根元素中", "tool.json-xml.err.handoffHint": "；请先转成合法 JSON", "tool.json-xml.name": "JSON ↔ XML", "tool.json-xml.err.jsonParse": "JSON 解析失败：", "tool.json-xml.err.jsonHint": "；请检查引号与逗号", "tool.json-xml.err.parseFail": "XML 解析失败：", "tool.json-xml.err.noRoot": "XML 缺少根节点", "tool.json-xml.err.handoff": "无法交接：", "tool.json-xml.stat.cleared": "已清空", "tool.json-xml.common.input": "输入", "tool.json-xml.note.xml": "XML → JSON：属性与子节点统一作为子节点；同名冲突合并为数组；重复元素转数组；纯文本节点返回字符串。", "tool.json-xml.stat.ready": "就绪 · 上限 200KB", "tool.json-xml.bar.ts": "→ TS 类型", "tool.json-xml.bar.copy": "复制结果", "tool.json-xml.bar.fmt": "格式化", "tool.json-xml.label.src": "源格式", "tool.json-xml.bar.clear": "清空", "tool.sql-format.err.blockComment": " 行：块注释未闭合，请补全 */", "tool.sql-format.stat.ast": " · 非完整 AST 格式化", "tool.sql-format.err.unclosedString": " 字符串未闭合，请补全引号", "tool.sql-format.stat.done": "完成 · 关键字 ", "tool.sql-format.stat.count": " 个 · 行数 ", "tool.sql-format.stat.retry": "；请修正后重试", "tool.sql-format.err.linePrefix": " 行：", "tool.sql-format.desc2": "词法扫描保护字符串与注释，只处理裸词；非完整 AST 格式化。", "tool.sql-format.desc": "关键字大写、按子句断行、字符串与注释保护", "tool.sql-format.err.empty": "输入为空，请粘贴 SQL 后再操作", "tool.sql-format.name": "SQL 格式化 / 压缩", "tool.sql-format.ph.out": "结果…", "tool.sql-format.act.min": "压缩", "tool.sql-format.hint": "说明：仅基于子句断行，不解析括号嵌套层级，非完整 AST 格式化；请人工核对复杂 SQL。", "tool.sql-format.stat.ready": "就绪 · 上限 200KB", "tool.sql-format.bar.copy": "复制结果", "tool.sql-format.label.width": "缩进宽度", "tool.sql-format.opt.2": "2 空格", "tool.sql-format.opt.4": "4 空格", "tool.sql-format.bar.fmt": "格式化", "tool.sql-format.bar.min": "压缩", "tool.sql-format.bar.clear": "清空", "tool.sql-format.stat.cleared": "已清空", "tool.sql-format.label.dialect": "方言", "tool.sql-format.opt.common": "通用", "tool.text-escape.stat.controls": "个控制字符已逐字转义", "tool.text-escape.stat.done": "完成 · ", "tool.text-escape.act.unesc": "反转义", "tool.text-escape.stat.context": " 场景", "tool.text-escape.note.shell": "Shell：单引号包裹，内部单引号写成 '\\''；控制字符转写为 \\xNN 文本（Shell 不会还原为真实控制字符，请人工确认）。", "tool.text-escape.note.json": "JSON：JSON.stringify(s).slice(1,-1)，控制字符由 JSON 标准转义（如 \\u0000、\\n）。", "tool.text-escape.note.sql": "SQL：单引号翻倍（' → ''）；换行与制表符保留，NUL 等控制字符转写为 \\xNN 文本。", "tool.text-escape.desc": "SQL / Shell / JSON 行内字符串转义与反转义", "tool.text-escape.desc2": "按目标场景转义行内字符串；反转义是启发式，请人工确认。", "tool.text-escape.opt.json": "JSON 字符串（JSON.stringify）", "tool.text-escape.ph.in": "O'Brien \\ path / 中文", "tool.text-escape.opt.sql": "SQL 字符串（' → ''）", "tool.text-escape.opt.shell": "Shell 单引号（'\\''）", "tool.text-escape.err.empty": "输入为空，请输入待转义文本", "tool.text-escape.stat.heuristic": "反转义为启发式，请人工确认", "tool.text-escape.err.retry": "；请检查输入后重试", "tool.text-escape.name": "文本转义三合一", "tool.text-escape.err.fail": "处理失败：", "tool.text-escape.ph.out": "结果…", "tool.text-escape.stat.cleared": "已清空", "tool.text-escape.note.short": "SQL：单引号翻倍；Shell：单引号包裹并把内部单引号写成 中断引号转义；JSON：JSON.stringify 去掉外层引号。", "tool.text-escape.stat.ready": "就绪 · 上限 100KB", "tool.text-escape.bar.unesc": "← 反转义", "tool.text-escape.bar.esc": "转义 →", "tool.text-escape.bar.copy": "复制结果", "tool.text-escape.label.mode": "目标场景", "tool.text-escape.bar.clear": "清空", "tool.go-struct.stat.nested": " · 嵌套类型请手动补充", "tool.go-struct.stat.fields": "已提取字段 · ", "tool.go-struct.stat.retry": "；请修正后重试", "tool.go-struct.stat.issues": " 处问题", "tool.go-struct.stat.generated": "已生成 ", "tool.go-struct.stat.fieldCount": " 个字段", "tool.go-struct.err.noStruct": "未找到 type Xxx struct { ... } 声明，请检查代码格式", "tool.go-struct.desc": "struct 生成示例 JSON，JSON 反推 struct 与 tag", "tool.go-struct.desc2": "正则提取字段与 json tag；嵌套类型只处理一层。", "tool.go-struct.err.notObject": "顶层需为 JSON 对象，当前不是；请改为 {...}", "tool.go-struct.err.empty": "输入为空，请粘贴 struct 代码或 JSON", "tool.go-struct.stat.deep": " · 嵌套只处理一层，请手动补充更深层类型", "tool.go-struct.name": "Go struct ↔ JSON 标签", "tool.go-struct.err.badField": " 行：无法识别字段声明，已跳过", "tool.go-struct.err.handoffHint": "；请先生成合法 JSON", "tool.go-struct.err.jsonParse": "JSON 解析失败：", "tool.go-struct.sample.nested": "嵌套类型请手动补充", "tool.go-struct.err.jsonHint": "；请检查输入", "tool.go-struct.err.handoff": "无法交接：", "tool.go-struct.ph.out": "结果…", "tool.go-struct.stat.cleared": "已清空", "tool.go-struct.err.linePrefix": "第 ", "tool.go-struct.hint": "嵌套 struct 只展开一层并提示「嵌套类型请手动补充」；非法字段逐行报错并跳过，不整段失败。", "tool.go-struct.opt.s2j": "Struct → JSON 示例", "tool.go-struct.opt.j2s": "JSON → Struct", "tool.go-struct.stat.ready": "就绪 · 上限 200KB", "tool.go-struct.bar.ts": "→ TS 类型", "tool.go-struct.bar.copy": "复制结果", "tool.go-struct.bar.run": "转换", "tool.go-struct.bar.clear": "清空", "tool.go-struct.label.mode": "模式", "tool.java-stack.stat.exceptions": " 层异常 · ", "tool.java-stack.stat.count": "共 ", "tool.java-stack.stat.lines": " 行", "tool.java-stack.prompt.tasks": "1. 指出最可能的直接原因与根因；\\n2. 列出最小验证步骤；\\n3. 给出修复思路与回归检查点。\\n", "tool.java-stack.prompt.rules": "只做静态分析，不要执行任何命令。日志已本地脱敏，请勿在回答中还原敏感值。\\n\\n## 堆栈\\n", "tool.java-stack.desc2": "本地正则解析，不上传日志；生成的 Prompt 可交给 Prompt 构造器。", "tool.java-stack.stat.masked": " · 已脱敏 Bearer / password / token", "tool.java-stack.desc": "异常链 / 首帧定位 / 敏感信息脱敏 / 排查 Prompt", "tool.java-stack.stat.handoff": "排查 Prompt 已生成，正在交接给 Prompt 构造器", "tool.java-stack.prompt.head": "你是资深后端排障专家。请基于以下 Java 异常堆栈：\\n", "tool.java-stack.stat.unknown": "未识别到 Java 异常格式，输入已原样保留", "tool.java-stack.ph.prompt": "点「生成排查 Prompt」后在此显示", "tool.java-stack.err.empty": "输入为空，请粘贴 Java 异常堆栈", "tool.java-stack.stat.truncated": " · 已截断到 5000 行，尾部 ", "tool.java-stack.stat.tableLimit": " · 表格仅显示前 60 行", "tool.java-stack.name": "Java 异常堆栈解析", "tool.java-stack.err.retry": "；请修正输入后重试", "tool.java-stack.ph.out": "解析结果…", "tool.java-stack.table.file": "文件:行号", "tool.java-stack.stat.tail": " 行未处理", "tool.java-stack.err.fail": "解析失败：", "tool.java-stack.chain.top": "顶层异常", "tool.java-stack.table.type": "异常类", "tool.java-stack.chain.cause": "原因 ", "tool.java-stack.stat.cleared": "已清空", "tool.java-stack.table.level": "层级", "tool.java-stack.table.msg": "消息", "tool.java-stack.table.frame": "首帧", "tool.java-stack.opt.mask": "脱敏 Bearer / password / token", "tool.java-stack.opt.chain": "提取 Caused by 链", "tool.java-stack.stat.ready": "就绪 · 上限 5000 行", "tool.java-stack.bar.prompt": "生成排查 Prompt", "tool.java-stack.bar.clear": "清空", "tool.java-stack.hd.input": "INPUT · 堆栈", "tool.java-stack.hd.summary": "SUMMARY · 根因链", "tool.java-stack.table.empty": "等待解析…", "tool.java-stack.bar.copy": "复制摘要", "tool.java-stack.bar.run": "解析", "tool.mime-lookup.stat.tip": " · 点击条目复制 MIME", "tool.mime-lookup.stat.limit": "（仅显示前 200 条）", "tool.mime-lookup.stat.count": "共 ", "tool.mime-lookup.stat.items": " 条", "tool.mime-lookup.desc2": "内置静态表，输入扩展名或 MIME 实时过滤；点击条目复制。", "tool.mime-lookup.name": "MIME / Content-Type 速查", "tool.mime-lookup.stat.none": "当前没有可复制的 MIME，请先调整搜索条件", "tool.mime-lookup.desc": "扩展名与 MIME 双向反查，附请求头示例", "tool.mime-lookup.stat.noMatch": "没有匹配项，试试更短的关键词", "tool.mime-lookup.item.copy": " · 点击复制", "tool.mime-lookup.stat.copied": "已复制 ", "tool.mime-lookup.hint": "文本类型示例带 charset=utf-8；MIME 与扩展名均为静态表，不发起网络请求。", "tool.mime-lookup.list.empty": "未收录，可搜索关键字如 json / png / application", "tool.mime-lookup.label.q": "搜索（.json / application/json / json）", "tool.mime-lookup.bar.copy": "复制首选 MIME", "tool.mime-lookup.bar.clear": "清空搜索", "tool.mime-lookup.label.cat": "分类", "tool.mime-lookup.opt.all": "全部", "tool.mime-lookup.opt.other": "其他", "tool.mime-lookup.title": "Content-Type / MIME 速查", "tool.mime-lookup.badge": "本地运行 · 不上传", "tool.mime-lookup.ready": "就绪", "tool.mime-lookup.emptyHint": "未收录，可搜索关键字如 json / png / application", "tool.mime-lookup.copiedFirst": "已复制首选 MIME：", "tool.backend.sizeLimit": "超过 ", "tool.backend.sizeLimitCur": " 字节（当前 ", "tool.backend.sizeLimitTail": " 字节），请拆分后重试"};
  const I18N_EN = {"tool.chinese-encode.stat.unicodeBad": " incomplete \\u sequences, preserved", "tool.chinese-encode.stat.badByteGbk": " bytes outside limited map marked ?", "tool.chinese-encode.stat.missingChars": " chars outside limited map, preserved", "tool.chinese-encode.stat.badDomain": " domains unresolved, preserved", "tool.chinese-encode.stat.badBytes": " invalid bytes marked as ?", "tool.chinese-encode.stat.failSuffix": "; check the input format and retry", "tool.chinese-encode.stat.done": "done · ", "tool.chinese-encode.stat.failPrefix": "Conversion failed: ", "tool.chinese-encode.stat.chars": " chars", "tool.chinese-encode.note.unicode": "Unicode escape: \\uXXXX per UTF-16 code unit; astral chars split into surrogate pairs and restored on decode.", "tool.chinese-encode.note.gbk": "GBK limited map: 3755 GB2312 level-1 chars only. Uncovered chars preserved and counted; not complete GBK.", "tool.chinese-encode.note.punycode": "punycode domains: native URL.hostname encode, local RFC 3492 decode.", "tool.chinese-encode.note.utf8hex": "UTF-8 hex: TextEncoder bytes as \\xNN; invalid bytes marked ? on decode.", "tool.chinese-encode.note.url": "URL encoding via encodeURIComponent; decode errors reported inline.", "tool.chinese-encode.desc": "Unicode / UTF-8 / URL / punycode / limited GBK", "tool.chinese-encode.desc2": "Chinese-oriented encoding tools. GBK is a limited GB2312 level-1 subset, not complete GBK.", "tool.chinese-encode.mode.url": "URL encoding (encodeURIComponent)", "tool.chinese-encode.mode.unicode": "Unicode escape (\\uXXXX)", "tool.chinese-encode.mode.punycode": "punycode domain (xn--)", "tool.chinese-encode.mode.gbk": "GBK (limited map, not complete)", "tool.chinese-encode.stat.switched": "Encoding switched; run encode/decode again", "tool.chinese-encode.mode.utf8hex": "UTF-8 hex (\\xNN)", "tool.chinese-encode.ph.in": "你好 tyw 😀", "tool.chinese-encode.name": "Chinese Encoding", "tool.chinese-encode.ph.out": "Result…", "tool.chinese-encode.stat.cleared": "Cleared", "tool.chinese-encode.dir.enc": "Encode", "tool.chinese-encode.dir.dec": "Decode", "tool.chinese-encode.common.input": "input", "tool.chinese-encode.note.short": "GBK uses a limited GB2312 level-1 map (3755 chars). Uncovered chars are preserved; not complete GBK.", "tool.chinese-encode.stat.ready": "Ready · 10 KB limit", "tool.chinese-encode.bar.toUrl": "→ URL Encode/Decode", "tool.chinese-encode.bar.enc": "Encode →", "tool.chinese-encode.bar.dec": "← Decode", "tool.chinese-encode.bar.copy": "Copy result", "tool.chinese-encode.label.mode": "Target encoding", "tool.chinese-encode.bar.clear": "Clear", "tool.chinese-encode.label.dir": "Direction", "tool.json-xml.stat.keepLast": "; last output kept", "tool.json-xml.stat.done": "done · ", "tool.json-xml.stat.chars": " chars", "tool.json-xml.stat.fail": ": failed: ", "tool.json-xml.note.json": "JSON → XML: array items wrapped in <item>; invalid XML names become field with a name attribute; null emits an empty element.", "tool.json-xml.err.unknownFormat": "Unknown source format; start with { / [ for JSON or < for XML", "tool.json-xml.desc2": "Parsed entirely in the browser; XML attributes and child elements are both emitted as children.", "tool.json-xml.desc": "Convert / format JSON ↔ XML with field-name fallbacks", "tool.json-xml.err.multiRoot": "XML must have exactly one root element; wrap it", "tool.json-xml.err.handoffHint": "; convert to valid JSON first", "tool.json-xml.name": "JSON ↔ XML", "tool.json-xml.err.jsonParse": "JSON parse failed: ", "tool.json-xml.err.jsonHint": "; check quotes and commas", "tool.json-xml.err.parseFail": "XML parse failed: ", "tool.json-xml.err.noRoot": "XML has no root element", "tool.json-xml.err.handoff": "Cannot hand off: ", "tool.json-xml.stat.cleared": "Cleared", "tool.json-xml.common.input": "input", "tool.json-xml.note.xml": "XML → JSON: attributes and child elements are both children; collisions become arrays; repeated elements become arrays; text-only nodes return strings.", "tool.json-xml.stat.ready": "Ready · 200 KB limit", "tool.json-xml.bar.ts": "→ TS type", "tool.json-xml.bar.copy": "Copy result", "tool.json-xml.bar.fmt": "Format", "tool.json-xml.label.src": "Source format", "tool.json-xml.bar.clear": "Clear", "tool.sql-format.err.blockComment": " : unclosed block comment; add */", "tool.sql-format.stat.ast": " · not a full AST formatter", "tool.sql-format.err.unclosedString": " string unclosed; add the quote", "tool.sql-format.stat.done": "done · keywords ", "tool.sql-format.stat.count": " · lines ", "tool.sql-format.stat.retry": "; fix and retry", "tool.sql-format.err.linePrefix": " : line", "tool.sql-format.desc2": "Lexical scan protects strings/comments; bare words only; not a full AST formatter.", "tool.sql-format.desc": "Uppercase keywords, clause breaks, string/comment protection", "tool.sql-format.err.empty": "Input is empty; paste SQL first", "tool.sql-format.name": "SQL Format / Minify", "tool.sql-format.ph.out": "Result…", "tool.sql-format.act.min": "minify", "tool.sql-format.hint": "Note: clause breaks only; no full AST or nested-parenthesis indentation. Review complex SQL manually.", "tool.sql-format.stat.ready": "Ready · 200 KB limit", "tool.sql-format.bar.copy": "Copy result", "tool.sql-format.label.width": "Indent width", "tool.sql-format.opt.2": "2 spaces", "tool.sql-format.opt.4": "4 spaces", "tool.sql-format.bar.fmt": "Format", "tool.sql-format.bar.min": "Minify", "tool.sql-format.bar.clear": "Clear", "tool.sql-format.stat.cleared": "Cleared", "tool.sql-format.label.dialect": "Dialect", "tool.sql-format.opt.common": "Generic", "tool.text-escape.stat.controls": " control chars escaped", "tool.text-escape.stat.done": "done · ", "tool.text-escape.act.unesc": "unescape", "tool.text-escape.stat.context": " context", "tool.text-escape.note.shell": "Shell: single-quote wrapping with '\\'' inside; control chars become \\xNN text (Shell will not restore them—verify manually).", "tool.text-escape.note.json": "JSON: JSON.stringify(s).slice(1,-1); control chars use standard JSON escapes (e.g. \\u0000, \\n).", "tool.text-escape.note.sql": "SQL: double single quotes (' → ''); newlines/tabs kept; control chars become \\xNN text.", "tool.text-escape.desc": "Escape / unescape inline strings for SQL, Shell and JSON", "tool.text-escape.desc2": "Escape inline strings per target; unescaping is heuristic—verify manually.", "tool.text-escape.opt.json": "JSON string (JSON.stringify)", "tool.text-escape.ph.in": "O'Brien \\ path / 中文", "tool.text-escape.opt.sql": "SQL string (' → '')", "tool.text-escape.opt.shell": "Shell single quote ('\\'')", "tool.text-escape.err.empty": "Input is empty; enter text to escape", "tool.text-escape.stat.heuristic": "unescape is heuristic, verify manually", "tool.text-escape.err.retry": "; check the input and retry", "tool.text-escape.name": "Text Escape Trio", "tool.text-escape.err.fail": "Processing failed: ", "tool.text-escape.ph.out": "Result…", "tool.text-escape.stat.cleared": "Cleared", "tool.text-escape.note.short": "SQL: double single quotes; Shell: single-quote wrapping; JSON: JSON.stringify without outer quotes.", "tool.text-escape.stat.ready": "Ready · 100 KB limit", "tool.text-escape.bar.unesc": "← Unescape", "tool.text-escape.bar.esc": "Escape →", "tool.text-escape.bar.copy": "Copy result", "tool.text-escape.label.mode": "Target context", "tool.text-escape.bar.clear": "Clear", "tool.go-struct.stat.nested": " · fill nested type manually", "tool.go-struct.stat.fields": "fields extracted · ", "tool.go-struct.stat.retry": "; fix and retry", "tool.go-struct.stat.issues": " issues", "tool.go-struct.stat.generated": "generated ", "tool.go-struct.stat.fieldCount": " fields", "tool.go-struct.err.noStruct": "No \"type Xxx struct { ... }\" declaration found; check the code format", "tool.go-struct.desc": "Generate sample JSON from struct; infer struct and tags from JSON", "tool.go-struct.desc2": "Regex extraction of fields and json tags; nesting handled one level only.", "tool.go-struct.err.notObject": "Top level must be a JSON object; use {...}", "tool.go-struct.err.empty": "Input is empty; paste struct code or JSON", "tool.go-struct.stat.deep": " · one nesting level only; fill deeper types manually", "tool.go-struct.name": "Go struct ↔ JSON tags", "tool.go-struct.err.badField": " : unrecognized field declaration, skipped", "tool.go-struct.err.handoffHint": "; generate valid JSON first", "tool.go-struct.err.jsonParse": "JSON parse failed: ", "tool.go-struct.sample.nested": "fill nested type manually", "tool.go-struct.err.jsonHint": "; check the input", "tool.go-struct.err.handoff": "Cannot hand off: ", "tool.go-struct.ph.out": "Result…", "tool.go-struct.stat.cleared": "Cleared", "tool.go-struct.err.linePrefix": "Line ", "tool.go-struct.hint": "Nested structs expand one level only; invalid fields are reported per line and skipped.", "tool.go-struct.opt.s2j": "Struct → JSON sample", "tool.go-struct.opt.j2s": "JSON → Struct", "tool.go-struct.stat.ready": "Ready · 200 KB limit", "tool.go-struct.bar.ts": "→ TS type", "tool.go-struct.bar.copy": "Copy result", "tool.go-struct.bar.run": "Convert", "tool.go-struct.bar.clear": "Clear", "tool.go-struct.label.mode": "Mode", "tool.java-stack.stat.exceptions": " exceptions · ", "tool.java-stack.stat.count": "total ", "tool.java-stack.stat.lines": " lines", "tool.java-stack.prompt.tasks": "1. Identify the likely direct cause and root cause.\\n2. List minimal verification steps.\\n3. Suggest a fix and regression checks.\\n", "tool.java-stack.prompt.rules": "Static analysis only; execute no commands. The log was masked locally—do not reveal sensitive values.\\n\\n## Stack trace\\n", "tool.java-stack.desc2": "Local regex parsing, no log upload; hand the generated Prompt to Prompt Forge.", "tool.java-stack.stat.masked": " · Bearer / password / token masked", "tool.java-stack.desc": "Exception chain / top frame / secret masking / triage Prompt", "tool.java-stack.stat.handoff": "Triage Prompt generated; handing off to Prompt Forge", "tool.java-stack.prompt.head": "You are a senior backend debugging expert. Based on this Java stack trace:\\n", "tool.java-stack.stat.unknown": "No Java exception pattern found; input preserved verbatim", "tool.java-stack.ph.prompt": "Shown after \"Generate triage Prompt\"", "tool.java-stack.err.empty": "Input is empty; paste a Java stack trace", "tool.java-stack.stat.truncated": " · truncated to 5000 lines; ", "tool.java-stack.stat.tableLimit": " · table shows first 60 rows only", "tool.java-stack.name": "Java Stack Trace Parser", "tool.java-stack.err.retry": "; fix the input and retry", "tool.java-stack.ph.out": "Parsed result…", "tool.java-stack.table.file": "File:line", "tool.java-stack.stat.tail": " lines unprocessed", "tool.java-stack.err.fail": "Parse failed: ", "tool.java-stack.chain.top": "Top exception", "tool.java-stack.table.type": "Exception type", "tool.java-stack.chain.cause": "Cause ", "tool.java-stack.stat.cleared": "Cleared", "tool.java-stack.table.level": "Level", "tool.java-stack.table.msg": "Message", "tool.java-stack.table.frame": "Top frame", "tool.java-stack.opt.mask": "Mask Bearer / password / token", "tool.java-stack.opt.chain": "Extract Caused by chain", "tool.java-stack.stat.ready": "Ready · 5000-line limit", "tool.java-stack.bar.prompt": "Generate triage Prompt", "tool.java-stack.bar.clear": "Clear", "tool.java-stack.hd.input": "INPUT · Stack", "tool.java-stack.hd.summary": "SUMMARY · Root Cause Chain", "tool.java-stack.table.empty": "Waiting for parsing…", "tool.java-stack.bar.copy": "Copy summary", "tool.java-stack.bar.run": "Parse", "tool.mime-lookup.stat.tip": " · click an entry to copy MIME", "tool.mime-lookup.stat.limit": " (first 200 shown)", "tool.mime-lookup.stat.count": "total ", "tool.mime-lookup.stat.items": " entries", "tool.mime-lookup.desc2": "Built-in static table; filter by extension or MIME; click to copy.", "tool.mime-lookup.name": "MIME / Content-Type Quick Reference", "tool.mime-lookup.stat.none": "No MIME to copy; adjust the search first", "tool.mime-lookup.desc": "Lookup extension ↔ MIME with header examples", "tool.mime-lookup.stat.noMatch": "No matches; try a shorter keyword", "tool.mime-lookup.item.copy": " · click to copy", "tool.mime-lookup.stat.copied": "Copied", "tool.mime-lookup.hint": "Text examples include charset=utf-8; MIME table is static and offline.", "tool.mime-lookup.list.empty": "Not indexed; try json / png / application", "tool.mime-lookup.label.q": "Search (.json / application/json / json)", "tool.mime-lookup.bar.copy": "Copy first MIME", "tool.mime-lookup.bar.clear": "Clear search", "tool.mime-lookup.label.cat": "Category", "tool.mime-lookup.opt.all": "All", "tool.mime-lookup.opt.other": "other", "tool.mime-lookup.title": "Content-Type / MIME Quick Reference", "tool.mime-lookup.badge": "Local only · no upload", "tool.mime-lookup.ready": "Ready", "tool.mime-lookup.emptyHint": "Not indexed; try keywords like json / png / application", "tool.mime-lookup.copiedFirst": "Copied first MIME: ", "tool.backend.sizeLimit": " exceeds ", "tool.backend.sizeLimitCur": " bytes (current ", "tool.backend.sizeLimitTail": " bytes); split it into smaller parts"};
  I.add('zh', I18N_ZH);
  I.add('en', I18N_EN);

  const byteLen = s => new TextEncoder().encode(String(s)).length;
  function guardSize(text, max, label) {
    const n = byteLen(text);
    if (n > max) throw new Error(label + L("超过 ","tool.backend.sizeLimit") + max + L(" 字节（当前 ","tool.backend.sizeLimitCur") + n + L(" 字节），请拆分后重试","tool.backend.sizeLimitTail"));
    return text;
  }
  function setStat(st, msg, cls) { st.textContent = msg; st.className = 'stat' + (cls ? ' ' + cls : ''); }
  function bind(root, fn) { root.querySelectorAll('[data-a]').forEach(b => { b.onclick = () => fn(b.dataset.a); }); }
  function xmlEscape(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }
  function option(value, label, selected) {
    return '<option value="' + value + '"' + (selected ? ' selected' : '') + '>' + label + '</option>';
  }

  // GB2312 一级常用字（3755 字）子集：仅限此表覆盖的汉字，不是完整 GBK。
  const GBK_ENTRIES = [
  '啊b0a1 阿b0a2 埃b0a3 挨b0a4 哎b0a5 唉b0a6 哀b0a7 皑b0a8 癌b0a9 蔼b0aa 矮b0ab 艾b0ac 碍b0ad 爱b0ae 隘b0af 鞍b0b0 氨b0b1 安b0b2 俺b0b3 按b0b4 暗b0b5 岸b0b6 胺b0b7 案b0b8 肮b0b9 昂b0ba 盎b0bb 凹b0bc 敖b0bd 熬b0be 翱b0bf 袄b0c0 傲b0c1 奥b0c2 懊b0c3 澳b0c4 芭b0c5 捌b0c6 扒b0c7 叭b0c8',
  '吧b0c9 笆b0ca 八b0cb 疤b0cc 巴b0cd 拔b0ce 跋b0cf 靶b0d0 把b0d1 耙b0d2 坝b0d3 霸b0d4 罢b0d5 爸b0d6 白b0d7 柏b0d8 百b0d9 摆b0da 佰b0db 败b0dc 拜b0dd 稗b0de 斑b0df 班b0e0 搬b0e1 扳b0e2 般b0e3 颁b0e4 板b0e5 版b0e6 扮b0e7 拌b0e8 伴b0e9 瓣b0ea 半b0eb 办b0ec 绊b0ed 邦b0ee 帮b0ef 梆b0f0',
  '榜b0f1 膀b0f2 绑b0f3 棒b0f4 磅b0f5 蚌b0f6 镑b0f7 傍b0f8 谤b0f9 苞b0fa 胞b0fb 包b0fc 褒b0fd 剥b0fe 薄b1a1 雹b1a2 保b1a3 堡b1a4 饱b1a5 宝b1a6 抱b1a7 报b1a8 暴b1a9 豹b1aa 鲍b1ab 爆b1ac 杯b1ad 碑b1ae 悲b1af 卑b1b0 北b1b1 辈b1b2 背b1b3 贝b1b4 钡b1b5 倍b1b6 狈b1b7 备b1b8 惫b1b9 焙b1ba',
  '被b1bb 奔b1bc 苯b1bd 本b1be 笨b1bf 崩b1c0 绷b1c1 甭b1c2 泵b1c3 蹦b1c4 迸b1c5 逼b1c6 鼻b1c7 比b1c8 鄙b1c9 笔b1ca 彼b1cb 碧b1cc 蓖b1cd 蔽b1ce 毕b1cf 毙b1d0 毖b1d1 币b1d2 庇b1d3 痹b1d4 闭b1d5 敝b1d6 弊b1d7 必b1d8 辟b1d9 壁b1da 臂b1db 避b1dc 陛b1dd 鞭b1de 边b1df 编b1e0 贬b1e1 扁b1e2',
  '便b1e3 变b1e4 卞b1e5 辨b1e6 辩b1e7 辫b1e8 遍b1e9 标b1ea 彪b1eb 膘b1ec 表b1ed 鳖b1ee 憋b1ef 别b1f0 瘪b1f1 彬b1f2 斌b1f3 濒b1f4 滨b1f5 宾b1f6 摈b1f7 兵b1f8 冰b1f9 柄b1fa 丙b1fb 秉b1fc 饼b1fd 炳b1fe 病b2a1 并b2a2 玻b2a3 菠b2a4 播b2a5 拨b2a6 钵b2a7 波b2a8 博b2a9 勃b2aa 搏b2ab 铂b2ac',
  '箔b2ad 伯b2ae 帛b2af 舶b2b0 脖b2b1 膊b2b2 渤b2b3 泊b2b4 驳b2b5 捕b2b6 卜b2b7 哺b2b8 补b2b9 埠b2ba 不b2bb 布b2bc 步b2bd 簿b2be 部b2bf 怖b2c0 擦b2c1 猜b2c2 裁b2c3 材b2c4 才b2c5 财b2c6 睬b2c7 踩b2c8 采b2c9 彩b2ca 菜b2cb 蔡b2cc 餐b2cd 参b2ce 蚕b2cf 残b2d0 惭b2d1 惨b2d2 灿b2d3 苍b2d4',
  '舱b2d5 仓b2d6 沧b2d7 藏b2d8 操b2d9 糙b2da 槽b2db 曹b2dc 草b2dd 厕b2de 策b2df 侧b2e0 册b2e1 测b2e2 层b2e3 蹭b2e4 插b2e5 叉b2e6 茬b2e7 茶b2e8 查b2e9 碴b2ea 搽b2eb 察b2ec 岔b2ed 差b2ee 诧b2ef 拆b2f0 柴b2f1 豺b2f2 搀b2f3 掺b2f4 蝉b2f5 馋b2f6 谗b2f7 缠b2f8 铲b2f9 产b2fa 阐b2fb 颤b2fc',
  '昌b2fd 猖b2fe 场b3a1 尝b3a2 常b3a3 长b3a4 偿b3a5 肠b3a6 厂b3a7 敞b3a8 畅b3a9 唱b3aa 倡b3ab 超b3ac 抄b3ad 钞b3ae 朝b3af 嘲b3b0 潮b3b1 巢b3b2 吵b3b3 炒b3b4 车b3b5 扯b3b6 撤b3b7 掣b3b8 彻b3b9 澈b3ba 郴b3bb 臣b3bc 辰b3bd 尘b3be 晨b3bf 忱b3c0 沉b3c1 陈b3c2 趁b3c3 衬b3c4 撑b3c5 称b3c6',
  '城b3c7 橙b3c8 成b3c9 呈b3ca 乘b3cb 程b3cc 惩b3cd 澄b3ce 诚b3cf 承b3d0 逞b3d1 骋b3d2 秤b3d3 吃b3d4 痴b3d5 持b3d6 匙b3d7 池b3d8 迟b3d9 弛b3da 驰b3db 耻b3dc 齿b3dd 侈b3de 尺b3df 赤b3e0 翅b3e1 斥b3e2 炽b3e3 充b3e4 冲b3e5 虫b3e6 崇b3e7 宠b3e8 抽b3e9 酬b3ea 畴b3eb 踌b3ec 稠b3ed 愁b3ee',
  '筹b3ef 仇b3f0 绸b3f1 瞅b3f2 丑b3f3 臭b3f4 初b3f5 出b3f6 橱b3f7 厨b3f8 躇b3f9 锄b3fa 雏b3fb 滁b3fc 除b3fd 楚b3fe 础b4a1 储b4a2 矗b4a3 搐b4a4 触b4a5 处b4a6 揣b4a7 川b4a8 穿b4a9 椽b4aa 传b4ab 船b4ac 喘b4ad 串b4ae 疮b4af 窗b4b0 幢b4b1 床b4b2 闯b4b3 创b4b4 吹b4b5 炊b4b6 捶b4b7 锤b4b8',
  '垂b4b9 春b4ba 椿b4bb 醇b4bc 唇b4bd 淳b4be 纯b4bf 蠢b4c0 戳b4c1 绰b4c2 疵b4c3 茨b4c4 磁b4c5 雌b4c6 辞b4c7 慈b4c8 瓷b4c9 词b4ca 此b4cb 刺b4cc 赐b4cd 次b4ce 聪b4cf 葱b4d0 囱b4d1 匆b4d2 从b4d3 丛b4d4 凑b4d5 粗b4d6 醋b4d7 簇b4d8 促b4d9 蹿b4da 篡b4db 窜b4dc 摧b4dd 崔b4de 催b4df 脆b4e0',
  '瘁b4e1 粹b4e2 淬b4e3 翠b4e4 村b4e5 存b4e6 寸b4e7 磋b4e8 撮b4e9 搓b4ea 措b4eb 挫b4ec 错b4ed 搭b4ee 达b4ef 答b4f0 瘩b4f1 打b4f2 大b4f3 呆b4f4 歹b4f5 傣b4f6 戴b4f7 带b4f8 殆b4f9 代b4fa 贷b4fb 袋b4fc 待b4fd 逮b4fe 怠b5a1 耽b5a2 担b5a3 丹b5a4 单b5a5 郸b5a6 掸b5a7 胆b5a8 旦b5a9 氮b5aa',
  '但b5ab 惮b5ac 淡b5ad 诞b5ae 弹b5af 蛋b5b0 当b5b1 挡b5b2 党b5b3 荡b5b4 档b5b5 刀b5b6 捣b5b7 蹈b5b8 倒b5b9 岛b5ba 祷b5bb 导b5bc 到b5bd 稻b5be 悼b5bf 道b5c0 盗b5c1 德b5c2 得b5c3 的b5c4 蹬b5c5 灯b5c6 登b5c7 等b5c8 瞪b5c9 凳b5ca 邓b5cb 堤b5cc 低b5cd 滴b5ce 迪b5cf 敌b5d0 笛b5d1 狄b5d2',
  '涤b5d3 翟b5d4 嫡b5d5 抵b5d6 底b5d7 地b5d8 蒂b5d9 第b5da 帝b5db 弟b5dc 递b5dd 缔b5de 颠b5df 掂b5e0 滇b5e1 碘b5e2 点b5e3 典b5e4 靛b5e5 垫b5e6 电b5e7 佃b5e8 甸b5e9 店b5ea 惦b5eb 奠b5ec 淀b5ed 殿b5ee 碉b5ef 叼b5f0 雕b5f1 凋b5f2 刁b5f3 掉b5f4 吊b5f5 钓b5f6 调b5f7 跌b5f8 爹b5f9 碟b5fa',
  '蝶b5fb 迭b5fc 谍b5fd 叠b5fe 丁b6a1 盯b6a2 叮b6a3 钉b6a4 顶b6a5 鼎b6a6 锭b6a7 定b6a8 订b6a9 丢b6aa 东b6ab 冬b6ac 董b6ad 懂b6ae 动b6af 栋b6b0 侗b6b1 恫b6b2 冻b6b3 洞b6b4 兜b6b5 抖b6b6 斗b6b7 陡b6b8 豆b6b9 逗b6ba 痘b6bb 都b6bc 督b6bd 毒b6be 犊b6bf 独b6c0 读b6c1 堵b6c2 睹b6c3 赌b6c4',
  '杜b6c5 镀b6c6 肚b6c7 度b6c8 渡b6c9 妒b6ca 端b6cb 短b6cc 锻b6cd 段b6ce 断b6cf 缎b6d0 堆b6d1 兑b6d2 队b6d3 对b6d4 墩b6d5 吨b6d6 蹲b6d7 敦b6d8 顿b6d9 囤b6da 钝b6db 盾b6dc 遁b6dd 掇b6de 哆b6df 多b6e0 夺b6e1 垛b6e2 躲b6e3 朵b6e4 跺b6e5 舵b6e6 剁b6e7 惰b6e8 堕b6e9 蛾b6ea 峨b6eb 鹅b6ec',
  '俄b6ed 额b6ee 讹b6ef 娥b6f0 恶b6f1 厄b6f2 扼b6f3 遏b6f4 鄂b6f5 饿b6f6 恩b6f7 而b6f8 儿b6f9 耳b6fa 尔b6fb 饵b6fc 洱b6fd 二b6fe 贰b7a1 发b7a2 罚b7a3 筏b7a4 伐b7a5 乏b7a6 阀b7a7 法b7a8 珐b7a9 藩b7aa 帆b7ab 番b7ac 翻b7ad 樊b7ae 矾b7af 钒b7b0 繁b7b1 凡b7b2 烦b7b3 反b7b4 返b7b5 范b7b6',
  '贩b7b7 犯b7b8 饭b7b9 泛b7ba 坊b7bb 芳b7bc 方b7bd 肪b7be 房b7bf 防b7c0 妨b7c1 仿b7c2 访b7c3 纺b7c4 放b7c5 菲b7c6 非b7c7 啡b7c8 飞b7c9 肥b7ca 匪b7cb 诽b7cc 吠b7cd 肺b7ce 废b7cf 沸b7d0 费b7d1 芬b7d2 酚b7d3 吩b7d4 氛b7d5 分b7d6 纷b7d7 坟b7d8 焚b7d9 汾b7da 粉b7db 奋b7dc 份b7dd 忿b7de',
  '愤b7df 粪b7e0 丰b7e1 封b7e2 枫b7e3 蜂b7e4 峰b7e5 锋b7e6 风b7e7 疯b7e8 烽b7e9 逢b7ea 冯b7eb 缝b7ec 讽b7ed 奉b7ee 凤b7ef 佛b7f0 否b7f1 夫b7f2 敷b7f3 肤b7f4 孵b7f5 扶b7f6 拂b7f7 辐b7f8 幅b7f9 氟b7fa 符b7fb 伏b7fc 俘b7fd 服b7fe 浮b8a1 涪b8a2 福b8a3 袱b8a4 弗b8a5 甫b8a6 抚b8a7 辅b8a8',
  '俯b8a9 釜b8aa 斧b8ab 脯b8ac 腑b8ad 府b8ae 腐b8af 赴b8b0 副b8b1 覆b8b2 赋b8b3 复b8b4 傅b8b5 付b8b6 阜b8b7 父b8b8 腹b8b9 负b8ba 富b8bb 讣b8bc 附b8bd 妇b8be 缚b8bf 咐b8c0 噶b8c1 嘎b8c2 该b8c3 改b8c4 概b8c5 钙b8c6 盖b8c7 溉b8c8 干b8c9 甘b8ca 杆b8cb 柑b8cc 竿b8cd 肝b8ce 赶b8cf 感b8d0',
  '秆b8d1 敢b8d2 赣b8d3 冈b8d4 刚b8d5 钢b8d6 缸b8d7 肛b8d8 纲b8d9 岗b8da 港b8db 杠b8dc 篙b8dd 皋b8de 高b8df 膏b8e0 羔b8e1 糕b8e2 搞b8e3 镐b8e4 稿b8e5 告b8e6 哥b8e7 歌b8e8 搁b8e9 戈b8ea 鸽b8eb 胳b8ec 疙b8ed 割b8ee 革b8ef 葛b8f0 格b8f1 蛤b8f2 阁b8f3 隔b8f4 铬b8f5 个b8f6 各b8f7 给b8f8',
  '根b8f9 跟b8fa 耕b8fb 更b8fc 庚b8fd 羹b8fe 埂b9a1 耿b9a2 梗b9a3 工b9a4 攻b9a5 功b9a6 恭b9a7 龚b9a8 供b9a9 躬b9aa 公b9ab 宫b9ac 弓b9ad 巩b9ae 汞b9af 拱b9b0 贡b9b1 共b9b2 钩b9b3 勾b9b4 沟b9b5 苟b9b6 狗b9b7 垢b9b8 构b9b9 购b9ba 够b9bb 辜b9bc 菇b9bd 咕b9be 箍b9bf 估b9c0 沽b9c1 孤b9c2',
  '姑b9c3 鼓b9c4 古b9c5 蛊b9c6 骨b9c7 谷b9c8 股b9c9 故b9ca 顾b9cb 固b9cc 雇b9cd 刮b9ce 瓜b9cf 剐b9d0 寡b9d1 挂b9d2 褂b9d3 乖b9d4 拐b9d5 怪b9d6 棺b9d7 关b9d8 官b9d9 冠b9da 观b9db 管b9dc 馆b9dd 罐b9de 惯b9df 灌b9e0 贯b9e1 光b9e2 广b9e3 逛b9e4 瑰b9e5 规b9e6 圭b9e7 硅b9e8 归b9e9 龟b9ea',
  '闺b9eb 轨b9ec 鬼b9ed 诡b9ee 癸b9ef 桂b9f0 柜b9f1 跪b9f2 贵b9f3 刽b9f4 辊b9f5 滚b9f6 棍b9f7 锅b9f8 郭b9f9 国b9fa 果b9fb 裹b9fc 过b9fd 哈b9fe 骸baa1 孩baa2 海baa3 氦baa4 亥baa5 害baa6 骇baa7 酣baa8 憨baa9 邯baaa 韩baab 含baac 涵baad 寒baae 函baaf 喊bab0 罕bab1 翰bab2 撼bab3 捍bab4',
  '旱bab5 憾bab6 悍bab7 焊bab8 汗bab9 汉baba 夯babb 杭babc 航babd 壕babe 嚎babf 豪bac0 毫bac1 郝bac2 好bac3 耗bac4 号bac5 浩bac6 呵bac7 喝bac8 荷bac9 菏baca 核bacb 禾bacc 和bacd 何bace 合bacf 盒bad0 貉bad1 阂bad2 河bad3 涸bad4 赫bad5 褐bad6 鹤bad7 贺bad8 嘿bad9 黑bada 痕badb 很badc',
  '狠badd 恨bade 哼badf 亨bae0 横bae1 衡bae2 恒bae3 轰bae4 哄bae5 烘bae6 虹bae7 鸿bae8 洪bae9 宏baea 弘baeb 红baec 喉baed 侯baee 猴baef 吼baf0 厚baf1 候baf2 后baf3 呼baf4 乎baf5 忽baf6 瑚baf7 壶baf8 葫baf9 胡bafa 蝴bafb 狐bafc 糊bafd 湖bafe 弧bba1 虎bba2 唬bba3 护bba4 互bba5 沪bba6',
  '户bba7 花bba8 哗bba9 华bbaa 猾bbab 滑bbac 画bbad 划bbae 化bbaf 话bbb0 槐bbb1 徊bbb2 怀bbb3 淮bbb4 坏bbb5 欢bbb6 环bbb7 桓bbb8 还bbb9 缓bbba 换bbbb 患bbbc 唤bbbd 痪bbbe 豢bbbf 焕bbc0 涣bbc1 宦bbc2 幻bbc3 荒bbc4 慌bbc5 黄bbc6 磺bbc7 蝗bbc8 簧bbc9 皇bbca 凰bbcb 惶bbcc 煌bbcd 晃bbce',
  '幌bbcf 恍bbd0 谎bbd1 灰bbd2 挥bbd3 辉bbd4 徽bbd5 恢bbd6 蛔bbd7 回bbd8 毁bbd9 悔bbda 慧bbdb 卉bbdc 惠bbdd 晦bbde 贿bbdf 秽bbe0 会bbe1 烩bbe2 汇bbe3 讳bbe4 诲bbe5 绘bbe6 荤bbe7 昏bbe8 婚bbe9 魂bbea 浑bbeb 混bbec 豁bbed 活bbee 伙bbef 火bbf0 获bbf1 或bbf2 惑bbf3 霍bbf4 货bbf5 祸bbf6',
  '击bbf7 圾bbf8 基bbf9 机bbfa 畸bbfb 稽bbfc 积bbfd 箕bbfe 肌bca1 饥bca2 迹bca3 激bca4 讥bca5 鸡bca6 姬bca7 绩bca8 缉bca9 吉bcaa 极bcab 棘bcac 辑bcad 籍bcae 集bcaf 及bcb0 急bcb1 疾bcb2 汲bcb3 即bcb4 嫉bcb5 级bcb6 挤bcb7 几bcb8 脊bcb9 己bcba 蓟bcbb 技bcbc 冀bcbd 季bcbe 伎bcbf 祭bcc0',
  '剂bcc1 悸bcc2 济bcc3 寄bcc4 寂bcc5 计bcc6 记bcc7 既bcc8 忌bcc9 际bcca 妓bccb 继bccc 纪bccd 嘉bcce 枷bccf 夹bcd0 佳bcd1 家bcd2 加bcd3 荚bcd4 颊bcd5 贾bcd6 甲bcd7 钾bcd8 假bcd9 稼bcda 价bcdb 架bcdc 驾bcdd 嫁bcde 歼bcdf 监bce0 坚bce1 尖bce2 笺bce3 间bce4 煎bce5 兼bce6 肩bce7 艰bce8',
  '奸bce9 缄bcea 茧bceb 检bcec 柬bced 碱bcee 硷bcef 拣bcf0 捡bcf1 简bcf2 俭bcf3 剪bcf4 减bcf5 荐bcf6 槛bcf7 鉴bcf8 践bcf9 贱bcfa 见bcfb 键bcfc 箭bcfd 件bcfe 健bda1 舰bda2 剑bda3 饯bda4 渐bda5 溅bda6 涧bda7 建bda8 僵bda9 姜bdaa 将bdab 浆bdac 江bdad 疆bdae 蒋bdaf 桨bdb0 奖bdb1 讲bdb2',
  '匠bdb3 酱bdb4 降bdb5 蕉bdb6 椒bdb7 礁bdb8 焦bdb9 胶bdba 交bdbb 郊bdbc 浇bdbd 骄bdbe 娇bdbf 嚼bdc0 搅bdc1 铰bdc2 矫bdc3 侥bdc4 脚bdc5 狡bdc6 角bdc7 饺bdc8 缴bdc9 绞bdca 剿bdcb 教bdcc 酵bdcd 轿bdce 较bdcf 叫bdd0 窖bdd1 揭bdd2 接bdd3 皆bdd4 秸bdd5 街bdd6 阶bdd7 截bdd8 劫bdd9 节bdda',
  '桔bddb 杰bddc 捷bddd 睫bdde 竭bddf 洁bde0 结bde1 解bde2 姐bde3 戒bde4 藉bde5 芥bde6 界bde7 借bde8 介bde9 疥bdea 诫bdeb 届bdec 巾bded 筋bdee 斤bdef 金bdf0 今bdf1 津bdf2 襟bdf3 紧bdf4 锦bdf5 仅bdf6 谨bdf7 进bdf8 靳bdf9 晋bdfa 禁bdfb 近bdfc 烬bdfd 浸bdfe 尽bea1 劲bea2 荆bea3 兢bea4',
  '茎bea5 睛bea6 晶bea7 鲸bea8 京bea9 惊beaa 精beab 粳beac 经bead 井beae 警beaf 景beb0 颈beb1 静beb2 境beb3 敬beb4 镜beb5 径beb6 痉beb7 靖beb8 竟beb9 竞beba 净bebb 炯bebc 窘bebd 揪bebe 究bebf 纠bec0 玖bec1 韭bec2 久bec3 灸bec4 九bec5 酒bec6 厩bec7 救bec8 旧bec9 臼beca 舅becb 咎becc',
  '就becd 疚bece 鞠becf 拘bed0 狙bed1 疽bed2 居bed3 驹bed4 菊bed5 局bed6 咀bed7 矩bed8 举bed9 沮beda 聚bedb 拒bedc 据bedd 巨bede 具bedf 距bee0 踞bee1 锯bee2 俱bee3 句bee4 惧bee5 炬bee6 剧bee7 捐bee8 鹃bee9 娟beea 倦beeb 眷beec 卷beed 绢beee 撅beef 攫bef0 抉bef1 掘bef2 倔bef3 爵bef4',
  '觉bef5 决bef6 诀bef7 绝bef8 均bef9 菌befa 钧befb 军befc 君befd 峻befe 俊bfa1 竣bfa2 浚bfa3 郡bfa4 骏bfa5 喀bfa6 咖bfa7 卡bfa8 咯bfa9 开bfaa 揩bfab 楷bfac 凯bfad 慨bfae 刊bfaf 堪bfb0 勘bfb1 坎bfb2 砍bfb3 看bfb4 康bfb5 慷bfb6 糠bfb7 扛bfb8 抗bfb9 亢bfba 炕bfbb 考bfbc 拷bfbd 烤bfbe',
  '靠bfbf 坷bfc0 苛bfc1 柯bfc2 棵bfc3 磕bfc4 颗bfc5 科bfc6 壳bfc7 咳bfc8 可bfc9 渴bfca 克bfcb 刻bfcc 客bfcd 课bfce 肯bfcf 啃bfd0 垦bfd1 恳bfd2 坑bfd3 吭bfd4 空bfd5 恐bfd6 孔bfd7 控bfd8 抠bfd9 口bfda 扣bfdb 寇bfdc 枯bfdd 哭bfde 窟bfdf 苦bfe0 酷bfe1 库bfe2 裤bfe3 夸bfe4 垮bfe5 挎bfe6',
  '跨bfe7 胯bfe8 块bfe9 筷bfea 侩bfeb 快bfec 宽bfed 款bfee 匡bfef 筐bff0 狂bff1 框bff2 矿bff3 眶bff4 旷bff5 况bff6 亏bff7 盔bff8 岿bff9 窥bffa 葵bffb 奎bffc 魁bffd 傀bffe 馈c0a1 愧c0a2 溃c0a3 坤c0a4 昆c0a5 捆c0a6 困c0a7 括c0a8 扩c0a9 廓c0aa 阔c0ab 垃c0ac 拉c0ad 喇c0ae 蜡c0af 腊c0b0',
  '辣c0b1 啦c0b2 莱c0b3 来c0b4 赖c0b5 蓝c0b6 婪c0b7 栏c0b8 拦c0b9 篮c0ba 阑c0bb 兰c0bc 澜c0bd 谰c0be 揽c0bf 览c0c0 懒c0c1 缆c0c2 烂c0c3 滥c0c4 琅c0c5 榔c0c6 狼c0c7 廊c0c8 郎c0c9 朗c0ca 浪c0cb 捞c0cc 劳c0cd 牢c0ce 老c0cf 佬c0d0 姥c0d1 酪c0d2 烙c0d3 涝c0d4 勒c0d5 乐c0d6 雷c0d7 镭c0d8',
  '蕾c0d9 磊c0da 累c0db 儡c0dc 垒c0dd 擂c0de 肋c0df 类c0e0 泪c0e1 棱c0e2 楞c0e3 冷c0e4 厘c0e5 梨c0e6 犁c0e7 黎c0e8 篱c0e9 狸c0ea 离c0eb 漓c0ec 理c0ed 李c0ee 里c0ef 鲤c0f0 礼c0f1 莉c0f2 荔c0f3 吏c0f4 栗c0f5 丽c0f6 厉c0f7 励c0f8 砾c0f9 历c0fa 利c0fb 傈c0fc 例c0fd 俐c0fe 痢c1a1 立c1a2',
  '粒c1a3 沥c1a4 隶c1a5 力c1a6 璃c1a7 哩c1a8 俩c1a9 联c1aa 莲c1ab 连c1ac 镰c1ad 廉c1ae 怜c1af 涟c1b0 帘c1b1 敛c1b2 脸c1b3 链c1b4 恋c1b5 炼c1b6 练c1b7 粮c1b8 凉c1b9 梁c1ba 粱c1bb 良c1bc 两c1bd 辆c1be 量c1bf 晾c1c0 亮c1c1 谅c1c2 撩c1c3 聊c1c4 僚c1c5 疗c1c6 燎c1c7 寥c1c8 辽c1c9 潦c1ca',
  '了c1cb 撂c1cc 镣c1cd 廖c1ce 料c1cf 列c1d0 裂c1d1 烈c1d2 劣c1d3 猎c1d4 琳c1d5 林c1d6 磷c1d7 霖c1d8 临c1d9 邻c1da 鳞c1db 淋c1dc 凛c1dd 赁c1de 吝c1df 拎c1e0 玲c1e1 菱c1e2 零c1e3 龄c1e4 铃c1e5 伶c1e6 羚c1e7 凌c1e8 灵c1e9 陵c1ea 岭c1eb 领c1ec 另c1ed 令c1ee 溜c1ef 琉c1f0 榴c1f1 硫c1f2',
  '馏c1f3 留c1f4 刘c1f5 瘤c1f6 流c1f7 柳c1f8 六c1f9 龙c1fa 聋c1fb 咙c1fc 笼c1fd 窿c1fe 隆c2a1 垄c2a2 拢c2a3 陇c2a4 楼c2a5 娄c2a6 搂c2a7 篓c2a8 漏c2a9 陋c2aa 芦c2ab 卢c2ac 颅c2ad 庐c2ae 炉c2af 掳c2b0 卤c2b1 虏c2b2 鲁c2b3 麓c2b4 碌c2b5 露c2b6 路c2b7 赂c2b8 鹿c2b9 潞c2ba 禄c2bb 录c2bc',
  '陆c2bd 戮c2be 驴c2bf 吕c2c0 铝c2c1 侣c2c2 旅c2c3 履c2c4 屡c2c5 缕c2c6 虑c2c7 氯c2c8 律c2c9 率c2ca 滤c2cb 绿c2cc 峦c2cd 挛c2ce 孪c2cf 滦c2d0 卵c2d1 乱c2d2 掠c2d3 略c2d4 抡c2d5 轮c2d6 伦c2d7 仑c2d8 沦c2d9 纶c2da 论c2db 萝c2dc 螺c2dd 罗c2de 逻c2df 锣c2e0 箩c2e1 骡c2e2 裸c2e3 落c2e4',
  '洛c2e5 骆c2e6 络c2e7 妈c2e8 麻c2e9 玛c2ea 码c2eb 蚂c2ec 马c2ed 骂c2ee 嘛c2ef 吗c2f0 埋c2f1 买c2f2 麦c2f3 卖c2f4 迈c2f5 脉c2f6 瞒c2f7 馒c2f8 蛮c2f9 满c2fa 蔓c2fb 曼c2fc 慢c2fd 漫c2fe 谩c3a1 芒c3a2 茫c3a3 盲c3a4 氓c3a5 忙c3a6 莽c3a7 猫c3a8 茅c3a9 锚c3aa 毛c3ab 矛c3ac 铆c3ad 卯c3ae',
  '茂c3af 冒c3b0 帽c3b1 貌c3b2 贸c3b3 么c3b4 玫c3b5 枚c3b6 梅c3b7 酶c3b8 霉c3b9 煤c3ba 没c3bb 眉c3bc 媒c3bd 镁c3be 每c3bf 美c3c0 昧c3c1 寐c3c2 妹c3c3 媚c3c4 门c3c5 闷c3c6 们c3c7 萌c3c8 蒙c3c9 檬c3ca 盟c3cb 锰c3cc 猛c3cd 梦c3ce 孟c3cf 眯c3d0 醚c3d1 靡c3d2 糜c3d3 迷c3d4 谜c3d5 弥c3d6',
  '米c3d7 秘c3d8 觅c3d9 泌c3da 蜜c3db 密c3dc 幂c3dd 棉c3de 眠c3df 绵c3e0 冕c3e1 免c3e2 勉c3e3 娩c3e4 缅c3e5 面c3e6 苗c3e7 描c3e8 瞄c3e9 藐c3ea 秒c3eb 渺c3ec 庙c3ed 妙c3ee 蔑c3ef 灭c3f0 民c3f1 抿c3f2 皿c3f3 敏c3f4 悯c3f5 闽c3f6 明c3f7 螟c3f8 鸣c3f9 铭c3fa 名c3fb 命c3fc 谬c3fd 摸c3fe',
  '摹c4a1 蘑c4a2 模c4a3 膜c4a4 磨c4a5 摩c4a6 魔c4a7 抹c4a8 末c4a9 莫c4aa 墨c4ab 默c4ac 沫c4ad 漠c4ae 寞c4af 陌c4b0 谋c4b1 牟c4b2 某c4b3 拇c4b4 牡c4b5 亩c4b6 姆c4b7 母c4b8 墓c4b9 暮c4ba 幕c4bb 募c4bc 慕c4bd 木c4be 目c4bf 睦c4c0 牧c4c1 穆c4c2 拿c4c3 哪c4c4 呐c4c5 钠c4c6 那c4c7 娜c4c8',
  '纳c4c9 氖c4ca 乃c4cb 奶c4cc 耐c4cd 奈c4ce 南c4cf 男c4d0 难c4d1 囊c4d2 挠c4d3 脑c4d4 恼c4d5 闹c4d6 淖c4d7 呢c4d8 馁c4d9 内c4da 嫩c4db 能c4dc 妮c4dd 霓c4de 倪c4df 泥c4e0 尼c4e1 拟c4e2 你c4e3 匿c4e4 腻c4e5 逆c4e6 溺c4e7 蔫c4e8 拈c4e9 年c4ea 碾c4eb 撵c4ec 捻c4ed 念c4ee 娘c4ef 酿c4f0',
  '鸟c4f1 尿c4f2 捏c4f3 聂c4f4 孽c4f5 啮c4f6 镊c4f7 镍c4f8 涅c4f9 您c4fa 柠c4fb 狞c4fc 凝c4fd 宁c4fe 拧c5a1 泞c5a2 牛c5a3 扭c5a4 钮c5a5 纽c5a6 脓c5a7 浓c5a8 农c5a9 弄c5aa 奴c5ab 努c5ac 怒c5ad 女c5ae 暖c5af 虐c5b0 疟c5b1 挪c5b2 懦c5b3 糯c5b4 诺c5b5 哦c5b6 欧c5b7 鸥c5b8 殴c5b9 藕c5ba',
  '呕c5bb 偶c5bc 沤c5bd 啪c5be 趴c5bf 爬c5c0 帕c5c1 怕c5c2 琶c5c3 拍c5c4 排c5c5 牌c5c6 徘c5c7 湃c5c8 派c5c9 攀c5ca 潘c5cb 盘c5cc 磐c5cd 盼c5ce 畔c5cf 判c5d0 叛c5d1 乓c5d2 庞c5d3 旁c5d4 耪c5d5 胖c5d6 抛c5d7 咆c5d8 刨c5d9 炮c5da 袍c5db 跑c5dc 泡c5dd 呸c5de 胚c5df 培c5e0 裴c5e1 赔c5e2',
  '陪c5e3 配c5e4 佩c5e5 沛c5e6 喷c5e7 盆c5e8 砰c5e9 抨c5ea 烹c5eb 澎c5ec 彭c5ed 蓬c5ee 棚c5ef 硼c5f0 篷c5f1 膨c5f2 朋c5f3 鹏c5f4 捧c5f5 碰c5f6 坯c5f7 砒c5f8 霹c5f9 批c5fa 披c5fb 劈c5fc 琵c5fd 毗c5fe 啤c6a1 脾c6a2 疲c6a3 皮c6a4 匹c6a5 痞c6a6 僻c6a7 屁c6a8 譬c6a9 篇c6aa 偏c6ab 片c6ac',
  '骗c6ad 飘c6ae 漂c6af 瓢c6b0 票c6b1 撇c6b2 瞥c6b3 拼c6b4 频c6b5 贫c6b6 品c6b7 聘c6b8 乒c6b9 坪c6ba 苹c6bb 萍c6bc 平c6bd 凭c6be 瓶c6bf 评c6c0 屏c6c1 坡c6c2 泼c6c3 颇c6c4 婆c6c5 破c6c6 魄c6c7 迫c6c8 粕c6c9 剖c6ca 扑c6cb 铺c6cc 仆c6cd 莆c6ce 葡c6cf 菩c6d0 蒲c6d1 埔c6d2 朴c6d3 圃c6d4',
  '普c6d5 浦c6d6 谱c6d7 曝c6d8 瀑c6d9 期c6da 欺c6db 栖c6dc 戚c6dd 妻c6de 七c6df 凄c6e0 漆c6e1 柒c6e2 沏c6e3 其c6e4 棋c6e5 奇c6e6 歧c6e7 畦c6e8 崎c6e9 脐c6ea 齐c6eb 旗c6ec 祈c6ed 祁c6ee 骑c6ef 起c6f0 岂c6f1 乞c6f2 企c6f3 启c6f4 契c6f5 砌c6f6 器c6f7 气c6f8 迄c6f9 弃c6fa 汽c6fb 泣c6fc',
  '讫c6fd 掐c6fe 恰c7a1 洽c7a2 牵c7a3 扦c7a4 钎c7a5 铅c7a6 千c7a7 迁c7a8 签c7a9 仟c7aa 谦c7ab 乾c7ac 黔c7ad 钱c7ae 钳c7af 前c7b0 潜c7b1 遣c7b2 浅c7b3 谴c7b4 堑c7b5 嵌c7b6 欠c7b7 歉c7b8 枪c7b9 呛c7ba 腔c7bb 羌c7bc 墙c7bd 蔷c7be 强c7bf 抢c7c0 橇c7c1 锹c7c2 敲c7c3 悄c7c4 桥c7c5 瞧c7c6',
  '乔c7c7 侨c7c8 巧c7c9 鞘c7ca 撬c7cb 翘c7cc 峭c7cd 俏c7ce 窍c7cf 切c7d0 茄c7d1 且c7d2 怯c7d3 窃c7d4 钦c7d5 侵c7d6 亲c7d7 秦c7d8 琴c7d9 勤c7da 芹c7db 擒c7dc 禽c7dd 寝c7de 沁c7df 青c7e0 轻c7e1 氢c7e2 倾c7e3 卿c7e4 清c7e5 擎c7e6 晴c7e7 氰c7e8 情c7e9 顷c7ea 请c7eb 庆c7ec 琼c7ed 穷c7ee',
  '秋c7ef 丘c7f0 邱c7f1 球c7f2 求c7f3 囚c7f4 酋c7f5 泅c7f6 趋c7f7 区c7f8 蛆c7f9 曲c7fa 躯c7fb 屈c7fc 驱c7fd 渠c7fe 取c8a1 娶c8a2 龋c8a3 趣c8a4 去c8a5 圈c8a6 颧c8a7 权c8a8 醛c8a9 泉c8aa 全c8ab 痊c8ac 拳c8ad 犬c8ae 券c8af 劝c8b0 缺c8b1 炔c8b2 瘸c8b3 却c8b4 鹊c8b5 榷c8b6 确c8b7 雀c8b8',
  '裙c8b9 群c8ba 然c8bb 燃c8bc 冉c8bd 染c8be 瓤c8bf 壤c8c0 攘c8c1 嚷c8c2 让c8c3 饶c8c4 扰c8c5 绕c8c6 惹c8c7 热c8c8 壬c8c9 仁c8ca 人c8cb 忍c8cc 韧c8cd 任c8ce 认c8cf 刃c8d0 妊c8d1 纫c8d2 扔c8d3 仍c8d4 日c8d5 戎c8d6 茸c8d7 蓉c8d8 荣c8d9 融c8da 熔c8db 溶c8dc 容c8dd 绒c8de 冗c8df 揉c8e0',
  '柔c8e1 肉c8e2 茹c8e3 蠕c8e4 儒c8e5 孺c8e6 如c8e7 辱c8e8 乳c8e9 汝c8ea 入c8eb 褥c8ec 软c8ed 阮c8ee 蕊c8ef 瑞c8f0 锐c8f1 闰c8f2 润c8f3 若c8f4 弱c8f5 撒c8f6 洒c8f7 萨c8f8 腮c8f9 鳃c8fa 塞c8fb 赛c8fc 三c8fd 叁c8fe 伞c9a1 散c9a2 桑c9a3 嗓c9a4 丧c9a5 搔c9a6 骚c9a7 扫c9a8 嫂c9a9 瑟c9aa',
  '色c9ab 涩c9ac 森c9ad 僧c9ae 莎c9af 砂c9b0 杀c9b1 刹c9b2 沙c9b3 纱c9b4 傻c9b5 啥c9b6 煞c9b7 筛c9b8 晒c9b9 珊c9ba 苫c9bb 杉c9bc 山c9bd 删c9be 煽c9bf 衫c9c0 闪c9c1 陕c9c2 擅c9c3 赡c9c4 膳c9c5 善c9c6 汕c9c7 扇c9c8 缮c9c9 墒c9ca 伤c9cb 商c9cc 赏c9cd 晌c9ce 上c9cf 尚c9d0 裳c9d1 梢c9d2',
  '捎c9d3 稍c9d4 烧c9d5 芍c9d6 勺c9d7 韶c9d8 少c9d9 哨c9da 邵c9db 绍c9dc 奢c9dd 赊c9de 蛇c9df 舌c9e0 舍c9e1 赦c9e2 摄c9e3 射c9e4 慑c9e5 涉c9e6 社c9e7 设c9e8 砷c9e9 申c9ea 呻c9eb 伸c9ec 身c9ed 深c9ee 娠c9ef 绅c9f0 神c9f1 沈c9f2 审c9f3 婶c9f4 甚c9f5 肾c9f6 慎c9f7 渗c9f8 声c9f9 生c9fa',
  '甥c9fb 牲c9fc 升c9fd 绳c9fe 省caa1 盛caa2 剩caa3 胜caa4 圣caa5 师caa6 失caa7 狮caa8 施caa9 湿caaa 诗caab 尸caac 虱caad 十caae 石caaf 拾cab0 时cab1 什cab2 食cab3 蚀cab4 实cab5 识cab6 史cab7 矢cab8 使cab9 屎caba 驶cabb 始cabc 式cabd 示cabe 士cabf 世cac0 柿cac1 事cac2 拭cac3 誓cac4',
  '逝cac5 势cac6 是cac7 嗜cac8 噬cac9 适caca 仕cacb 侍cacc 释cacd 饰cace 氏cacf 市cad0 恃cad1 室cad2 视cad3 试cad4 收cad5 手cad6 首cad7 守cad8 寿cad9 授cada 售cadb 受cadc 瘦cadd 兽cade 蔬cadf 枢cae0 梳cae1 殊cae2 抒cae3 输cae4 叔cae5 舒cae6 淑cae7 疏cae8 书cae9 赎caea 孰caeb 熟caec',
  '薯caed 暑caee 曙caef 署caf0 蜀caf1 黍caf2 鼠caf3 属caf4 术caf5 述caf6 树caf7 束caf8 戍caf9 竖cafa 墅cafb 庶cafc 数cafd 漱cafe 恕cba1 刷cba2 耍cba3 摔cba4 衰cba5 甩cba6 帅cba7 栓cba8 拴cba9 霜cbaa 双cbab 爽cbac 谁cbad 水cbae 睡cbaf 税cbb0 吮cbb1 瞬cbb2 顺cbb3 舜cbb4 说cbb5 硕cbb6',
  '朔cbb7 烁cbb8 斯cbb9 撕cbba 嘶cbbb 思cbbc 私cbbd 司cbbe 丝cbbf 死cbc0 肆cbc1 寺cbc2 嗣cbc3 四cbc4 伺cbc5 似cbc6 饲cbc7 巳cbc8 松cbc9 耸cbca 怂cbcb 颂cbcc 送cbcd 宋cbce 讼cbcf 诵cbd0 搜cbd1 艘cbd2 擞cbd3 嗽cbd4 苏cbd5 酥cbd6 俗cbd7 素cbd8 速cbd9 粟cbda 僳cbdb 塑cbdc 溯cbdd 宿cbde',
  '诉cbdf 肃cbe0 酸cbe1 蒜cbe2 算cbe3 虽cbe4 隋cbe5 随cbe6 绥cbe7 髓cbe8 碎cbe9 岁cbea 穗cbeb 遂cbec 隧cbed 祟cbee 孙cbef 损cbf0 笋cbf1 蓑cbf2 梭cbf3 唆cbf4 缩cbf5 琐cbf6 索cbf7 锁cbf8 所cbf9 塌cbfa 他cbfb 它cbfc 她cbfd 塔cbfe 獭cca1 挞cca2 蹋cca3 踏cca4 胎cca5 苔cca6 抬cca7 台cca8',
  '泰cca9 酞ccaa 太ccab 态ccac 汰ccad 坍ccae 摊ccaf 贪ccb0 瘫ccb1 滩ccb2 坛ccb3 檀ccb4 痰ccb5 潭ccb6 谭ccb7 谈ccb8 坦ccb9 毯ccba 袒ccbb 碳ccbc 探ccbd 叹ccbe 炭ccbf 汤ccc0 塘ccc1 搪ccc2 堂ccc3 棠ccc4 膛ccc5 唐ccc6 糖ccc7 倘ccc8 躺ccc9 淌ccca 趟cccb 烫cccc 掏cccd 涛ccce 滔cccf 绦ccd0',
  '萄ccd1 桃ccd2 逃ccd3 淘ccd4 陶ccd5 讨ccd6 套ccd7 特ccd8 藤ccd9 腾ccda 疼ccdb 誊ccdc 梯ccdd 剔ccde 踢ccdf 锑cce0 提cce1 题cce2 蹄cce3 啼cce4 体cce5 替cce6 嚏cce7 惕cce8 涕cce9 剃ccea 屉cceb 天ccec 添cced 填ccee 田ccef 甜ccf0 恬ccf1 舔ccf2 腆ccf3 挑ccf4 条ccf5 迢ccf6 眺ccf7 跳ccf8',
  '贴ccf9 铁ccfa 帖ccfb 厅ccfc 听ccfd 烃ccfe 汀cda1 廷cda2 停cda3 亭cda4 庭cda5 挺cda6 艇cda7 通cda8 桐cda9 酮cdaa 瞳cdab 同cdac 铜cdad 彤cdae 童cdaf 桶cdb0 捅cdb1 筒cdb2 统cdb3 痛cdb4 偷cdb5 投cdb6 头cdb7 透cdb8 凸cdb9 秃cdba 突cdbb 图cdbc 徒cdbd 途cdbe 涂cdbf 屠cdc0 土cdc1 吐cdc2',
  '兔cdc3 湍cdc4 团cdc5 推cdc6 颓cdc7 腿cdc8 蜕cdc9 褪cdca 退cdcb 吞cdcc 屯cdcd 臀cdce 拖cdcf 托cdd0 脱cdd1 鸵cdd2 陀cdd3 驮cdd4 驼cdd5 椭cdd6 妥cdd7 拓cdd8 唾cdd9 挖cdda 哇cddb 蛙cddc 洼cddd 娃cdde 瓦cddf 袜cde0 歪cde1 外cde2 豌cde3 弯cde4 湾cde5 玩cde6 顽cde7 丸cde8 烷cde9 完cdea',
  '碗cdeb 挽cdec 晚cded 皖cdee 惋cdef 宛cdf0 婉cdf1 万cdf2 腕cdf3 汪cdf4 王cdf5 亡cdf6 枉cdf7 网cdf8 往cdf9 旺cdfa 望cdfb 忘cdfc 妄cdfd 威cdfe 巍cea1 微cea2 危cea3 韦cea4 违cea5 桅cea6 围cea7 唯cea8 惟cea9 为ceaa 潍ceab 维ceac 苇cead 萎ceae 委ceaf 伟ceb0 伪ceb1 尾ceb2 纬ceb3 未ceb4',
  '蔚ceb5 味ceb6 畏ceb7 胃ceb8 喂ceb9 魏ceba 位cebb 渭cebc 谓cebd 尉cebe 慰cebf 卫cec0 瘟cec1 温cec2 蚊cec3 文cec4 闻cec5 纹cec6 吻cec7 稳cec8 紊cec9 问ceca 嗡cecb 翁cecc 瓮cecd 挝cece 蜗cecf 涡ced0 窝ced1 我ced2 斡ced3 卧ced4 握ced5 沃ced6 巫ced7 呜ced8 钨ced9 乌ceda 污cedb 诬cedc',
  '屋cedd 无cede 芜cedf 梧cee0 吾cee1 吴cee2 毋cee3 武cee4 五cee5 捂cee6 午cee7 舞cee8 伍cee9 侮ceea 坞ceeb 戊ceec 雾ceed 晤ceee 物ceef 勿cef0 务cef1 悟cef2 误cef3 昔cef4 熙cef5 析cef6 西cef7 硒cef8 矽cef9 晰cefa 嘻cefb 吸cefc 锡cefd 牺cefe 稀cfa1 息cfa2 希cfa3 悉cfa4 膝cfa5 夕cfa6',
  '惜cfa7 熄cfa8 烯cfa9 溪cfaa 汐cfab 犀cfac 檄cfad 袭cfae 席cfaf 习cfb0 媳cfb1 喜cfb2 铣cfb3 洗cfb4 系cfb5 隙cfb6 戏cfb7 细cfb8 瞎cfb9 虾cfba 匣cfbb 霞cfbc 辖cfbd 暇cfbe 峡cfbf 侠cfc0 狭cfc1 下cfc2 厦cfc3 夏cfc4 吓cfc5 掀cfc6 锨cfc7 先cfc8 仙cfc9 鲜cfca 纤cfcb 咸cfcc 贤cfcd 衔cfce',
  '舷cfcf 闲cfd0 涎cfd1 弦cfd2 嫌cfd3 显cfd4 险cfd5 现cfd6 献cfd7 县cfd8 腺cfd9 馅cfda 羡cfdb 宪cfdc 陷cfdd 限cfde 线cfdf 相cfe0 厢cfe1 镶cfe2 香cfe3 箱cfe4 襄cfe5 湘cfe6 乡cfe7 翔cfe8 祥cfe9 详cfea 想cfeb 响cfec 享cfed 项cfee 巷cfef 橡cff0 像cff1 向cff2 象cff3 萧cff4 硝cff5 霄cff6',
  '削cff7 哮cff8 嚣cff9 销cffa 消cffb 宵cffc 淆cffd 晓cffe 小d0a1 孝d0a2 校d0a3 肖d0a4 啸d0a5 笑d0a6 效d0a7 楔d0a8 些d0a9 歇d0aa 蝎d0ab 鞋d0ac 协d0ad 挟d0ae 携d0af 邪d0b0 斜d0b1 胁d0b2 谐d0b3 写d0b4 械d0b5 卸d0b6 蟹d0b7 懈d0b8 泄d0b9 泻d0ba 谢d0bb 屑d0bc 薪d0bd 芯d0be 锌d0bf 欣d0c0',
  '辛d0c1 新d0c2 忻d0c3 心d0c4 信d0c5 衅d0c6 星d0c7 腥d0c8 猩d0c9 惺d0ca 兴d0cb 刑d0cc 型d0cd 形d0ce 邢d0cf 行d0d0 醒d0d1 幸d0d2 杏d0d3 性d0d4 姓d0d5 兄d0d6 凶d0d7 胸d0d8 匈d0d9 汹d0da 雄d0db 熊d0dc 休d0dd 修d0de 羞d0df 朽d0e0 嗅d0e1 锈d0e2 秀d0e3 袖d0e4 绣d0e5 墟d0e6 戌d0e7 需d0e8',
  '虚d0e9 嘘d0ea 须d0eb 徐d0ec 许d0ed 蓄d0ee 酗d0ef 叙d0f0 旭d0f1 序d0f2 畜d0f3 恤d0f4 絮d0f5 婿d0f6 绪d0f7 续d0f8 轩d0f9 喧d0fa 宣d0fb 悬d0fc 旋d0fd 玄d0fe 选d1a1 癣d1a2 眩d1a3 绚d1a4 靴d1a5 薛d1a6 学d1a7 穴d1a8 雪d1a9 血d1aa 勋d1ab 熏d1ac 循d1ad 旬d1ae 询d1af 寻d1b0 驯d1b1 巡d1b2',
  '殉d1b3 汛d1b4 训d1b5 讯d1b6 逊d1b7 迅d1b8 压d1b9 押d1ba 鸦d1bb 鸭d1bc 呀d1bd 丫d1be 芽d1bf 牙d1c0 蚜d1c1 崖d1c2 衙d1c3 涯d1c4 雅d1c5 哑d1c6 亚d1c7 讶d1c8 焉d1c9 咽d1ca 阉d1cb 烟d1cc 淹d1cd 盐d1ce 严d1cf 研d1d0 蜒d1d1 岩d1d2 延d1d3 言d1d4 颜d1d5 阎d1d6 炎d1d7 沿d1d8 奄d1d9 掩d1da',
  '眼d1db 衍d1dc 演d1dd 艳d1de 堰d1df 燕d1e0 厌d1e1 砚d1e2 雁d1e3 唁d1e4 彦d1e5 焰d1e6 宴d1e7 谚d1e8 验d1e9 殃d1ea 央d1eb 鸯d1ec 秧d1ed 杨d1ee 扬d1ef 佯d1f0 疡d1f1 羊d1f2 洋d1f3 阳d1f4 氧d1f5 仰d1f6 痒d1f7 养d1f8 样d1f9 漾d1fa 邀d1fb 腰d1fc 妖d1fd 瑶d1fe 摇d2a1 尧d2a2 遥d2a3 窑d2a4',
  '谣d2a5 姚d2a6 咬d2a7 舀d2a8 药d2a9 要d2aa 耀d2ab 椰d2ac 噎d2ad 耶d2ae 爷d2af 野d2b0 冶d2b1 也d2b2 页d2b3 掖d2b4 业d2b5 叶d2b6 曳d2b7 腋d2b8 夜d2b9 液d2ba 一d2bb 壹d2bc 医d2bd 揖d2be 铱d2bf 依d2c0 伊d2c1 衣d2c2 颐d2c3 夷d2c4 遗d2c5 移d2c6 仪d2c7 胰d2c8 疑d2c9 沂d2ca 宜d2cb 姨d2cc',
  '彝d2cd 椅d2ce 蚁d2cf 倚d2d0 已d2d1 乙d2d2 矣d2d3 以d2d4 艺d2d5 抑d2d6 易d2d7 邑d2d8 屹d2d9 亿d2da 役d2db 臆d2dc 逸d2dd 肄d2de 疫d2df 亦d2e0 裔d2e1 意d2e2 毅d2e3 忆d2e4 义d2e5 益d2e6 溢d2e7 诣d2e8 议d2e9 谊d2ea 译d2eb 异d2ec 翼d2ed 翌d2ee 绎d2ef 茵d2f0 荫d2f1 因d2f2 殷d2f3 音d2f4',
  '阴d2f5 姻d2f6 吟d2f7 银d2f8 淫d2f9 寅d2fa 饮d2fb 尹d2fc 引d2fd 隐d2fe 印d3a1 英d3a2 樱d3a3 婴d3a4 鹰d3a5 应d3a6 缨d3a7 莹d3a8 萤d3a9 营d3aa 荧d3ab 蝇d3ac 迎d3ad 赢d3ae 盈d3af 影d3b0 颖d3b1 硬d3b2 映d3b3 哟d3b4 拥d3b5 佣d3b6 臃d3b7 痈d3b8 庸d3b9 雍d3ba 踊d3bb 蛹d3bc 咏d3bd 泳d3be',
  '涌d3bf 永d3c0 恿d3c1 勇d3c2 用d3c3 幽d3c4 优d3c5 悠d3c6 忧d3c7 尤d3c8 由d3c9 邮d3ca 铀d3cb 犹d3cc 油d3cd 游d3ce 酉d3cf 有d3d0 友d3d1 右d3d2 佑d3d3 釉d3d4 诱d3d5 又d3d6 幼d3d7 迂d3d8 淤d3d9 于d3da 盂d3db 榆d3dc 虞d3dd 愚d3de 舆d3df 余d3e0 俞d3e1 逾d3e2 鱼d3e3 愉d3e4 渝d3e5 渔d3e6',
  '隅d3e7 予d3e8 娱d3e9 雨d3ea 与d3eb 屿d3ec 禹d3ed 宇d3ee 语d3ef 羽d3f0 玉d3f1 域d3f2 芋d3f3 郁d3f4 吁d3f5 遇d3f6 喻d3f7 峪d3f8 御d3f9 愈d3fa 欲d3fb 狱d3fc 育d3fd 誉d3fe 浴d4a1 寓d4a2 裕d4a3 预d4a4 豫d4a5 驭d4a6 鸳d4a7 渊d4a8 冤d4a9 元d4aa 垣d4ab 袁d4ac 原d4ad 援d4ae 辕d4af 园d4b0',
  '员d4b1 圆d4b2 猿d4b3 源d4b4 缘d4b5 远d4b6 苑d4b7 愿d4b8 怨d4b9 院d4ba 曰d4bb 约d4bc 越d4bd 跃d4be 钥d4bf 岳d4c0 粤d4c1 月d4c2 悦d4c3 阅d4c4 耘d4c5 云d4c6 郧d4c7 匀d4c8 陨d4c9 允d4ca 运d4cb 蕴d4cc 酝d4cd 晕d4ce 韵d4cf 孕d4d0 匝d4d1 砸d4d2 杂d4d3 栽d4d4 哉d4d5 灾d4d6 宰d4d7 载d4d8',
  '再d4d9 在d4da 咱d4db 攒d4dc 暂d4dd 赞d4de 赃d4df 脏d4e0 葬d4e1 遭d4e2 糟d4e3 凿d4e4 藻d4e5 枣d4e6 早d4e7 澡d4e8 蚤d4e9 躁d4ea 噪d4eb 造d4ec 皂d4ed 灶d4ee 燥d4ef 责d4f0 择d4f1 则d4f2 泽d4f3 贼d4f4 怎d4f5 增d4f6 憎d4f7 曾d4f8 赠d4f9 扎d4fa 喳d4fb 渣d4fc 札d4fd 轧d4fe 铡d5a1 闸d5a2',
  '眨d5a3 栅d5a4 榨d5a5 咋d5a6 乍d5a7 炸d5a8 诈d5a9 摘d5aa 斋d5ab 宅d5ac 窄d5ad 债d5ae 寨d5af 瞻d5b0 毡d5b1 詹d5b2 粘d5b3 沾d5b4 盏d5b5 斩d5b6 辗d5b7 崭d5b8 展d5b9 蘸d5ba 栈d5bb 占d5bc 战d5bd 站d5be 湛d5bf 绽d5c0 樟d5c1 章d5c2 彰d5c3 漳d5c4 张d5c5 掌d5c6 涨d5c7 杖d5c8 丈d5c9 帐d5ca',
  '账d5cb 仗d5cc 胀d5cd 瘴d5ce 障d5cf 招d5d0 昭d5d1 找d5d2 沼d5d3 赵d5d4 照d5d5 罩d5d6 兆d5d7 肇d5d8 召d5d9 遮d5da 折d5db 哲d5dc 蛰d5dd 辙d5de 者d5df 锗d5e0 蔗d5e1 这d5e2 浙d5e3 珍d5e4 斟d5e5 真d5e6 甄d5e7 砧d5e8 臻d5e9 贞d5ea 针d5eb 侦d5ec 枕d5ed 疹d5ee 诊d5ef 震d5f0 振d5f1 镇d5f2',
  '阵d5f3 蒸d5f4 挣d5f5 睁d5f6 征d5f7 狰d5f8 争d5f9 怔d5fa 整d5fb 拯d5fc 正d5fd 政d5fe 帧d6a1 症d6a2 郑d6a3 证d6a4 芝d6a5 枝d6a6 支d6a7 吱d6a8 蜘d6a9 知d6aa 肢d6ab 脂d6ac 汁d6ad 之d6ae 织d6af 职d6b0 直d6b1 植d6b2 殖d6b3 执d6b4 值d6b5 侄d6b6 址d6b7 指d6b8 止d6b9 趾d6ba 只d6bb 旨d6bc',
  '纸d6bd 志d6be 挚d6bf 掷d6c0 至d6c1 致d6c2 置d6c3 帜d6c4 峙d6c5 制d6c6 智d6c7 秩d6c8 稚d6c9 质d6ca 炙d6cb 痔d6cc 滞d6cd 治d6ce 窒d6cf 中d6d0 盅d6d1 忠d6d2 钟d6d3 衷d6d4 终d6d5 种d6d6 肿d6d7 重d6d8 仲d6d9 众d6da 舟d6db 周d6dc 州d6dd 洲d6de 诌d6df 粥d6e0 轴d6e1 肘d6e2 帚d6e3 咒d6e4',
  '皱d6e5 宙d6e6 昼d6e7 骤d6e8 珠d6e9 株d6ea 蛛d6eb 朱d6ec 猪d6ed 诸d6ee 诛d6ef 逐d6f0 竹d6f1 烛d6f2 煮d6f3 拄d6f4 瞩d6f5 嘱d6f6 主d6f7 著d6f8 柱d6f9 助d6fa 蛀d6fb 贮d6fc 铸d6fd 筑d6fe 住d7a1 注d7a2 祝d7a3 驻d7a4 抓d7a5 爪d7a6 拽d7a7 专d7a8 砖d7a9 转d7aa 撰d7ab 赚d7ac 篆d7ad 桩d7ae',
  '庄d7af 装d7b0 妆d7b1 撞d7b2 壮d7b3 状d7b4 椎d7b5 锥d7b6 追d7b7 赘d7b8 坠d7b9 缀d7ba 谆d7bb 准d7bc 捉d7bd 拙d7be 卓d7bf 桌d7c0 琢d7c1 茁d7c2 酌d7c3 啄d7c4 着d7c5 灼d7c6 浊d7c7 兹d7c8 咨d7c9 资d7ca 姿d7cb 滋d7cc 淄d7cd 孜d7ce 紫d7cf 仔d7d0 籽d7d1 滓d7d2 子d7d3 自d7d4 渍d7d5 字d7d6',
  '鬃d7d7 棕d7d8 踪d7d9 宗d7da 综d7db 总d7dc 纵d7dd 邹d7de 走d7df 奏d7e0 揍d7e1 租d7e2 足d7e3 卒d7e4 族d7e5 祖d7e6 诅d7e7 阻d7e8 组d7e9 钻d7ea 纂d7eb 嘴d7ec 醉d7ed 最d7ee 罪d7ef 尊d7f0 遵d7f1 昨d7f2 左d7f3 佐d7f4 柞d7f5 做d7f6 作d7f7 坐d7f8 座d7f9'
].join(' ');
  const GBK_MAP = new Map(), GBK_REV = new Map();
  GBK_ENTRIES.split(/\s+/).forEach(p => {
    if (!p || p.length !== 5) return;
    const ch = p.charAt(0), hex = p.slice(1).toLowerCase();
    if (!GBK_MAP.has(ch)) { GBK_MAP.set(ch, hex); GBK_REV.set(hex, ch); }
  });

  function unicodeEncode(s) {
    let out = '';
    for (const ch of s) {
      const cp = ch.codePointAt(0);
      if (cp > 0xFFFF) {
        const v = cp - 0x10000;
        out += '\\u' + (0xD800 + (v >> 10)).toString(16).padStart(4, '0');
        out += '\\u' + (0xDC00 + (v & 0x3FF)).toString(16).padStart(4, '0');
      } else out += '\\u' + cp.toString(16).padStart(4, '0');
    }
    return out;
  }
  function unicodeDecode(s) {
    const out = s.replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16)));
    return { text: out, bad: (out.match(/\\u/g) || []).length };
  }
  function utf8HexEncode(s) {
    return Array.from(new TextEncoder().encode(s)).map(b => '\\x' + b.toString(16).toUpperCase().padStart(2, '0')).join('');
  }
  function utf8BytesDecode(s) {
    const hex = (s.match(/\\x[0-9a-fA-F]{2}|[0-9a-fA-F]{2}/g) || []).map(x => parseInt(x.slice(-2), 16));
    let out = '', bad = 0, i = 0;
    while (i < hex.length) {
      const b = hex[i];
      if (b < 0x80) { out += String.fromCharCode(b); i++; continue; }
      const len = b >= 0xC2 && b <= 0xDF ? 2 : b >= 0xE0 && b <= 0xEF ? 3 : b >= 0xF0 && b <= 0xF4 ? 4 : 0;
      const part = hex.slice(i + 1, i + len);
      if (!len || part.length !== len - 1 || part.some(x => x < 0x80 || x > 0xBF)) { out += '?'; bad++; i++; continue; }
      let cp = b & (len === 2 ? 0x1F : len === 3 ? 0x0F : 0x07);
      for (let k = 0; k < len - 1; k++) cp = (cp << 6) | (part[k] & 0x3F);
      if ((len === 3 && cp < 0x800) || (len === 4 && cp < 0x10000) || (cp >= 0xD800 && cp <= 0xDFFF) || cp > 0x10FFFF) {
        out += '?'; bad++;
      } else out += String.fromCodePoint(cp);
      i += len;
    }
    return { text: out, bad: bad };
  }
  // RFC 3492 punycode 标签解码（本地实现）
  function punycodeDecodeLabel(str) {
    const prefixed = str.toLowerCase().startsWith('xn--');
    const label = prefixed ? str.slice(4) : str;
    const delim = label.lastIndexOf('-');
    if (delim < 0 && !prefixed) return str;
    const pos = delim < 0 ? 0 : delim;
    const basic = label.slice(0, pos);
    if (!/^[\x21-\x7e]*$/.test(basic)) return str;
    const out = Array.from(basic);
    const digit = code => code >= 48 && code <= 57 ? code - 22 : code >= 65 && code <= 90 ? code - 65 : code >= 97 && code <= 122 ? code - 97 : -1;
    const adapt = (delta, points, first) => {
      delta = first ? Math.floor(delta / 700) : delta >> 1;
      delta += Math.floor(delta / points);
      let k = 0;
      while (delta > 455) { delta = Math.floor(delta / 35); k += 36; }
      return k + Math.floor(36 * delta / (delta + 38));
    };
    let n = 128, i = 0, bias = 72, p = delim < 0 ? 0 : pos + 1;
    while (p < label.length) {
      const oldi = i; let w = 1;
      for (let k = 36; ; k += 36) {
        if (p >= label.length) throw new Error('punycode 标签不完整');
        const d = digit(label.charCodeAt(p++));
        if (d < 0) throw new Error('punycode 标签含非法字符');
        i += d * w;
        const t = k <= bias ? 1 : k >= bias + 26 ? 26 : k - bias;
        if (d < t) break;
        w *= 36 - t;
      }
      bias = adapt(i - oldi, out.length + 1, oldi === 0);
      n += Math.floor(i / (out.length + 1));
      i %= out.length + 1;
      if (n > 0x10FFFF) throw new Error('punycode 码点超出范围');
      out.splice(i, 0, String.fromCodePoint(n));
      i++;
    }
    return out.join('');
  }
  function punycodeDecode(text) {
    const host = String(text).trim().replace(/^[a-z]+:\/\//i, '').split(/[/?#]/)[0];
    return host.split('.').map(l => {
      try { return punycodeDecodeLabel(l); } catch (e) { return l; }
    }).join('.');
  }
  function gbkEncode(text) {
    const out = [], missing = new Set();
    for (const ch of text) {
      const cp = ch.codePointAt(0);
      if (cp < 128) { out.push(cp.toString(16).padStart(2, '0')); continue; }
      const hex = GBK_MAP.get(ch);
      if (hex) out.push(hex);
      else { missing.add(ch); out.push(ch); }
    }
    return { text: out.join(' '), missing: missing.size };
  }
  function gbkDecode(text) {
    const tokens = String(text).replace(/\\x/gi, ' ').replace(/[,;，；]/g, ' ').split(/\s+/).filter(Boolean);
    let out = '', bad = 0;
    tokens.forEach(t => {
      if (/^xn--/i.test(t)) { out += punycodeDecodeLabel(t); return; }
      if (!/^[0-9a-fA-F]+$/.test(t) || t.length % 2 !== 0) { out += t; return; }
      for (let k = 0; k < t.length; k += 2) {
        const four = t.slice(k, k + 4).toLowerCase();
        if (k + 4 <= t.length && GBK_REV.has(four)) { out += GBK_REV.get(four); k += 2; }
        else {
          const b = parseInt(t.slice(k, k + 2), 16);
          if (b >= 0x80) { out += '?'; bad++; }
          else out += String.fromCharCode(b);
        }
      }
    });
    return { text: out, bad: bad };
  }

  T.register({
    id: 'chinese-encode', name: L("中文编码转换","tool.chinese-encode.name"), desc: L("Unicode / UTF-8 / URL / punycode / 有限 GBK","tool.chinese-encode.desc"), icon: '中', tags: ['中文编码', 'gbk', 'unicode', 'punycode', '转义', 'url', '后端', 'chinese', 'encoding'], category: 'backend',
    html: U.work({
      title: L("中文编码转换","tool.chinese-encode.name"), desc: L("中文专属编码转换。GBK 仅覆盖 GB2312 一级常用字子集，非完整 GBK。","tool.chinese-encode.desc2"), badge: L('本地运行 · 不上传','helper.localBadge'),
      bar: '<button class="btn pri" data-a="enc">' + L("编码 →","tool.chinese-encode.bar.enc") + '</button><button class="btn" data-a="dec">' + L("← 解码","tool.chinese-encode.bar.dec") + '</button>' +
        '<button class="btn" data-a="url">' + L("→ URL 编解码","tool.chinese-encode.bar.toUrl") + '</button><button class="btn" data-a="copy">' + L("复制结果","tool.chinese-encode.bar.copy") + '</button><button class="btn danger" data-a="clear">' + L("清空","tool.chinese-encode.bar.clear") + '</button>',
      html: '<div class="row"><div class="field" style="flex:1;min-width:220px"><label>' + L("目标编码","tool.chinese-encode.label.mode") + '</label><select class="inp" id="mode">' +
        option('unicode', L("Unicode 转义（\\uXXXX）","tool.chinese-encode.mode.unicode"), true) + option('utf8hex', L("UTF-8 十六进制（\\xNN）","tool.chinese-encode.mode.utf8hex")) +
        option('url', L("URL 编码（encodeURIComponent）","tool.chinese-encode.mode.url")) + option('punycode', L("punycode 域名（xn--）","tool.chinese-encode.mode.punycode")) +
        option('gbk', L("GBK（有限字库，非完整 GBK）","tool.chinese-encode.mode.gbk")) + '</select></div>' +
        '<div class="field"><label>' + L("方向","tool.chinese-encode.label.dir") + '</label><select class="inp" id="dir">' + option('enc', L("编码","tool.chinese-encode.dir.enc"), true) + option('dec', L("解码","tool.chinese-encode.dir.dec")) + '</select></div></div>' +
        U.panes({ label: 'INPUT', body: U.area('in', L("你好 tyw 😀","tool.chinese-encode.ph.in")) }, { label: 'OUTPUT', body: U.area('out', L("结果…","tool.chinese-encode.ph.out")) }) +
        '<div class="stat" id="st">' + L("就绪 · 文本上限 10KB","tool.chinese-encode.stat.ready") + '</div>' +
        '<p class="hint" id="note">' + L("GBK 采用 GB2312 一级常用字有限字库，未覆盖字原样保留并计数；不是完整 GBK 实现。","tool.chinese-encode.note.short") + '</p>'
    }),
    init(root) {
      const i = root.querySelector('#in'), o = root.querySelector('#out'), st = root.querySelector('#st'), note = root.querySelector('#note');
      const mode = root.querySelector('#mode'), dir = root.querySelector('#dir');
      const notes = {
        unicode: L("Unicode 转义：按 UTF-16 码元输出 \\uXXXX；超过 U+FFFF 的字符拆成代理对，解码时自动还原。","tool.chinese-encode.note.unicode"),
        utf8hex: L("UTF-8 十六进制：TextEncoder 生成字节流，输出 \\xNN；非法字节在解码时逐字节标 ?。","tool.chinese-encode.note.utf8hex"),
        url: L("URL 编码：encodeURIComponent，保留未保留字符；解码失败会就地报错。","tool.chinese-encode.note.url"),
        punycode: L("punycode 域名：编码用浏览器 URL.hostname 原生转换，解码用本地 RFC 3492 实现。","tool.chinese-encode.note.punycode"),
        gbk: L("GBK 有限字库：仅 GB2312 一级常用字 3755 字，未覆盖字原样保留并提示数量；不是完整 GBK 实现。","tool.chinese-encode.note.gbk")
      };
      const refreshNote = () => { note.textContent = notes[mode.value] || ''; };
      const run = (isDecode) => {
        dir.value = isDecode ? 'dec' : 'enc';
        try {
          const text = guardSize(i.value, 10240, L("输入","tool.chinese-encode.common.input"));
          let res, msg = '';
          if (mode.value === 'unicode') {
            if (isDecode) { const r = unicodeDecode(text); res = r.text; msg = r.bad ? ' · ' + r.bad + ' 处 \\u 序列不完整，已原样保留' : ''; }
            else res = unicodeEncode(text);
          } else if (mode.value === 'utf8hex') {
            if (isDecode) { const r = utf8BytesDecode(text); res = r.text; msg = r.bad ? ' · ' + r.bad + L(" 个非法字节已标为 ?","tool.chinese-encode.stat.badBytes") : ''; }
            else res = utf8HexEncode(text);
          } else if (mode.value === 'url') {
            res = isDecode ? decodeURIComponent(text.trim()) : encodeURIComponent(text);
          } else if (mode.value === 'punycode') {
            if (isDecode) res = punycodeDecode(text);
            else {
              let bad = 0;
              res = text.trim().split(/\s+/).filter(Boolean).map(d => {
                try { return new URL('http://' + d).hostname; } catch (e) { bad++; return d; }
              }).join('\n');
              msg = bad ? ' · ' + bad + L(" 个域名无法解析，已原样保留","tool.chinese-encode.stat.badDomain") : '';
            }
          } else if (mode.value === 'gbk') {
            if (isDecode) { const r = gbkDecode(text); res = r.text; msg = r.bad ? ' · ' + r.bad + L(" 个字节不在有限字库中，已标为 ?","tool.chinese-encode.stat.badByteGbk") : ''; }
            else { const r = gbkEncode(text); res = r.text; msg = r.missing ? ' · ' + r.missing + L(" 个字不在有限字库中，已原样保留","tool.chinese-encode.stat.missingChars") : ''; }
          }
          o.value = res;
          setStat(st, (isDecode ? L("解码","tool.chinese-encode.dir.dec") : L("编码","tool.chinese-encode.dir.enc")) + L("完成 · ","tool.chinese-encode.stat.done") + res.length + L(" 字符","tool.chinese-encode.stat.chars") + msg, msg ? 'warn' : 'ok');
        } catch (e) { setStat(st, L("转换失败：","tool.chinese-encode.stat.failPrefix") + e.message + L("；请检查输入格式后重试","tool.chinese-encode.stat.failSuffix"), 'err'); }
      };
      mode.onchange = () => { refreshNote(); setStat(st, L("已切换编码方式，请重新点编码或解码","tool.chinese-encode.stat.switched")); };
      bind(root, a => {
        if (a === 'enc') run(false);
        else if (a === 'dec') run(true);
        else if (a === 'copy') U.copy(o.value);
        else if (a === 'url') {
          const text = o.value && /(?:%[0-9a-fA-F]{2}|\\[uUxX])/.test(o.value) ? o.value : encodeURIComponent(i.value || '');
          T.handoff('chinese-encode', 'url', { text: text });
        } else if (a === 'clear') { i.value = ''; o.value = ''; setStat(st, L("已清空","tool.chinese-encode.stat.cleared")); }
      });
      refreshNote();
      run(false);
    }
  });

  function jsonToXml(data) {
    const valid = n => /^[A-Za-z_][\w.\-]*$/.test(String(n));
    const serialize = (name, val, depth) => {
      const pad = '  '.repeat(depth);
      const tag = valid(name) ? String(name) : 'field';
      const attr = tag === String(name) ? '' : ' name="' + xmlEscape(name) + '"';
      if (Array.isArray(val)) return val.map(v => serialize('item', v, depth)).join('\n');
      if (val === null || val === undefined) return pad + '<' + tag + attr + '/>';
      if (typeof val === 'object') {
        const keys = Object.keys(val);
        if (!keys.length) return pad + '<' + tag + attr + '/>';
        return pad + '<' + tag + attr + '>\n' + keys.map(k => serialize(k, val[k], depth + 1)).join('\n') + '\n' + pad + '</' + tag + '>';
      }
      return pad + '<' + tag + attr + '>' + xmlEscape(val) + '</' + tag + '>';
    };
    let body;
    if (data && !Array.isArray(data) && typeof data === 'object' && Object.keys(data).length === 1) {
      const k = Object.keys(data)[0];
      body = Array.isArray(data[k]) ? serialize('root', data[k], 0) : serialize(k, data[k], 0);
    } else body = serialize('root', data, 0);
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + body;
  }
  function xmlNodeToJson(el) {
    const obj = {};
    const add = (key, val) => {
      if (!Object.prototype.hasOwnProperty.call(obj, key)) obj[key] = val;
      else if (Array.isArray(obj[key])) obj[key].push(val);
      else obj[key] = [obj[key], val];
    };
    Array.from(el.attributes).forEach(a => add(a.name, a.value));
    const kids = Array.from(el.children);
    kids.forEach(k => add(k.tagName, xmlNodeToJson(k)));
    const text = Array.from(el.childNodes).filter(n => n.nodeType === 3).map(n => n.nodeValue).join('').trim();
    if (!kids.length && !el.attributes.length) return text;
    if (text) add('#text', text);
    return obj;
  }
  function parseXml(text) {
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    const err = doc.getElementsByTagName('parsererror')[0];
    if (err) throw new Error(L("XML 解析失败：","tool.json-xml.err.parseFail") + err.textContent.replace(/\s+/g, ' ').slice(0, 140));
    if (Array.from(doc.childNodes).filter(n => n.nodeType === 1).length > 1) throw new Error(L("XML 只能有一个根节点，请包裹到一个根元素中","tool.json-xml.err.multiRoot"));
    if (!doc.documentElement) throw new Error(L("XML 缺少根节点","tool.json-xml.err.noRoot"));
    return doc;
  }
  function xmlToJson(text) {
    const doc = parseXml(text);
    return { [doc.documentElement.tagName]: xmlNodeToJson(doc.documentElement) };
  }
  function xmlPretty(text) {
    const doc = parseXml(text), out = [];
    const walk = (el, depth) => {
      const pad = '  '.repeat(depth);
      const attrs = Array.from(el.attributes).map(a => ' ' + a.name + '="' + xmlEscape(a.value) + '"').join('');
      const kids = Array.from(el.children);
      const text = Array.from(el.childNodes).filter(n => n.nodeType === 3).map(n => n.nodeValue).join('').trim();
      if (!kids.length) { out.push(pad + '<' + el.tagName + attrs + '>' + (text ? xmlEscape(text) : '') + '</' + el.tagName + '>'); return; }
      out.push(pad + '<' + el.tagName + attrs + '>');
      kids.forEach(k => walk(k, depth + 1));
      out.push(pad + '</' + el.tagName + '>');
    };
    walk(doc.documentElement, 0);
    return out.join('\n');
  }

  T.register({
    id: 'json-xml', name: L("JSON ↔ XML","tool.json-xml.name"), desc: L("JSON 与 XML 互转、格式化、字段名兼容处理","tool.json-xml.desc"), icon: '{↔}', tags: ['json', 'xml', '转换', '后端', 'convert'], category: 'backend',
    html: U.work({
      title: L("JSON ↔ XML","tool.json-xml.name"), desc: L("全部在浏览器内解析；XML 属性与子节点统一作为子节点输出。","tool.json-xml.desc2"), badge: L('本地运行 · 不上传','helper.localBadge'),
      bar: '<button class="btn pri" data-a="j2x">JSON → XML</button><button class="btn" data-a="x2j">XML → JSON</button>' +
        '<button class="btn" data-a="fmt">' + L("格式化","tool.json-xml.bar.fmt") + '</button><button class="btn" data-a="ts">' + L("→ TS 类型","tool.json-xml.bar.ts") + '</button>' +
        '<button class="btn" data-a="copy">' + L("复制结果","tool.json-xml.bar.copy") + '</button><button class="btn danger" data-a="clear">' + L("清空","tool.json-xml.bar.clear") + '</button>',
      html: '<div class="row"><div class="field" style="flex:1;min-width:220px"><label>' + L("源格式","tool.json-xml.label.src") + '</label><select class="inp" id="src">' +
        option('json', 'JSON', true) + option('xml', 'XML') + '</select></div></div>' +
        U.panes({ label: 'INPUT', body: U.area('in', '{"user":{"name":"tyw","tags":["dev","go"]}}') }, { label: 'OUTPUT', body: U.area('out', L('结果…','common.result')) }) +
        '<div class="stat" id="st">' + L("就绪 · 上限 200KB","tool.json-xml.stat.ready") + '</div>' +
        '<p class="hint" id="note">' + L("XML → JSON：属性与子节点统一作为子节点；同名冲突合并为数组；重复元素转数组；纯文本节点返回字符串。","tool.json-xml.note.xml") + '</p>'
    }),
    init(root) {
      const i = root.querySelector('#in'), o = root.querySelector('#out'), st = root.querySelector('#st'), src = root.querySelector('#src');
      const note = root.querySelector('#note');
      src.onchange = () => {
        note.textContent = src.value === 'xml'
          ? 'XML → JSON：属性与子节点统一作为子节点；同名冲突合并为数组；重复元素转数组；纯文本节点返回字符串。'
          : L("JSON → XML：数组元素统一包 <item>；非法 XML 字段名替换为 field，原名放入 name 属性；null 输出空元素。","tool.json-xml.note.json");
      };
      const jsonInput = () => {
        try { return JSON.parse(guardSize(i.value, 204800, L("输入","tool.json-xml.common.input"))); }
        catch (e) { throw new Error(L('JSON 解析失败：','tool.json-xml.err.jsonParse') + e.message + L("；请检查引号与逗号","tool.json-xml.err.jsonHint")); }
      };
      const run = (fn, label) => {
        try { o.value = fn(); setStat(st, label + L("完成 · ","tool.json-xml.stat.done") + o.value.length + L(" 字符","tool.json-xml.stat.chars"), 'ok'); }
        catch (e) { setStat(st, label + L("失败：","tool.json-xml.stat.fail") + e.message + L("；上次输出已保留","tool.json-xml.stat.keepLast"), 'err'); }
      };
      bind(root, a => {
        if (a === 'j2x') run(() => jsonToXml(jsonInput()), 'JSON → XML');
        else if (a === 'x2j') run(() => JSON.stringify(xmlToJson(guardSize(i.value, 204800, L("输入","tool.json-xml.common.input"))), null, 2), 'XML → JSON');
        else if (a === 'fmt') run(() => {
          const text = guardSize(i.value, 204800, L("输入","tool.json-xml.common.input")).trim();
          if (text.startsWith('{') || text.startsWith('[')) return JSON.stringify(JSON.parse(text), null, 2);
          if (text.startsWith('<')) return xmlPretty(text);
          throw new Error(L("无法判断源格式，请输入以 { / [ 开头的 JSON 或以 < 开头的 XML","tool.json-xml.err.unknownFormat"));
        }, L("格式化","tool.json-xml.bar.fmt"));
        else if (a === 'ts') {
          try {
            let json = i.value;
            if (!json.trim().startsWith('{') && !json.trim().startsWith('[')) json = JSON.stringify(xmlToJson(guardSize(json, 204800, L("输入","tool.json-xml.common.input"))));
            JSON.parse(json);
            T.handoff('json-xml', 'schema-convert', { json: json });
          } catch (e) { setStat(st, L("无法交接：","tool.json-xml.err.handoff") + e.message + L("；请先转成合法 JSON","tool.json-xml.err.handoffHint"), 'err'); }
        } else if (a === 'copy') U.copy(o.value);
        else if (a === 'clear') { i.value = ''; o.value = ''; setStat(st, L("已清空","tool.json-xml.stat.cleared")); }
      });
      run(() => jsonToXml(jsonInput()), 'JSON → XML');
    }
  });

  const SQL_KEYWORDS = new Set(('SELECT FROM WHERE JOIN GROUP BY ORDER HAVING LIMIT OFFSET ON AND OR UNION ALL DISTINCT AS ASC DESC ' +
    'INSERT UPDATE DELETE SET VALUES INTO CREATE TABLE DROP ALTER VIEW INDEX PRIMARY KEY FOREIGN REFERENCES DEFAULT CONSTRAINT ' +
    'NULL IS NOT IN LIKE ILIKE BETWEEN EXISTS CASE WHEN THEN ELSE END WITH RECURSIVE RETURNING OVER PARTITION BY INTERVAL ' +
    'TRUNCATE REPLACE BEGIN COMMIT ROLLBACK GRANT REVOKE CAST USING NATURAL CROSS INNER LEFT RIGHT FULL OUTER').split(/\s+/));
  const SQL_BREAK = new Set(['SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN', 'CROSS JOIN',
    'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'ON', 'AND', 'OR', 'UNION', 'SET', 'VALUES', 'INSERT INTO', 'RETURNING', 'WHEN', 'ELSE', 'END']);
  function sqlTokenize(sql) {
    const tokens = []; let i = 0, line = 1;
    while (i < sql.length) {
      const c = sql[i];
      if (/\s/.test(c)) { if (c === '\n') line++; i++; continue; }
      if (c === '-' && sql[i + 1] === '-') {
        const l = line; let v = '';
        while (i < sql.length && sql[i] !== '\n') v += sql[i++];
        tokens.push({ type: 'comment', value: v, line: l }); continue;
      }
      if (c === '/' && sql[i + 1] === '*') {
        const l = line; let v = '/*', closed = false; i += 2;
        while (i < sql.length) {
          if (sql[i] === '*' && sql[i + 1] === '/') { v += '*/'; i += 2; closed = true; break; }
          if (sql[i] === '\n') line++;
          v += sql[i++];
        }
        if (!closed) throw new Error('第 ' + l + ' 行：块注释未闭合，请补全 */');
        tokens.push({ type: 'comment', value: v, line: l }); continue;
      }
      if (c === "'" || c === '"' || c === '`') {
        const l = line, q = c; let v = q, closed = false; i++;
        while (i < sql.length) {
          if (sql[i] === q) {
            if (sql[i + 1] === q) { v += q + q; i += 2; continue; }
            v += q; i++; closed = true; break;
          }
          if (sql[i] === '\\' && q !== '`' && i + 1 < sql.length) { v += sql[i] + sql[i + 1]; i += 2; continue; }
          if (sql[i] === '\n') line++;
          v += sql[i++];
        }
        if (!closed) throw new Error('第 ' + l + ' 行：' + q + L(' 字符串未闭合，请补全引号','tool.sql-format.err.unclosedString'));
        tokens.push({ type: 'string', value: v, line: l }); continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        const l = line; let v = '';
        while (i < sql.length && /[\w$]/.test(sql[i])) v += sql[i++];
        tokens.push({ type: 'word', value: v, line: l }); continue;
      }
      if (/[0-9]/.test(c)) {
        const l = line; let v = '';
        while (i < sql.length && /[\d.]/.test(sql[i])) v += sql[i++];
        tokens.push({ type: 'number', value: v, line: l }); continue;
      }
      tokens.push({ type: 'sym', value: c, line }); i++;
    }
    return tokens;
  }
  function combineSql(tokens) {
    const out = [];
    const pairs = [['GROUP', 'BY', 'GROUP BY'], ['ORDER', 'BY', 'ORDER BY'], ['INSERT', 'INTO', 'INSERT INTO'],
      ['LEFT', 'JOIN', 'LEFT JOIN'], ['RIGHT', 'JOIN', 'RIGHT JOIN'], ['INNER', 'JOIN', 'INNER JOIN'],
      ['FULL', 'JOIN', 'FULL JOIN'], ['CROSS', 'JOIN', 'CROSS JOIN'], ['NATURAL', 'JOIN', 'NATURAL JOIN']];
    for (let k = 0; k < tokens.length; k++) {
      const t = tokens[k], n = tokens[k + 1];
      const pair = n && t.type === 'word' && n.type === 'word' &&
        pairs.find(p => t.value.toUpperCase() === p[0] && n.value.toUpperCase() === p[1]);
      if (pair) { out.push({ type: 'word', value: pair[2], line: t.line }); k++; }
      else out.push(t);
    }
    return out;
  }
  const upperKeyword = t => t.type === 'word' && SQL_KEYWORDS.has(t.value.toUpperCase()) ? t.value.toUpperCase() : t.value;
  function sqlFormat(text, width) {
    const tokens = combineSql(sqlTokenize(text));
    const lines = []; let cur = '', depth = 0, keywords = 0;
    const flush = () => { if (cur.trim()) lines.push(cur.trimEnd()); cur = ''; };
    tokens.forEach(t => {
      const val = upperKeyword(t);
      if (t.type === 'word' && SQL_KEYWORDS.has(t.value.toUpperCase())) keywords++;
      if (t.type === 'sym' && t.value === '(') depth++;
      if (t.type === 'sym' && t.value === ')') depth = Math.max(0, depth - 1);
      if (t.type === 'comment') { flush(); lines.push(t.value); return; }
      if (depth === 0 && SQL_BREAK.has(val)) {
        flush();
        cur = (val === 'AND' || val === 'OR' ? ' '.repeat(width) : '') + val;
        return;
      }
      if (!cur) cur = val;
      else if (/^[),;]$/.test(val) || /[.(]$/.test(cur.slice(-1))) cur += val;
      else cur += ' ' + val;
    });
    flush();
    return { text: lines.join('\n'), keywords: keywords };
  }
  function sqlCompress(text) {
    const tokens = combineSql(sqlTokenize(text));
    let out = '', keywords = 0;
    tokens.forEach(t => {
      let val = upperKeyword(t);
      if (t.type === 'word' && SQL_KEYWORDS.has(t.value.toUpperCase())) keywords++;
      if (t.type === 'comment' && val.startsWith('--')) val = '/*' + val.slice(2) + '*/';
      if (!out) out = val;
      else if (/^[),;]$/.test(val) || /[.(]$/.test(out.slice(-1))) out += val;
      else out += ' ' + val;
    });
    return { text: out, keywords: keywords };
  }

  T.register({
    id: 'sql-format', name: L("SQL 格式化 / 压缩","tool.sql-format.name"), desc: L("关键字大写、按子句断行、字符串与注释保护","tool.sql-format.desc"), icon: 'SQL', tags: ['sql格式化', 'sqlformat', 'sql', '格式化', '后端', 'format', 'pretty'], category: 'backend',
    html: U.work({
      title: L("SQL 格式化 / 压缩","tool.sql-format.name"), desc: L("词法扫描保护字符串与注释，只处理裸词；非完整 AST 格式化。","tool.sql-format.desc2"), badge: L('本地运行 · 不上传','helper.localBadge'),
      bar: '<button class="btn pri" data-a="fmt">' + L("格式化","tool.sql-format.bar.fmt") + '</button><button class="btn" data-a="min">' + L("压缩","tool.sql-format.bar.min") + '</button>' +
        '<button class="btn" data-a="copy">' + L("复制结果","tool.sql-format.bar.copy") + '</button><button class="btn danger" data-a="clear">' + L("清空","tool.sql-format.bar.clear") + '</button>',
      html: '<div class="row"><div class="field"><label>' + L("方言","tool.sql-format.label.dialect") + '</label><select class="inp" id="dialect">' +
        option('common', L("通用","tool.sql-format.opt.common"), true) + option('mysql', 'MySQL') + option('pg', 'PostgreSQL') + '</select></div>' +
        '<div class="field"><label>' + L("缩进宽度","tool.sql-format.label.width") + '</label><select class="inp" id="width">' + option('2', L("2 空格","tool.sql-format.opt.2"), true) + option('4', L("4 空格","tool.sql-format.opt.4")) + '</select></div></div>' +
        U.panes({ label: 'INPUT', body: U.area('in', 'select id,name from users where active=1 and age>18 order by id desc;') }, { label: 'OUTPUT', body: U.area('out', L("结果…","tool.sql-format.ph.out")) }) +
        '<div class="stat" id="st">' + L("就绪 · 上限 200KB","tool.sql-format.stat.ready") + '</div>' +
        '<p class="hint">' + L("说明：仅基于子句断行，不解析括号嵌套层级，非完整 AST 格式化；请人工核对复杂 SQL。","tool.sql-format.hint") + '</p>'
    }),
    init(root) {
      const i = root.querySelector('#in'), o = root.querySelector('#out'), st = root.querySelector('#st');
      const width = () => Number(root.querySelector('#width').value) || 2;
      const run = (compress) => {
        try {
          const text = guardSize(i.value, 204800, L("输入","tool.json-xml.common.input"));
          if (!text.trim()) throw new Error(L("输入为空，请粘贴 SQL 后再操作","tool.sql-format.err.empty"));
          const r = compress ? sqlCompress(text) : sqlFormat(text, width());
          o.value = r.text;
          setStat(st, (compress ? L("压缩","tool.sql-format.act.min") : '格式化') + L("完成 · 关键字 ","tool.sql-format.stat.done") + r.keywords + L(" 个 · 行数 ","tool.sql-format.stat.count") + o.value.split('\n').length +
            L(" · 非完整 AST 格式化","tool.sql-format.stat.ast"), 'ok');
        } catch (e) { setStat(st, e.message + L("；请修正后重试","tool.sql-format.stat.retry"), 'err'); }
      };
      bind(root, a => {
        if (a === 'fmt') run(false);
        else if (a === 'min') run(true);
        else if (a === 'copy') U.copy(o.value);
        else if (a === 'clear') { i.value = ''; o.value = ''; setStat(st, L("已清空","tool.sql-format.stat.cleared")); }
      });
      run(false);
    }
  });

  const CTRL_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;
  function ctrlCount(s) { return (String(s).match(CTRL_RE) || []).length; }
  function ctrlEscape(s) { return String(s).replace(CTRL_RE, c => '\\x' + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')); }
  function doEscape(text, mode) {
    const n = ctrlCount(text);
    if (mode === 'sql') return { text: ctrlEscape(text).replace(/'/g, "''"), controls: n };
    if (mode === 'shell') return { text: "'" + ctrlEscape(text).split("'").join("'\\''") + "'", controls: n };
    return { text: JSON.stringify(text).slice(1, -1), controls: n };
  }
  function doUnescape(text, mode) {
    if (mode === 'sql') return { text: text.split("''").join("'"), heuristic: true };
    if (mode === 'shell') {
      let s = text.trim();
      if (s.charAt(0) === "'" && s.charAt(s.length - 1) === "'") s = s.slice(1, -1);
      return { text: s.split("'\\''").join("'"), heuristic: true };
    }
    try { return { text: JSON.parse('"' + text + '"'), heuristic: false }; }
    catch (e) {
      return { text: text.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\r/g, '\r').replace(/\\"/g, '"').replace(/\\\\/g, '\\'), heuristic: true };
    }
  }

  T.register({
    id: 'text-escape', name: L("文本转义三合一","tool.text-escape.name"), desc: L("SQL / Shell / JSON 行内字符串转义与反转义","tool.text-escape.desc"), icon: '\\', tags: ['转义', 'shell转义', 'sql转义', 'json转义', '后端', 'escape'], category: 'backend',
    html: U.work({
      title: L("文本转义三合一","tool.text-escape.name"), desc: L("按目标场景转义行内字符串；反转义是启发式，请人工确认。","tool.text-escape.desc2"), badge: L('本地运行 · 不上传','helper.localBadge'),
      bar: '<button class="btn pri" data-a="esc">' + L("转义 →","tool.text-escape.bar.esc") + '</button><button class="btn" data-a="unesc">← ' + L("反转义","tool.text-escape.act.unesc") + '</button>' +
        '<button class="btn" data-a="copy">' + L("复制结果","tool.text-escape.bar.copy") + '</button><button class="btn danger" data-a="clear">' + L("清空","tool.text-escape.bar.clear") + '</button>',
      html: '<div class="row"><div class="field" style="flex:1;min-width:240px"><label>' + L("目标场景","tool.text-escape.label.mode") + '</label><select class="inp" id="mode">' +
        option('sql', L("SQL 字符串（' → ''）","tool.text-escape.opt.sql"), true) + option('shell', L("Shell 单引号（'\\''）","tool.text-escape.opt.shell")) + option('json', L("JSON 字符串（JSON.stringify）","tool.text-escape.opt.json")) + '</select></div></div>' +
        U.panes({ label: 'INPUT', body: U.area('in', "O'Brien \\ path / 中文") }, { label: 'OUTPUT', body: U.area('out', L("结果…","tool.text-escape.ph.out")) }) +
        '<div class="stat" id="st">' + L("就绪 · 上限 100KB","tool.text-escape.stat.ready") + '</div>' +
        '<p class="hint" id="note">' + L("SQL：单引号翻倍；Shell：单引号包裹；JSON：JSON.stringify 去掉外层引号。","tool.text-escape.note.short") + '</p>'
    }),
    init(root) {
      const i = root.querySelector('#in'), o = root.querySelector('#out'), st = root.querySelector('#st'), mode = root.querySelector('#mode'), note = root.querySelector('#note');
      const notes = {
        sql: L("SQL：单引号翻倍（' → ''）；换行与制表符保留，NUL 等控制字符转写为 \\xNN 文本。","tool.text-escape.note.sql"),
        shell: L("Shell：单引号包裹，内部单引号写成 '\\''；控制字符转写为 \\xNN 文本（Shell 不会还原为真实控制字符，请人工确认）。","tool.text-escape.note.shell"),
        json: L('JSON：JSON.stringify(s).slice(1,-1)，控制字符由 JSON 标准转义（如 \\u0000、\\n）。',"tool.text-escape.note.json")
      };
      mode.onchange = () => { note.textContent = notes[mode.value]; };
      const run = (un) => {
        try {
          const text = guardSize(i.value, 102400, L("输入","tool.json-xml.common.input"));
          if (!text && !un) throw new Error(L("输入为空，请输入待转义文本","tool.text-escape.err.empty"));
          const r = un ? doUnescape(text, mode.value) : doEscape(text, mode.value);
          o.value = r.text;
          const extra = !un && r.controls ? ' · ' + r.controls + ' L("个控制字符已逐字转义","tool.text-escape.stat.controls")' : '';
          setStat(st, (un ? L("反转义","tool.text-escape.act.unesc") : '转义') + L("完成 · ","tool.text-escape.stat.done") + mode.value + L(" 场景","tool.text-escape.stat.context") + extra +
            (un && r.heuristic ? ' · L("反转义","tool.text-escape.act.unesc")为启发式，请人工确认' : ''), un && r.heuristic ? 'warn' : 'ok');
        } catch (e) { setStat(st, L("处理失败：","tool.text-escape.err.fail") + e.message + L("；请检查输入后重试","tool.text-escape.err.retry"), 'err'); }
      };
      bind(root, a => {
        if (a === 'esc') run(false);
        else if (a === 'unesc') run(true);
        else if (a === 'copy') U.copy(o.value);
        else if (a === 'clear') { i.value = ''; o.value = ''; setStat(st, L("已清空","tool.text-escape.stat.cleared")); }
      });
      note.textContent = notes[mode.value];
      run(false);
    }
  });

  function parseStructs(text) {
    const structs = {}, errors = [];
    const lines = text.split(/\r?\n/);
    let current = null;
    lines.forEach((raw, idx) => {
      const line = raw.replace(/\s+$/, '');
      const open = line.match(/^\s*type\s+(\w+)\s+struct\s*\{\s*$/);
      if (open) { current = { name: open[1], fields: [] }; structs[current.name] = current.fields; return; }
      if (current && /^\s*\}/.test(line)) { current = null; return; }
      if (!current) return;
      const clean = line.replace(/\/\/.*$/, '').trim();
      if (!clean || clean.startsWith('/*') || clean.startsWith('*')) return;
      const m = clean.match(/^([A-Za-z_]\w*)\s+([A-Za-z_][\w.\[\]*]*)(.*)$/);
      if (!m) { errors.push('第 ' + (idx + 1) + ' 行：无法识别字段声明，已跳过'); return; }
      const tag = (m[3].match(/json:"([^",]*)"/) || [])[1];
      current.fields.push({ name: m[1], type: m[2], tag: tag });
    });
    if (!Object.keys(structs).length) errors.unshift('未找到 type Xxx struct { ... } 声明，请检查代码格式');
    return { structs: structs, errors: errors };
  }
  function structSample(type, structs, depth, flag) {
    const t = type.replace(/^\*/, '');
    if (t.startsWith('[]')) return [];
    if (t.startsWith('map[')) return {};
    if (t === 'string' || t === 'time.Time') return t === 'string' ? '示例' : '2026-01-01T00:00:00Z';
    if (/^(int|int8|int16|int32|int64|uint|uint8|uint16|uint32|uint64|float32|float64|byte|rune)$/.test(t)) return 0;
    if (t === 'bool') return false;
    if (/^(interface\{\}|any)$/.test(t)) return null;
    if (structs[t] && depth < 1) {
      flag.nested = true;
      const obj = {};
      structs[t].forEach(f => {
        const key = f.tag && f.tag !== '-' ? f.tag : f.name.charAt(0).toLowerCase() + f.name.slice(1);
        if (f.tag === '-') return;
        obj[key] = structSample(f.type, structs, depth + 1, flag);
      });
      return obj;
    }
    flag.nested = true;
    return '嵌套类型请手动补充';
  }
  function structToJson(text) {
    const p = parseStructs(text);
    const rootName = Object.keys(p.structs)[0] || 'root';
    const flag = { nested: false };
    const data = {};
    p.structs[rootName].forEach(f => {
      if (f.tag === '-') return;
      const key = f.tag && f.tag !== '-' ? f.tag : f.name.charAt(0).toLowerCase() + f.name.slice(1);
      data[key] = structSample(f.type, p.structs, 0, flag);
    });
    return { text: JSON.stringify(data, null, 2), errors: p.errors, nested: flag.nested };
  }
  function toPascal(key) {
    const parts = String(key).split(/[^A-Za-z0-9]+/).filter(Boolean).map(p => p.charAt(0).toUpperCase() + p.slice(1));
    let name = parts.join('') || 'Field';
    if (/^\d/.test(name)) name = 'Field' + name;
    return name;
  }
  function jsonToStruct(value, depth, flag) {
    if (value === null) return 'interface{}';
    if (Array.isArray(value)) return '[]' + (value.length ? jsonToStruct(value[0], depth, flag) : 'interface{}');
    if (typeof value === 'object') {
      if (depth >= 1) { flag.nested = true; return 'map[string]interface{}'; }
      const fields = Object.keys(value).map(k => '  ' + toPascal(k) + ' ' + jsonToStruct(value[k], depth + 1, flag) +
        ' `json:"' + String(k).replace(/"/g, '\\"') + '"`');
      return 'struct {\n' + fields.join('\n') + '\n}';
    }
    if (typeof value === 'string') return 'string';
    if (typeof value === 'boolean') return 'bool';
    return Number.isInteger(value) ? 'int' : 'float64';
  }

  T.register({
    id: 'go-struct', name: L("Go struct ↔ JSON 标签","tool.go-struct.name"), desc: L("struct 生成示例 JSON，JSON 反推 struct 与 tag","tool.go-struct.desc"), icon: '{}', tags: ['go', 'struct', 'golang', 'json tag', '后端', 'golang struct'], category: 'backend',
    html: U.work({
      title: L("Go struct ↔ JSON 标签","tool.go-struct.name"), desc: L("正则提取字段与 json tag；嵌套类型只处理一层。","tool.go-struct.desc2"), badge: L('本地运行 · 不上传','helper.localBadge'),
      bar: '<button class="btn pri" data-a="run">' + L("转换","tool.go-struct.bar.run") + '</button><button class="btn" data-a="ts">' + L("→ TS 类型","tool.go-struct.bar.ts") + '</button>' +
        '<button class="btn" data-a="copy">' + L("复制结果","tool.go-struct.bar.copy") + '</button><button class="btn danger" data-a="clear">' + L("清空","tool.go-struct.bar.clear") + '</button>',
      html: '<div class="row"><div class="field" style="flex:1;min-width:220px"><label>' + L("模式","tool.go-struct.label.mode") + '</label><select class="inp" id="mode">' +
        option('s2j', L("Struct → JSON 示例","tool.go-struct.opt.s2j"), true) + option('j2s', L("JSON → Struct","tool.go-struct.opt.j2s")) + '</select></div></div>' +
        U.panes({ label: 'INPUT', body: U.area('in', 'type User struct {\n  ID int `json:"id"`\n  Name string `json:"name,omitempty"`\n  Tags []string `json:"tags"`\n}') }, { label: 'OUTPUT', body: U.area('out', L("结果…","tool.go-struct.ph.out")) }) +
        '<div class="stat" id="st">' + L("就绪 · 上限 200KB","tool.go-struct.stat.ready") + '</div>' +
        '<p class="hint">' + L("嵌套 struct 只展开一层并提示「嵌套类型请手动补充」；非法字段逐行报错并跳过，不整段失败。","tool.go-struct.hint") + '</p>'
    }),
    init(root) {
      const i = root.querySelector('#in'), o = root.querySelector('#out'), st = root.querySelector('#st'), mode = root.querySelector('#mode');
      const run = () => {
        try {
          const text = guardSize(i.value, 204800, L("输入","tool.json-xml.common.input"));
          if (!text.trim()) throw new Error(L("输入为空，请粘贴 struct 代码或 JSON","tool.go-struct.err.empty"));
          if (mode.value === 's2j') {
            const r = structToJson(text);
            o.value = r.text;
            const msg = L("已提取字段 · ","tool.go-struct.stat.fields") + r.errors.length + L(" 处问题","tool.go-struct.stat.issues") + (r.nested ? L(" · 嵌套类型请手动补充","tool.go-struct.stat.nested") : '');
            setStat(st, msg, r.errors.length ? 'warn' : r.nested ? 'warn' : 'ok');
            if (r.errors.length) U.notify(r.errors.slice(0, 3).join('；'), 'warn');
          } else {
            let data;
            try { data = JSON.parse(text); } catch (e) { throw new Error(L("JSON 解析失败：","tool.go-struct.err.jsonParse") + e.message + L("；请检查输入","tool.go-struct.err.jsonHint")); }
            if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(L("顶层需为 JSON 对象，当前不是；请改为 {...}","tool.go-struct.err.notObject"));
            const flag = { nested: false };
            const lines = Object.keys(data).map(k => toPascal(k) + ' ' + jsonToStruct(data[k], 0, flag) + ' `json:"' + k.replace(/"/g, '\\"') + '"`');
            o.value = 'type Root struct {\n' + lines.map(l => '  ' + l).join('\n') + '\n}';
            setStat(st, L("已生成 ","tool.go-struct.stat.generated") + lines.length + L(" 个字段","tool.go-struct.stat.fieldCount") + (flag.nested ? L(" · 嵌套只处理一层，请手动补充更深层类型","tool.go-struct.stat.deep") : ''), flag.nested ? 'warn' : 'ok');
          }
        } catch (e) { setStat(st, e.message + L("；请修正后重试","tool.go-struct.stat.retry"), 'err'); }
      };
      mode.onchange = run;
      bind(root, a => {
        if (a === 'run') run();
        else if (a === 'copy') U.copy(o.value);
        else if (a === 'ts') {
          try {
            let json = i.value;
            if (mode.value === 's2j') json = o.value || structToJson(i.value).text;
            JSON.parse(json);
            T.handoff('go-struct', 'schema-convert', { json: json, target: 'ts' });
          } catch (e) { setStat(st, L("无法交接：","tool.go-struct.err.handoff") + e.message + L("；请先生成合法 JSON","tool.go-struct.err.handoffHint"), 'err'); }
        } else if (a === 'clear') { i.value = ''; o.value = ''; setStat(st, L("已清空","tool.go-struct.stat.cleared")); }
      });
      run();
    }
  });

  const HEAD_RE = /^(?:Exception in thread\s+"[^"]*"\s+)?([\w.$]+(?:Exception|Error)):\s*(.*)$/;
  function sanitizeStack(s) {
    return String(s)
      .replace(/Bearer\s+\S+/gi, 'Bearer ***')
      .replace(/(password|passwd|pwd|token|secret)\s*[=:]\s*\S+/gi, '$1=***');
  }
  function parseStack(text, chain, doSanitize) {
    const rawLines = String(text).split(/\r?\n/);
    let truncated = 0;
    if (rawLines.length > 5000) { truncated = rawLines.length - 5000; rawLines.length = 5000; }
    const list = []; let cur = null;
    rawLines.forEach((line0, idx) => {
      const line = line0.replace(/\s+$/, '');
      let m = line.match(HEAD_RE);
      let caused = false;
      if (!m && chain) {
        const c = line.match(/^\s*Caused by:\s*(.*)$/);
        if (c) { m = c[1].match(HEAD_RE); caused = true; }
      }
      if (m) { cur = { type: m[1], msg: m[2], frames: [], line: idx + 1, caused: caused }; list.push(cur); return; }
      const f = line.match(/^\s*at\s+(.+?)\(([^()]*?)(?::(\d+))?\)\s*$/);
      if (f && cur) cur.frames.push({ method: f[1], file: f[2], line: f[3] || '—' });
    });
    const clean = doSanitize ? sanitizeStack : (s => s);
    list.forEach(e => { e.msg = clean(e.msg); });
    return { list: list, truncated: truncated, totalLines: Math.min(rawLines.length, 5000) };
  }

  T.register({
    id: 'java-stack', name: L("Java 异常堆栈解析","tool.java-stack.name"), desc: L("异常链 / 首帧定位 / 敏感信息脱敏 / 排查 Prompt","tool.java-stack.desc"), icon: 'EX', tags: ['堆栈', '异常', 'exception', 'java', '后端', 'stacktrace', 'error'], category: 'backend',
    html: U.work({
      title: L("Java 异常堆栈解析","tool.java-stack.name"), desc: L("本地正则解析，不上传日志；生成的 Prompt 可交给 Prompt 构造器。","tool.java-stack.desc2"), badge: L('本地运行 · 不上传','helper.localBadge'),
      bar: '<button class="btn pri" data-a="run">' + L("解析","tool.java-stack.bar.run") + '</button><button class="btn" data-a="copy">' + L("复制摘要","tool.java-stack.bar.copy") + '</button>' +
        '<button class="btn" data-a="prompt">' + L("生成排查 Prompt","tool.java-stack.bar.prompt") + '</button><button class="btn danger" data-a="clear">' + L("清空","tool.java-stack.bar.clear") + '</button>',
      html: '<div class="row"><label class="chk"><input type="checkbox" id="chain" checked> ' + L("提取 Caused by 链","tool.java-stack.opt.chain") + '</label>' +
        '<label class="chk"><input type="checkbox" id="mask" checked> ' + L("脱敏 Bearer / password / token","tool.java-stack.opt.mask") + '</label></div>' +
        U.panes({ label: L("INPUT · 堆栈","tool.java-stack.hd.input"), body: U.area('in', 'java.lang.IllegalStateException: 订单状态异常\n  at com.tyw.OrderService.pay(OrderService.java:88)\nCaused by: java.lang.NullPointerException: password=123456\n  at com.tyw.OrderDao.load(OrderDao.java:42)') },
          { label: L("SUMMARY · 根因链","tool.java-stack.hd.summary"), body: U.area('out', L("解析结果…","tool.java-stack.ph.out")) }) +
        '<div class="pane" style="margin-top:18px"><div class="pane-hd">EXCEPTION TABLE</div><div class="pane-bd" id="tbl"><p class="hint">' + L("等待解析…","tool.java-stack.table.empty") + '</p></div></div>' +
        '<div class="pane" style="margin-top:18px"><div class="pane-hd">PROMPT</div><div class="pane-bd">' + U.area('prompt', L("点「生成排查 Prompt」后在此显示","tool.java-stack.ph.prompt")) + '</div></div>' +
        '<div class="stat" id="st">' + L('就绪 · 上限 5000 行','tool.java-stack.stat.ready') + '</div>'
    }),
    init(root) {
      const i = root.querySelector('#in'), o = root.querySelector('#out'), tbl = root.querySelector('#tbl'), pr = root.querySelector('#prompt'), st = root.querySelector('#st');
      let parsed = null;
      const run = () => {
        try {
          const text = i.value;
          if (!text.trim()) throw new Error(L("输入为空，请粘贴 Java 异常堆栈","tool.java-stack.err.empty"));
          parsed = parseStack(text, root.querySelector('#chain').checked, root.querySelector('#mask').checked);
          if (!parsed.list.length) {
            o.value = text;
            tbl.replaceChildren(U.dom('p', 'hint', L("未识别到 Java 异常格式，输入已原样保留","tool.java-stack.stat.unknown")));
            setStat(st, '未识别到 Java 异常格式，已原样保留；请确认粘贴的是 Java 堆栈', 'warn');
            return;
          }
          const rows = [];
          parsed.list.slice(0, 60).forEach((e, k) => {
            const first = e.frames[0];
            rows.push([k === 0 ? L("顶层异常","tool.java-stack.chain.top") : L("原因 ","tool.java-stack.chain.cause") + k, e.type, e.msg, first ? first.method : '—', first ? first.file + ':' + first.line : '—']);
          });
          tbl.replaceChildren(U.ui.table([L("层级","tool.java-stack.table.level"), L("异常类","tool.java-stack.table.type"), L("消息","tool.java-stack.table.msg"), L("首帧","tool.java-stack.table.frame"), L("文件:行号","tool.java-stack.table.file")], rows));
          o.value = parsed.list.map((e, k) => (k === 0 ? L("顶层异常","tool.java-stack.chain.top") : L("原因 ","tool.java-stack.chain.cause") + k) + '：' + e.type + ': ' + e.msg +
            (e.frames[0] ? '\n  首帧：' + e.frames[0].method + ' (' + e.frames[0].file + ':' + e.frames[0].line + ')' : '')).join('\n');
          let msg = L("共 ","tool.java-stack.stat.count") + parsed.list.length + L(" 层异常 · ","tool.java-stack.stat.exceptions") + parsed.totalLines + L(" 行","tool.java-stack.stat.lines") + (parsed.list.length > 60 ? L(' · 表格仅显示前 60 行','tool.java-stack.stat.tableLimit') : '');
          if (parsed.truncated) msg += L(' · 已截断到 5000 行，尾部 ','tool.java-stack.stat.truncated') + parsed.truncated + L(' 行未处理','tool.java-stack.stat.tail');
          if (root.querySelector('#mask').checked) msg += L(" · 已脱敏 Bearer / password / token","tool.java-stack.stat.masked");
          setStat(st, msg, parsed.truncated ? 'warn' : 'ok');
        } catch (e) { setStat(st, L("解析失败：","tool.java-stack.err.fail") + e.message + L("；请修正输入后重试","tool.java-stack.err.retry"), 'err'); }
      };
      bind(root, a => {
        if (a === 'run') run();
        else if (a === 'copy') U.copy(o.value);
        else if (a === 'prompt') {
          if (!parsed) run();
          const body = o.value || i.value;
          pr.value = L("你是资深后端排障专家。请基于以下 Java 异常堆栈：\\n","tool.java-stack.prompt.head") +
            L("1. 指出最可能的直接原因与根因；\\n2. 列出最小验证步骤；\\n3. 给出修复思路与回归检查点。\\n","tool.java-stack.prompt.tasks") +
            L("只做静态分析，不要执行任何命令。日志已本地脱敏，请勿在回答中还原敏感值。\\n\\n## 堆栈\\n","tool.java-stack.prompt.rules") + body;
          setStat(st, L("排查 Prompt 已生成，正在交接给 Prompt 构造器","tool.java-stack.stat.handoff"), 'ok');
          T.handoff('java-stack', 'prompt-forge', { text: pr.value, mode: 'sanitize' });
        } else if (a === 'clear') {
          i.value = ''; o.value = ''; pr.value = ''; parsed = null;
          tbl.replaceChildren(U.dom('p', 'hint', L("等待解析…","tool.java-stack.table.empty")));
          setStat(st, L("已清空","tool.java-stack.stat.cleared"));
        }
      });
      root.querySelector('#chain').onchange = run;
      root.querySelector('#mask').onchange = run;
    }
  });

  const MIME_ROWS = [
    ['json', 'application/json', 'application'], ['jsonl', 'application/x-ndjson', 'application'], ['xml', 'application/xml', 'application'],
    ['pdf', 'application/pdf', 'application'], ['zip', 'application/zip', 'application'], ['gz', 'application/gzip', 'application'],
    ['tar', 'application/x-tar', 'application'], ['7z', 'application/x-7z-compressed', 'application'], ['rar', 'application/vnd.rar', 'application'],
    ['octet-stream', 'application/octet-stream', 'application'], ['js', 'application/javascript', 'application'], ['mjs', 'application/javascript', 'application'],
    ['wasm', 'application/wasm', 'application'], ['sql', 'application/sql', 'application'], ['sqlite', 'application/vnd.sqlite3', 'application'],
    ['doc', 'application/msword', 'application'], ['docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application'],
    ['xls', 'application/vnd.ms-excel', 'application'], ['xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application'],
    ['ppt', 'application/vnd.ms-powerpoint', 'application'], ['pptx', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application'],
    ['odt', 'application/vnd.oasis.opendocument.text', 'application'], ['ods', 'application/vnd.oasis.opendocument.spreadsheet', 'application'],
    ['epub', 'application/epub+zip', 'application'], ['apk', 'application/vnd.android.package-archive', 'application'],
    ['jar', 'application/java-archive', 'application'], ['class', 'application/java-vm', 'application'],
    ['exe', 'application/vnd.microsoft.portable-executable', 'application'], ['dll', 'application/vnd.microsoft.portable-executable', 'application'],
    ['deb', 'application/vnd.debian.binary-package', 'application'], ['rpm', 'application/x-rpm', 'application'],
    ['dmg', 'application/x-apple-diskimage', 'application'], ['iso', 'application/x-iso9660-image', 'application'],
    ['eml', 'message/rfc822', 'application'], ['msg', 'application/vnd.ms-outlook', 'application'],
    ['vcf', 'text/vcard', 'application'], ['ics', 'text/calendar', 'application'], ['geojson', 'application/geo+json', 'application'],
    ['graphql', 'application/graphql', 'application'], ['protobuf', 'application/x-protobuf', 'application'], ['proto', 'text/x-proto', 'application'],
    ['txt', 'text/plain', 'text'], ['html', 'text/html', 'text'], ['htm', 'text/html', 'text'], ['css', 'text/css', 'text'],
    ['csv', 'text/csv', 'text'], ['tsv', 'text/tab-separated-values', 'text'], ['md', 'text/markdown', 'text'], ['markdown', 'text/markdown', 'text'],
    ['yaml', 'text/yaml', 'text'], ['yml', 'text/yaml', 'text'], ['log', 'text/plain', 'text'], ['ini', 'text/plain', 'text'],
    ['conf', 'text/plain', 'text'], ['sh', 'text/x-shellscript', 'text'], ['go', 'text/x-go', 'text'], ['java', 'text/x-java-source', 'text'],
    ['py', 'text/x-python', 'text'], ['c', 'text/x-c', 'text'], ['cpp', 'text/x-c++src', 'text'], ['h', 'text/x-c', 'text'],
    ['rtf', 'text/rtf', 'text'], ['srt', 'text/plain', 'text'], ['svg', 'image/svg+xml', 'image'],
    ['png', 'image/png', 'image'], ['jpg', 'image/jpeg', 'image'], ['jpeg', 'image/jpeg', 'image'], ['gif', 'image/gif', 'image'],
    ['webp', 'image/webp', 'image'], ['bmp', 'image/bmp', 'image'], ['ico', 'image/vnd.microsoft.icon', 'image'],
    ['tif', 'image/tiff', 'image'], ['tiff', 'image/tiff', 'image'], ['avif', 'image/avif', 'image'], ['heic', 'image/heic', 'image'],
    ['mp3', 'audio/mpeg', 'audio'], ['m4a', 'audio/mp4', 'audio'], ['aac', 'audio/aac', 'audio'], ['ogg', 'audio/ogg', 'audio'],
    ['oga', 'audio/ogg', 'audio'], ['wav', 'audio/wav', 'audio'], ['flac', 'audio/flac', 'audio'], ['mid', 'audio/midi', 'audio'],
    ['webm', 'audio/webm', 'audio'], ['opus', 'audio/ogg', 'audio'],
    ['mp4', 'video/mp4', 'video'], ['m4v', 'video/mp4', 'video'], ['mov', 'video/quicktime', 'video'],
    ['avi', 'video/x-msvideo', 'video'], ['mkv', 'video/x-matroska', 'video'], ['mpeg', 'video/mpeg', 'video'],
    ['mpg', 'video/mpeg', 'video'], ['3gp', 'video/3gpp', 'video'], ['ogv', 'video/ogg', 'video'],
    ['woff', 'font/woff', 'other'], ['woff2', 'font/woff2', 'other'], ['ttf', 'font/ttf', 'other'], ['otf', 'font/otf', 'other'],
    ['apng', 'image/apng', 'image'], ['jpe', 'image/jpeg', 'image'], ['weba', 'audio/webm', 'audio'],
    ['m3u8', 'application/vnd.apple.mpegurl', 'application'], ['pem', 'application/x-pem-file', 'application'],
    ['crt', 'application/x-x509-ca-cert', 'application'], ['sass', 'text/x-sass', 'text'], ['less', 'text/x-less', 'text'],
    ['form-data', 'multipart/form-data', 'other'], ['binary', 'application/octet-stream', 'other']
  ];

  T.register({
    id: 'mime-lookup', name: L("MIME / Content-Type 速查","tool.mime-lookup.name"), desc: L("扩展名与 MIME 双向反查，附请求头示例","tool.mime-lookup.desc"), icon: 'CT', tags: ['mime', 'content-type', '内容类型', '后端', 'lookup'], category: 'backend',
    html: U.work({
      title: L('Content-Type / MIME 速查','tool.mime-lookup.title'), desc: L('内置静态表，输入扩展名或 MIME 实时过滤；点击条目复制。','tool.mime-lookup.desc2'), badge: L('本地运行 · 不上传','tool.mime-lookup.badge'),
      bar: '<button class="btn" data-a="copy">' + L("复制首选 MIME","tool.mime-lookup.bar.copy") + '</button><button class="btn danger" data-a="clear">' + L("清空搜索","tool.mime-lookup.bar.clear") + '</button>',
      html: '<div class="row"><div class="field" style="flex:1;min-width:240px"><label>' + L("搜索（.json / application/json / json）","tool.mime-lookup.label.q") + '</label>' +
        '<input class="inp" id="q" placeholder="json"></div>' +
        '<div class="field"><label>' + L("分类","tool.mime-lookup.label.cat") + '</label><select class="inp" id="cat">' +
        option('all', L('全部','tool.mime-lookup.opt.all'), true) + option('application', 'application') + option('text', 'text') + option('image', 'image') +
        option('audio', 'audio') + option('video', 'video') + option('other', 'other') + '</select></div></div>' +
        '<div class="presets" id="list"></div><div class="stat" id="st">' + L('就绪','tool.mime-lookup.ready') + '</div>' +
        '<p class="hint">' + L("文本类型示例带 charset=utf-8；MIME 与扩展名均为静态表，不发起网络请求。","tool.mime-lookup.hint") + '</p>'
    }),
    init(root) {
      const q = root.querySelector('#q'), cat = root.querySelector('#cat'), list = root.querySelector('#list'), st = root.querySelector('#st');
      let current = [];
      const render = () => {
        const term = q.value.trim().toLowerCase().replace(/^\./, '');
        const c = cat.value;
        current = MIME_ROWS.filter(r => (c === 'all' || r[2] === c) &&
          (!term || r[0].toLowerCase().includes(term) || r[1].toLowerCase().includes(term)));
        list.replaceChildren();
        current.slice(0, 200).forEach(r => {
          const b = U.dom('button', 'preset');
          b.type = 'button';
          b.appendChild(U.dom('b', '', '.' + r[0]));
          const example = 'Content-Type: ' + r[1] + (r[2] === 'text' ? '; charset=utf-8' : '');
          b.appendChild(U.dom('small', '', r[1] + ' · ' + example + L(" · 点击复制","tool.mime-lookup.item.copy")));
          b.onclick = () => { U.copy(r[1]); setStat(st, L("已复制 ","tool.mime-lookup.stat.copied") + r[1], 'ok'); };
          list.appendChild(b);
        });
        if (!current.length) {
          list.appendChild(U.dom('p', 'hint', L('未收录，可搜索关键字如 json / png / application','tool.mime-lookup.emptyHint')));
          setStat(st, L("没有匹配项，试试更短的关键词","tool.mime-lookup.stat.noMatch"), 'warn');
        } else setStat(st, L("共 ","tool.mime-lookup.stat.count") + current.length + L(" 条","tool.mime-lookup.stat.items") + (current.length > 200 ? L('（仅显示前 200 条）','tool.mime-lookup.stat.limit') : '') + L(" · 点击条目复制 MIME","tool.mime-lookup.stat.tip"));
      };
      q.oninput = render;
      cat.onchange = render;
      bind(root, a => {
        if (a === 'copy') {
          if (!current.length) { setStat(st, L("当前没有可复制的 MIME，请先调整搜索条件","tool.mime-lookup.stat.none"), 'warn'); return; }
          U.copy(current[0][1]);
          setStat(st, L('已复制首选 MIME：','tool.mime-lookup.copiedFirst') + current[0][1], 'ok');
        } else if (a === 'clear') { q.value = ''; cat.value = 'all'; render(); }
      });
      render();
    }
  });
})();
