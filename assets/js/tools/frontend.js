(function () {
  'use strict';
  const T = window.TywKit, U = T.ui;

  // —— 工具层 i18n：core.js 提供 T.i18n；此处只注册词条并调用 t()，语言切换由全局负责 ——
  if (!T.i18n) {
    T.i18n = { lang: 'zh', t: (key, fallback) => fallback, add: () => {} };
  }
  const I = (key, zh, vars) => {
    let s = T.i18n.t(key, zh);
    if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(String(vars[k])); });
    return s;
  };
  const ZH = {
    'tool.common.copy': '复制',
    'tool.css-unit.tags': 'css,单位,unit,rem,vw,px,前端,frontend',
    'tool.css-unit.name': 'CSS 单位转换',
    'tool.css-unit.desc': 'px / rem / em / vw / vh / % 互转，基准字号与视口可设',
    'tool.css-unit.title': 'CSS 单位转换',
    'tool.css-unit.workDesc': '输入数值与源单位，实时给出全部等值；em 假设父级字号=根字号，% 按视口估算。',
    'tool.css-unit.badge': '本地运行 · 不上传 · 零 API',
    'tool.css-unit.bar.runTitle': '立即换算', 'tool.css-unit.bar.run': '转换',
    'tool.css-unit.bar.swapTitle': '把首个目标单位设为源单位', 'tool.css-unit.bar.swap': '交换源/目标',
    'tool.css-unit.bar.copyTitle': '复制生成的 CSS', 'tool.css-unit.bar.copy': '复制 CSS',
    'tool.css-unit.bar.clearTitle': '清空输入与输出', 'tool.css-unit.bar.clear': '清空',
    'tool.css-unit.label.num': '数值', 'tool.css-unit.label.from': '源单位',
    'tool.css-unit.label.root': '根字号(px)', 'tool.css-unit.label.vw': '视口宽(px)', 'tool.css-unit.label.vh': '视口高(px)',
    'tool.css-unit.label.targets': '目标单位（可多选）',
    'tool.css-unit.pane.eq': '等值表', 'tool.css-unit.pane.copyTbl': '复制表格',
    'tool.css-unit.pane.css': 'CSS 声明（CSS）', 'tool.css-unit.fence.css': 'CSS · 可直接复制',
    'tool.css-unit.stat.ready': '就绪 · 输入即实时换算',
    'tool.css-unit.err.invalidNum': '数值需为 0 ~ 1,000,000 之间的数字；当前「{v}」无效，请修正后重试',
    'tool.css-unit.fixed.root': '根字号', 'tool.css-unit.fixed.vw': '视口宽', 'tool.css-unit.fixed.vh': '视口高',
    'tool.css-unit.ref.px': '绝对单位', 'tool.css-unit.ref.rem': '相对根字号', 'tool.css-unit.ref.em': '父级字号=根字号',
    'tool.css-unit.ref.vw': '相对视口宽', 'tool.css-unit.ref.vh': '相对视口高', 'tool.css-unit.ref.pct': '相对父级，按视口估算',
    'tool.css-unit.table.unit': '单位', 'tool.css-unit.table.value': '等值', 'tool.css-unit.table.ref': '参照',
    'tool.css-unit.css.header': '/* 基准：根字号 {root}px，视口 {vw}×{vh}；em 假设父级字号=根字号；% 相对父级，此处按视口估算 */',
    'tool.css-unit.css.noteEm': ' /* 父级字号=根字号 */', 'tool.css-unit.css.notePct': ' /* 相对父级，按视口估算 */',
    'tool.css-unit.css.noTarget': '  /* 请至少勾选一个目标单位 */',
    'tool.css-unit.css.usage': '/* 用法：.demo { width: var(--size-{key}); } */',
    'tool.css-unit.stat.converted': '已换算：{v}{from} ≈ {base}px',
    'tool.css-unit.stat.fallback': '；{list} ≤0，已回落默认值',
    'tool.css-unit.stat.swapped': '已交换：源单位 {a}，目标仅保留 {b}',
    'tool.css-unit.copy.header': '单位\t等值\t参照\n',
    'tool.css-unit.stat.cleared': '已清空；请重新输入数值后点「转换」',

    'tool.color-gradient.tags': '渐变,gradient,配色,颜色,color,hex,rgb,hsl,前端,frontend',
    'tool.color-gradient.name': '颜色与渐变生成',
    'tool.color-gradient.desc': 'HEX / RGB / HSL 互转 + 线性/径向渐变 CSS',
    'tool.color-gradient.title': '颜色与渐变生成',
    'tool.color-gradient.workDesc': '单色三格式实时互转；2–4 个色标生成线性/径向渐变。随机配色使用 crypto.getRandomValues。',
    'tool.color-gradient.badge': '本地运行 · 不上传 · 零 API',
    'tool.color-gradient.bar.genTitle': '生成渐变 CSS', 'tool.color-gradient.bar.gen': '生成渐变',
    'tool.color-gradient.bar.randTitle': '用加密随机数生成 HSL 配色', 'tool.color-gradient.bar.rand': '随机配色',
    'tool.color-gradient.bar.copyTitle': '复制渐变 CSS', 'tool.color-gradient.bar.copy': '复制 CSS',
    'tool.color-gradient.label.convert': '单色互转（改任一格，另两格同步）',
    'tool.color-gradient.label.hsl': 'HSL（整数近似）',
    'tool.color-gradient.hsl.title': 'HSL 为整数近似值，往返转换可能有 1–2 级色差',
    'tool.color-gradient.label.preview': '预览',
    'tool.color-gradient.bar.toStopTitle': '把当前颜色设为色标 1', 'tool.color-gradient.bar.toStop': '用作色标 1',
    'tool.color-gradient.label.stops': '色标数量', 'tool.color-gradient.label.type': '类型',
    'tool.color-gradient.label.angle': '角度(deg)', 'tool.color-gradient.label.radius': '圆角(px)',
    'tool.color-gradient.label.pw': '预览宽(px)', 'tool.color-gradient.label.ph': '预览高(px)',
    'tool.color-gradient.stop.n': '{n} 个', 'tool.color-gradient.stop.label': '色标 {n} · 位置%',
    'tool.color-gradient.stop.pickTitle': '选色', 'tool.color-gradient.stop.hexTitle': 'HEX 色值', 'tool.color-gradient.stop.posTitle': '位置 0–100',
    'tool.color-gradient.pane.preview': '渐变预览', 'tool.color-gradient.pane.copyList': '复制色值',
    'tool.color-gradient.pane.css': 'CSS 代码（CSS）', 'tool.color-gradient.fence.css': 'CSS · 可直接复制',
    'tool.color-gradient.stat.ready': '就绪 · 修改色标即实时预览',
    'tool.color-gradient.err.color': '颜色格式无法识别「{v}」；请用 #RRGGBB / rgb(r,g,b) / hsl(h,s%,l%) 之一',
    'tool.color-gradient.err.minStops': '色标至少 2 个才能生成渐变；当前 {n} 个，请增加后重试',
    'tool.color-gradient.note.clamp': '色标 {i} 位置 {pos}% 越界，已钳制为 {fixed}%',
    'tool.color-gradient.stop.detail': '色标 {i}: ',
    'tool.color-gradient.css.header': '/* {n} 个色标 · {type} · 角度 {angle}deg */',
    'tool.color-gradient.stat.generated': '已生成 {n} 个色标的 {type} 渐变',
    'tool.color-gradient.stat.posOk': '；位置均在 0–100 范围内',
    'tool.color-gradient.stat.sep': '；',
    'tool.color-gradient.stat.random': '已用 crypto.getRandomValues 生成 {n} 组 HSL 配色（随机源为浏览器加密随机数）',
    'tool.color-gradient.stat.toStop': '已将 {hex} 设为色标 1，渐变已更新',

    'tool.flex-grid.tags': 'flex,grid,布局,layout,css,前端,frontend',
    'tool.flex-grid.name': 'Flex / Grid 代码生成',
    'tool.flex-grid.desc': '勾选配置生成 Flex / Grid 容器与子项 CSS + HTML 骨架',
    'tool.flex-grid.title': 'Flex / Grid 代码生成',
    'tool.flex-grid.workDesc': '纯配置生成 CSS 与 HTML 骨架；输出不含 vendor prefix。',
    'tool.flex-grid.badge': '本地运行 · 不上传 · 零 API',
    'tool.flex-grid.bar.cssTitle': '生成 CSS', 'tool.flex-grid.bar.css': '生成 CSS',
    'tool.flex-grid.bar.htmlTitle': '生成 HTML 骨架', 'tool.flex-grid.bar.html': '生成 HTML 骨架',
    'tool.flex-grid.bar.copyTitle': '复制 CSS 与 HTML 全部内容', 'tool.flex-grid.bar.copy': '复制全部',
    'tool.flex-grid.bar.clearTitle': '清空输出', 'tool.flex-grid.bar.clear': '清空',
    'tool.flex-grid.tab.flex': 'Flex', 'tool.flex-grid.tab.grid': 'Grid',
    'tool.flex-grid.label.dir': 'direction', 'tool.flex-grid.label.wrap': 'wrap',
    'tool.flex-grid.label.justify': 'justify-content', 'tool.flex-grid.label.align': 'align-items', 'tool.flex-grid.label.gap': 'gap(px)',
    'tool.flex-grid.label.cols': '列数 1–12', 'tool.flex-grid.label.gtpl': '自定义 grid-template-columns（可空）',
    'tool.flex-grid.placeholder.gtpl': '如 repeat(3, 1fr) 或 200px 1fr 2fr',
    'tool.flex-grid.label.rgap': 'row-gap(px)', 'tool.flex-grid.label.cgap': 'column-gap(px)',
    'tool.flex-grid.label.ji': 'justify-items', 'tool.flex-grid.label.ai': 'align-items',
    'tool.flex-grid.pane.css': 'CSS（CSS）', 'tool.flex-grid.pane.html': 'HTML 骨架（HTML）',
    'tool.flex-grid.fence.css': 'CSS · 可直接复制', 'tool.flex-grid.fence.html': 'HTML · 可直接复制',
    'tool.flex-grid.stat.ready': '就绪 · 修改配置即实时生成',
    'tool.flex-grid.note.clampCols': '列数需在 1–12 之间，已钳制为 {n}',
    'tool.flex-grid.note.custom': '自定义 grid-template 已原样输出，请自行验证语法',
    'tool.flex-grid.css.itemComment': '  /* 子项样式 */',
    'tool.flex-grid.stat.generated': '已生成 {mode} 的 CSS 与 HTML 骨架；输出不含 vendor prefix',
    'tool.flex-grid.stat.cssGen': 'CSS 已生成并可复制；{mode} 配置 · 输出不含 vendor prefix',
    'tool.flex-grid.stat.htmlGen': 'HTML 骨架已生成并可复制；子项数量与配置一致',
    'tool.flex-grid.stat.cleared': '已清空；修改配置或点「生成 CSS」重新生成',

    'tool.css-minify.tags': 'css,压缩,css压缩,minify,格式化css,format,前端,frontend',
    'tool.css-minify.name': 'CSS 压缩 / 格式化',
    'tool.css-minify.desc': '语法感知的 CSS 压缩与展开，保护字符串和 url()',
    'tool.css-minify.title': 'CSS 压缩 / 格式化',
    'tool.css-minify.workDesc': '状态机扫描：/*! 重要注释保留，普通注释删除，字符串与 url() 内容不动。',
    'tool.css-minify.badge': '本地运行 · 不上传 · 零 API',
    'tool.css-minify.bar.minTitle': '压缩 CSS', 'tool.css-minify.bar.min': '压缩',
    'tool.css-minify.bar.fmtTitle': '格式化 CSS', 'tool.css-minify.bar.fmt': '格式化',
    'tool.css-minify.bar.copyTitle': '复制处理结果', 'tool.css-minify.bar.copy': '复制',
    'tool.css-minify.bar.clearTitle': '清空输入与输出', 'tool.css-minify.bar.clear': '清空',
    'tool.css-minify.label.indent': '格式化缩进', 'tool.css-minify.indent.2': '2 空格', 'tool.css-minify.indent.4': '4 空格',
    'tool.css-minify.hint.limit': '输入上限 200KB；未闭合注释/引号会就地报出对应行号',
    'tool.css-minify.pane.src': 'CSS 输入', 'tool.css-minify.pane.out': '处理结果（CSS）',
    'tool.css-minify.placeholder.src': '/* 在此粘贴 CSS … */', 'tool.css-minify.fence.css': 'CSS · 可直接复制',
    'tool.css-minify.stat.ready': '就绪',
    'tool.css-minify.sample': '/*! 重要注释：压缩时保留 */\n.card {\n  color: red;   /* 普通注释：压缩时删除 */\n  content: "a  b";\n  background: url("img/a b.png");\n}\n',
    'tool.css-minify.err.size': '输入 {size}KB，超过 200KB 上限；请拆分后重试',
    'tool.css-minify.err.empty': 'CSS 输入为空；请粘贴内容或点「清空」后重新输入',
    'tool.css-minify.err.unclosedComment': '第 {line} 行未闭合的注释 /*，请补全 */ 后重试',
    'tool.css-minify.err.unclosedString': '第 {line} 行未闭合的字符串（{q}），请补全引号后重试',
    'tool.css-minify.err.unclosedUrl': '第 {line} 行 url() 未闭合，请补全右括号后重试',
    'tool.css-minify.stat.result': '{mode}：{before} → {after} 字符{pctPart}；保留 {kept} 条 /*! 注释',
    'tool.css-minify.stat.pct': '（减少 {pct}%）',
    'tool.css-minify.label.min': '压缩', 'tool.css-minify.label.fmt': '格式化',
    'tool.css-minify.stat.cleared': '已清空；请粘贴 CSS 后点「压缩」或「格式化」',

    'tool.ua-parser.tags': 'ua,user-agent,浏览器识别,browser,前端,frontend',
    'tool.ua-parser.name': 'User-Agent 解析',
    'tool.ua-parser.desc': '粘贴 UA 得到浏览器 / 版本 / 引擎 / OS / 设备',
    'tool.ua-parser.title': 'User-Agent 解析',
    'tool.ua-parser.workDesc': '有序正则规则表，先匹配特殊壳再匹配主浏览器；识别不到写「未知」，不猜测。',
    'tool.ua-parser.badge': '本地运行 · 不上传 · 零 API',
    'tool.ua-parser.bar.runTitle': '解析 UA', 'tool.ua-parser.bar.run': '解析',
    'tool.ua-parser.bar.copyTitle': '复制 JSON 结果', 'tool.ua-parser.bar.copy': '复制 JSON',
    'tool.ua-parser.bar.clearTitle': '清空输入与输出', 'tool.ua-parser.bar.clear': '清空',
    'tool.ua-parser.label.ua': 'User-Agent 字符串（上限 8KB）', 'tool.ua-parser.placeholder.ua': '粘贴 User-Agent 字符串…',
    'tool.ua-parser.label.demo': '示例 UA（示例数据）', 'tool.ua-parser.demo.choose': '选择示例…',
    'tool.ua-parser.demo.chrome': 'Chrome（示例数据）', 'tool.ua-parser.demo.safari': 'Safari（示例数据）',
    'tool.ua-parser.demo.wechat': '微信（示例数据）', 'tool.ua-parser.demo.android': '安卓（示例数据）',
    'tool.ua-parser.bar.curTitle': '读取 navigator.userAgent', 'tool.ua-parser.bar.cur': '用当前浏览器 UA',
    'tool.ua-parser.pane.result': '解析结果', 'tool.ua-parser.pane.json': 'JSON（JSON）', 'tool.ua-parser.fence.json': 'JSON · 可直接复制',
    'tool.ua-parser.stat.ready': '就绪',
    'tool.ua-parser.table.item': '项目', 'tool.ua-parser.table.result': '结果',
    'tool.ua-parser.labels.browser': '浏览器', 'tool.ua-parser.labels.version': '版本',
    'tool.ua-parser.labels.engine': '渲染引擎', 'tool.ua-parser.labels.os': '操作系统', 'tool.ua-parser.labels.device': '设备',
    'tool.ua-parser.err.size': 'UA 长度 {n} 字符，超过 8KB 上限；请粘贴更短的字符串',
    'tool.ua-parser.err.empty': 'UA 为空；请粘贴字符串、选示例 UA，或点「用当前浏览器 UA」',
    'tool.ua-parser.stat.parsed': '解析完成：识别 {n}/5 项{unknownNote}',
    'tool.ua-parser.stat.unknownNote': '；未识别项标注为「未知」，不做猜测',
    'tool.ua-parser.stat.demo': '已载入示例数据（非真实 UA）→ 请核对上方结果，点「复制 JSON」取走',
    'tool.ua-parser.stat.current': '已读取当前浏览器 UA（真实数据）→ 结果可复制',
    'tool.ua-parser.stat.cleared': '已清空；请粘贴 UA 或选示例',
    'tool.ua-parser.stat.initDemo': '已载入示例数据（Chrome 示例，非真实 UA）→ 可切换示例或粘贴真实 UA',

    'tool.http-status.tags': '状态码,http,status,404,500,前端,frontend',
    'tool.http-status.name': 'HTTP 状态码速查',
    'tool.http-status.desc': '1xx–5xx 状态码 / 别名 / 场景 / 排查建议',
    'tool.http-status.title': 'HTTP 状态码速查',
    'tool.http-status.workDesc': '内置 {n} 条常用状态码，输入数字或关键词实时过滤。',
    'tool.http-status.badge': '本地运行 · 不上传 · 零 API',
    'tool.http-status.bar.copyTitle': '复制当前选中的条目', 'tool.http-status.bar.copy': '复制当前条目',
    'tool.http-status.label.search': '搜索（码 / 别名 / 含义 / 场景，大小写不敏感）',
    'tool.http-status.placeholder.kw': '如 404 / redirect / 缓存',
    'tool.http-status.chip.all': '全部',
    'tool.http-status.stat.ready': '就绪',
    'tool.http-status.entry.meaning': '常见场景：', 'tool.http-status.entry.fix': '排查建议：',
    'tool.http-status.noMatch.hint': '没有匹配「{kw}」的状态码；试试关键词如 404 / redirect',
    'tool.http-status.stat.noMatch': '无匹配结果 · 可尝试 404 / redirect / 缓存 等关键词',
    'tool.http-status.mini.copy': '复制', 'tool.http-status.mini.title': '复制该状态码条目',
    'tool.http-status.card.meaning': '含义：', 'tool.http-status.card.scene': '场景：', 'tool.http-status.card.fix': '排查：',
    'tool.http-status.stat.selected': '已选中 HTTP {code} {alias}；点「复制当前条目」取走',
    'tool.http-status.stat.count': '共 {n} 条{catPart}{kwPart}；点卡片选中后可复制',
    'tool.http-status.stat.catPart': '（{cat}）', 'tool.http-status.stat.kwPart': ' · 关键词「{kw}」',
    'tool.http-status.stat.none': '当前无条目可复制；请先调整搜索词或分类',
    'tool.http-status.stat.copied': '已复制 HTTP {code} {alias}',

    'tool.semver-compare.tags': 'semver,版本号,版本比较,npm,version,前端,frontend',
    'tool.semver-compare.name': 'npm 版本号比较',
    'tool.semver-compare.desc': '比较两个版本、排序版本列表，支持 prerelease',
    'tool.semver-compare.title': 'npm 版本号比较',
    'tool.semver-compare.workDesc': '解析 major.minor.patch[-prerelease][+build]；+build 不参与比较。',
    'tool.semver-compare.badge': '本地运行 · 不上传 · 零 API',
    'tool.semver-compare.bar.cmpTitle': '比较版本 A 与 B', 'tool.semver-compare.bar.cmp': '比较',
    'tool.semver-compare.bar.sortTitle': '对版本列表排序', 'tool.semver-compare.bar.sort': '排序列表',
    'tool.semver-compare.bar.copyTitle': '复制比较与排序结果', 'tool.semver-compare.bar.copy': '复制结果',
    'tool.semver-compare.bar.clearTitle': '清空输入与输出', 'tool.semver-compare.bar.clear': '清空',
    'tool.semver-compare.label.a': '版本 A', 'tool.semver-compare.label.b': '版本 B',
    'tool.semver-compare.label.incPre': '含 prerelease 比较',
    'tool.semver-compare.label.list': '版本列表（每行一个，上限 500 行）',
    'tool.semver-compare.pane.cmp': 'A vs B', 'tool.semver-compare.pane.sort': '排序结果',
    'tool.semver-compare.fence.cmp': '比较结果', 'tool.semver-compare.fence.sort': '排序结果',
    'tool.semver-compare.stat.ready': '就绪 · 输入即实时计算',
    'tool.semver-compare.err.range': '范围符号暂不支持，请输入具体版本（如 1.2.3）',
    'tool.semver-compare.err.format': '版本格式应为 x.y.z，可带 -prerelease，请修正',
    'tool.semver-compare.err.pre': 'prerelease 段只能含字母、数字、连字符，并用 . 分隔',
    'tool.semver-compare.stat.vA': '版本 A：', 'tool.semver-compare.stat.vB': '版本 B：',
    'tool.semver-compare.cmp.gt': 'A 高于 B', 'tool.semver-compare.cmp.lt': 'A 低于 B', 'tool.semver-compare.cmp.eq': 'A 与 B 等价',
    'tool.semver-compare.note.ignorePre': '已按配置忽略 prerelease 差异', 'tool.semver-compare.note.build': '+build 不参与比较',
    'tool.semver-compare.stat.cmpDone': '比较完成：{a} {rel} {b}',
    'tool.semver-compare.err.listLimit': '版本列表 {n} 行，超过 500 行上限；请拆分后重试',
    'tool.semver-compare.err.line': '第 {n} 行「{v}」：',
    'tool.semver-compare.sort.empty': '（无有效版本）',
    'tool.semver-compare.stat.invalid': '{n} 行非法已跳过：{first}{more}；版本格式应为 x.y.z，可带 -prerelease',
    'tool.semver-compare.stat.invalidMore': ' 等',
    'tool.semver-compare.stat.listEmpty': '版本列表为空；请每行输入一个版本号',
    'tool.semver-compare.stat.sorted': '已排序 {n} 个版本（{mode} prerelease；+build 不参与）',
    'tool.semver-compare.stat.preOn': '含', 'tool.semver-compare.stat.preOff': '忽略',
    'tool.semver-compare.stat.cleared': '已清空；请输入具体版本（不支持 ^ / ~ 范围符号）'
  };
  const EN = {
    'tool.common.copy': 'Copy',
    'tool.css-unit.tags': 'css,单位,unit,rem,vw,px,前端,frontend',
    'tool.css-unit.name': 'CSS Unit Converter',
    'tool.css-unit.desc': 'Convert px / rem / em / vw / vh / % with custom root font size and viewport',
    'tool.css-unit.title': 'CSS Unit Converter',
    'tool.css-unit.workDesc': 'Enter a value and source unit to see all equivalents instantly; em assumes parent font size equals root size, % is estimated from the viewport.',
    'tool.css-unit.badge': 'Local · No upload · Zero API',
    'tool.css-unit.bar.runTitle': 'Convert now', 'tool.css-unit.bar.run': 'Convert',
    'tool.css-unit.bar.swapTitle': 'Use the first target unit as source', 'tool.css-unit.bar.swap': 'Swap source/target',
    'tool.css-unit.bar.copyTitle': 'Copy generated CSS', 'tool.css-unit.bar.copy': 'Copy CSS',
    'tool.css-unit.bar.clearTitle': 'Clear input and output', 'tool.css-unit.bar.clear': 'Clear',
    'tool.css-unit.label.num': 'Value', 'tool.css-unit.label.from': 'Source unit',
    'tool.css-unit.label.root': 'Root size (px)', 'tool.css-unit.label.vw': 'Viewport width (px)', 'tool.css-unit.label.vh': 'Viewport height (px)',
    'tool.css-unit.label.targets': 'Target units (multi-select)',
    'tool.css-unit.pane.eq': 'Equivalents', 'tool.css-unit.pane.copyTbl': 'Copy table',
    'tool.css-unit.pane.css': 'CSS Declaration (CSS)', 'tool.css-unit.fence.css': 'CSS · Copy-ready',
    'tool.css-unit.stat.ready': 'Ready · converts as you type',
    'tool.css-unit.err.invalidNum': 'Value must be a number between 0 and 1,000,000; "{v}" is invalid, please fix it',
    'tool.css-unit.fixed.root': 'root size', 'tool.css-unit.fixed.vw': 'viewport width', 'tool.css-unit.fixed.vh': 'viewport height',
    'tool.css-unit.ref.px': 'absolute unit', 'tool.css-unit.ref.rem': 'relative to root', 'tool.css-unit.ref.em': 'parent = root size',
    'tool.css-unit.ref.vw': 'relative to viewport width', 'tool.css-unit.ref.vh': 'relative to viewport height', 'tool.css-unit.ref.pct': 'relative to parent, viewport estimate',
    'tool.css-unit.table.unit': 'Unit', 'tool.css-unit.table.value': 'Equivalent', 'tool.css-unit.table.ref': 'Reference',
    'tool.css-unit.css.header': '/* Base: root {root}px, viewport {vw}×{vh}; em assumes parent = root; % is relative to parent, estimated from viewport */',
    'tool.css-unit.css.noteEm': ' /* parent = root size */', 'tool.css-unit.css.notePct': ' /* relative to parent, viewport estimate */',
    'tool.css-unit.css.noTarget': '  /* Select at least one target unit */',
    'tool.css-unit.css.usage': '/* Usage: .demo { width: var(--size-{key}); } */',
    'tool.css-unit.stat.converted': 'Converted: {v}{from} ≈ {base}px',
    'tool.css-unit.stat.fallback': '; {list} ≤0, fell back to defaults',
    'tool.css-unit.stat.swapped': 'Swapped: source is {a}, target keeps {b} only',
    'tool.css-unit.copy.header': 'Unit\tEquivalent\tReference\n',
    'tool.css-unit.stat.cleared': 'Cleared; enter a value and click "Convert" again',

    'tool.color-gradient.tags': '渐变,gradient,配色,颜色,color,hex,rgb,hsl,前端,frontend',
    'tool.color-gradient.name': 'Color & Gradient Generator',
    'tool.color-gradient.desc': 'HEX / RGB / HSL conversion plus linear and radial gradients',
    'tool.color-gradient.title': 'Color & Gradient Generator',
    'tool.color-gradient.workDesc': 'Convert a single color between three formats in real time; build linear/radial gradients from 2–4 stops. Random palettes use crypto.getRandomValues.',
    'tool.color-gradient.badge': 'Local · No upload · Zero API',
    'tool.color-gradient.bar.genTitle': 'Generate gradient CSS', 'tool.color-gradient.bar.gen': 'Generate',
    'tool.color-gradient.bar.randTitle': 'Generate an HSL palette with cryptographic randomness', 'tool.color-gradient.bar.rand': 'Randomize',
    'tool.color-gradient.bar.copyTitle': 'Copy gradient CSS', 'tool.color-gradient.bar.copy': 'Copy CSS',
    'tool.color-gradient.label.convert': 'Single-color conversion (edit any field to sync the others)',
    'tool.color-gradient.label.hsl': 'HSL (rounded)',
    'tool.color-gradient.hsl.title': 'HSL values are rounded integers; a round trip may shift 1–2 levels',
    'tool.color-gradient.label.preview': 'Preview',
    'tool.color-gradient.bar.toStopTitle': 'Use current color as stop 1', 'tool.color-gradient.bar.toStop': 'Use as stop 1',
    'tool.color-gradient.label.stops': 'Color stops', 'tool.color-gradient.label.type': 'Type',
    'tool.color-gradient.label.angle': 'Angle (deg)', 'tool.color-gradient.label.radius': 'Radius (px)',
    'tool.color-gradient.label.pw': 'Preview width (px)', 'tool.color-gradient.label.ph': 'Preview height (px)',
    'tool.color-gradient.stop.n': '{n} stops', 'tool.color-gradient.stop.label': 'Stop {n} · position %',
    'tool.color-gradient.stop.pickTitle': 'Pick color', 'tool.color-gradient.stop.hexTitle': 'HEX value', 'tool.color-gradient.stop.posTitle': 'Position 0–100',
    'tool.color-gradient.pane.preview': 'Gradient preview', 'tool.color-gradient.pane.copyList': 'Copy stops',
    'tool.color-gradient.pane.css': 'CSS Code (CSS)', 'tool.color-gradient.fence.css': 'CSS · Copy-ready',
    'tool.color-gradient.stat.ready': 'Ready · preview updates as you type',
    'tool.color-gradient.err.color': 'Cannot parse color "{v}"; use #RRGGBB / rgb(r,g,b) / hsl(h,s%,l%)',
    'tool.color-gradient.err.minStops': 'At least 2 stops are required; got {n}, please add more',
    'tool.color-gradient.note.clamp': 'Stop {i} position {pos}% is out of range, clamped to {fixed}%',
    'tool.color-gradient.stop.detail': 'Stop {i}: ',
    'tool.color-gradient.css.header': '/* {n} stops · {type} · angle {angle}deg */',
    'tool.color-gradient.stat.generated': 'Generated a {type} gradient with {n} stops',
    'tool.color-gradient.stat.posOk': '; all positions within 0–100',
    'tool.color-gradient.stat.sep': '; ',
    'tool.color-gradient.stat.random': 'Generated {n} HSL colors with crypto.getRandomValues (browser cryptographic RNG)',
    'tool.color-gradient.stat.toStop': 'Set {hex} as stop 1 and refreshed the gradient',

    'tool.flex-grid.tags': 'flex,grid,布局,layout,css,前端,frontend',
    'tool.flex-grid.name': 'Flex / Grid Code Generator',
    'tool.flex-grid.desc': 'Configure Flex / Grid containers and generate CSS plus HTML skeleton',
    'tool.flex-grid.title': 'Flex / Grid Code Generator',
    'tool.flex-grid.workDesc': 'Pure configuration to CSS and HTML skeleton; no vendor prefixes in output.',
    'tool.flex-grid.badge': 'Local · No upload · Zero API',
    'tool.flex-grid.bar.cssTitle': 'Generate CSS', 'tool.flex-grid.bar.css': 'Generate CSS',
    'tool.flex-grid.bar.htmlTitle': 'Generate HTML skeleton', 'tool.flex-grid.bar.html': 'Generate HTML',
    'tool.flex-grid.bar.copyTitle': 'Copy CSS and HTML together', 'tool.flex-grid.bar.copy': 'Copy all',
    'tool.flex-grid.bar.clearTitle': 'Clear output', 'tool.flex-grid.bar.clear': 'Clear',
    'tool.flex-grid.tab.flex': 'Flex', 'tool.flex-grid.tab.grid': 'Grid',
    'tool.flex-grid.label.dir': 'direction', 'tool.flex-grid.label.wrap': 'wrap',
    'tool.flex-grid.label.justify': 'justify-content', 'tool.flex-grid.label.align': 'align-items', 'tool.flex-grid.label.gap': 'gap(px)',
    'tool.flex-grid.label.cols': 'Columns 1–12', 'tool.flex-grid.label.gtpl': 'Custom grid-template-columns (optional)',
    'tool.flex-grid.placeholder.gtpl': 'e.g. repeat(3, 1fr) or 200px 1fr 2fr',
    'tool.flex-grid.label.rgap': 'row-gap(px)', 'tool.flex-grid.label.cgap': 'column-gap(px)',
    'tool.flex-grid.label.ji': 'justify-items', 'tool.flex-grid.label.ai': 'align-items',
    'tool.flex-grid.pane.css': 'CSS (CSS)', 'tool.flex-grid.pane.html': 'HTML Skeleton (HTML)',
    'tool.flex-grid.fence.css': 'CSS · Copy-ready', 'tool.flex-grid.fence.html': 'HTML · Copy-ready',
    'tool.flex-grid.stat.ready': 'Ready · generates as you type',
    'tool.flex-grid.note.clampCols': 'Columns must be 1–12, clamped to {n}',
    'tool.flex-grid.note.custom': 'Custom grid-template emitted verbatim, please verify the syntax',
    'tool.flex-grid.css.itemComment': '  /* item styles */',
    'tool.flex-grid.stat.generated': 'Generated {mode} CSS and HTML skeleton; no vendor prefixes',
    'tool.flex-grid.stat.cssGen': 'CSS generated and ready to copy; {mode} config · no vendor prefixes',
    'tool.flex-grid.stat.htmlGen': 'HTML skeleton generated and ready to copy; item count matches config',
    'tool.flex-grid.stat.cleared': 'Cleared; edit config or click "Generate CSS" again',

    'tool.css-minify.tags': 'css,压缩,css压缩,minify,格式化css,format,前端,frontend',
    'tool.css-minify.name': 'CSS Minify / Format',
    'tool.css-minify.desc': 'Syntax-aware CSS minifier and formatter that protects strings and url()',
    'tool.css-minify.title': 'CSS Minify / Format',
    'tool.css-minify.workDesc': 'State-machine scan: /*! comments are kept, normal comments dropped, strings and url() untouched.',
    'tool.css-minify.badge': 'Local · No upload · Zero API',
    'tool.css-minify.bar.minTitle': 'Minify CSS', 'tool.css-minify.bar.min': 'Minify',
    'tool.css-minify.bar.fmtTitle': 'Format CSS', 'tool.css-minify.bar.fmt': 'Format',
    'tool.css-minify.bar.copyTitle': 'Copy result', 'tool.css-minify.bar.copy': 'Copy',
    'tool.css-minify.bar.clearTitle': 'Clear input and output', 'tool.css-minify.bar.clear': 'Clear',
    'tool.css-minify.label.indent': 'Indent width', 'tool.css-minify.indent.2': '2 spaces', 'tool.css-minify.indent.4': '4 spaces',
    'tool.css-minify.hint.limit': '200KB input limit; unclosed comments or quotes report their line number in place',
    'tool.css-minify.pane.src': 'CSS Input', 'tool.css-minify.pane.out': 'Result (CSS)',
    'tool.css-minify.placeholder.src': '/* Paste CSS here … */', 'tool.css-minify.fence.css': 'CSS · Copy-ready',
    'tool.css-minify.stat.ready': 'Ready',
    'tool.css-minify.sample': '/*! Important: kept after minify */\n.card {\n  color: red;   /* normal comment: dropped */\n  content: "a  b";\n  background: url("img/a b.png");\n}\n',
    'tool.css-minify.err.size': 'Input is {size}KB, over the 200KB limit; please split it up',
    'tool.css-minify.err.empty': 'CSS input is empty; paste content or click "Clear" and try again',
    'tool.css-minify.err.unclosedComment': 'Unclosed /* comment on line {line}; please add */ and retry',
    'tool.css-minify.err.unclosedString': 'Unclosed string ({q}) on line {line}; please add the matching quote',
    'tool.css-minify.err.unclosedUrl': 'Unclosed url() on line {line}; please add the closing parenthesis',
    'tool.css-minify.stat.result': '{mode}: {before} → {after} chars{pctPart}; {kept} /*! comments kept',
    'tool.css-minify.stat.pct': ' ({pct}% smaller)',
    'tool.css-minify.label.min': 'Minified', 'tool.css-minify.label.fmt': 'Formatted',
    'tool.css-minify.stat.cleared': 'Cleared; paste CSS then click "Minify" or "Format"',

    'tool.ua-parser.tags': 'ua,user-agent,浏览器识别,browser,前端,frontend',
    'tool.ua-parser.name': 'User-Agent Parser',
    'tool.ua-parser.desc': 'Paste a UA to get browser / version / engine / OS / device',
    'tool.ua-parser.title': 'User-Agent Parser',
    'tool.ua-parser.workDesc': 'Ordered regex rules: special shells first, then main browsers; unknown values stay "Unknown" instead of guessing.',
    'tool.ua-parser.badge': 'Local · No upload · Zero API',
    'tool.ua-parser.bar.runTitle': 'Parse UA', 'tool.ua-parser.bar.run': 'Parse',
    'tool.ua-parser.bar.copyTitle': 'Copy JSON result', 'tool.ua-parser.bar.copy': 'Copy JSON',
    'tool.ua-parser.bar.clearTitle': 'Clear input and output', 'tool.ua-parser.bar.clear': 'Clear',
    'tool.ua-parser.label.ua': 'User-Agent string (8KB limit)', 'tool.ua-parser.placeholder.ua': 'Paste a User-Agent string…',
    'tool.ua-parser.label.demo': 'Sample UAs (sample data)', 'tool.ua-parser.demo.choose': 'Choose a sample…',
    'tool.ua-parser.demo.chrome': 'Chrome (sample data)', 'tool.ua-parser.demo.safari': 'Safari (sample data)',
    'tool.ua-parser.demo.wechat': 'WeChat (sample data)', 'tool.ua-parser.demo.android': 'Android (sample data)',
    'tool.ua-parser.bar.curTitle': 'Read navigator.userAgent', 'tool.ua-parser.bar.cur': 'Use my browser UA',
    'tool.ua-parser.pane.result': 'Parsed result', 'tool.ua-parser.pane.json': 'JSON (JSON)', 'tool.ua-parser.fence.json': 'JSON · Copy-ready',
    'tool.ua-parser.stat.ready': 'Ready',
    'tool.ua-parser.table.item': 'Field', 'tool.ua-parser.table.result': 'Value',
    'tool.ua-parser.labels.browser': 'Browser', 'tool.ua-parser.labels.version': 'Version',
    'tool.ua-parser.labels.engine': 'Engine', 'tool.ua-parser.labels.os': 'OS', 'tool.ua-parser.labels.device': 'Device',
    'tool.ua-parser.err.size': 'UA is {n} characters, over the 8KB limit; please paste a shorter string',
    'tool.ua-parser.err.empty': 'UA is empty; paste a string, pick a sample, or click "Use my browser UA"',
    'tool.ua-parser.stat.parsed': 'Parsed: {n}/5 fields recognized{unknownNote}',
    'tool.ua-parser.stat.unknownNote': '; unrecognized fields are "Unknown", no guessing',
    'tool.ua-parser.stat.demo': 'Sample data loaded (not a real UA) → review the result and click "Copy JSON"',
    'tool.ua-parser.stat.current': 'Read the current browser UA (real data) → result is ready to copy',
    'tool.ua-parser.stat.cleared': 'Cleared; paste a UA or pick a sample',
    'tool.ua-parser.stat.initDemo': 'Sample data loaded (Chrome sample, not a real UA) → switch samples or paste a real UA',

    'tool.http-status.tags': '状态码,http,status,404,500,前端,frontend',
    'tool.http-status.name': 'HTTP Status Code Reference',
    'tool.http-status.desc': '1xx–5xx codes / aliases / scenarios / troubleshooting',
    'tool.http-status.title': 'HTTP Status Code Reference',
    'tool.http-status.workDesc': '{n} built-in common codes; filter instantly by number or keyword.',
    'tool.http-status.badge': 'Local · No upload · Zero API',
    'tool.http-status.bar.copyTitle': 'Copy the selected entry', 'tool.http-status.bar.copy': 'Copy entry',
    'tool.http-status.label.search': 'Search (code / alias / meaning / scenario, case-insensitive)',
    'tool.http-status.placeholder.kw': 'e.g. 404 / redirect / cache',
    'tool.http-status.chip.all': 'All',
    'tool.http-status.stat.ready': 'Ready',
    'tool.http-status.entry.meaning': 'Scenario: ', 'tool.http-status.entry.fix': 'Troubleshoot: ',
    'tool.http-status.noMatch.hint': 'No status code matches "{kw}"; try keywords like 404 / redirect',
    'tool.http-status.stat.noMatch': 'No matches · try keywords like 404 / redirect / cache',
    'tool.http-status.mini.copy': 'Copy', 'tool.http-status.mini.title': 'Copy this status code entry',
    'tool.http-status.card.meaning': 'Meaning: ', 'tool.http-status.card.scene': 'Scenario: ', 'tool.http-status.card.fix': 'Check: ',
    'tool.http-status.stat.selected': 'Selected HTTP {code} {alias}; click "Copy entry" to take it',
    'tool.http-status.stat.count': '{n} entries{catPart}{kwPart}; click a card to select',
    'tool.http-status.stat.catPart': ' ({cat})', 'tool.http-status.stat.kwPart': ' · keyword "{kw}"',
    'tool.http-status.stat.none': 'Nothing to copy; adjust the search term or category first',
    'tool.http-status.stat.copied': 'Copied HTTP {code} {alias}',

    'tool.semver-compare.tags': 'semver,版本号,版本比较,npm,version,前端,frontend',
    'tool.semver-compare.name': 'npm Version Comparer',
    'tool.semver-compare.desc': 'Compare two versions, sort a version list, with prerelease support',
    'tool.semver-compare.title': 'npm Version Comparer',
    'tool.semver-compare.workDesc': 'Parses major.minor.patch[-prerelease][+build]; +build is ignored in comparison.',
    'tool.semver-compare.badge': 'Local · No upload · Zero API',
    'tool.semver-compare.bar.cmpTitle': 'Compare version A and B', 'tool.semver-compare.bar.cmp': 'Compare',
    'tool.semver-compare.bar.sortTitle': 'Sort the version list', 'tool.semver-compare.bar.sort': 'Sort list',
    'tool.semver-compare.bar.copyTitle': 'Copy comparison and sorting results', 'tool.semver-compare.bar.copy': 'Copy results',
    'tool.semver-compare.bar.clearTitle': 'Clear input and output', 'tool.semver-compare.bar.clear': 'Clear',
    'tool.semver-compare.label.a': 'Version A', 'tool.semver-compare.label.b': 'Version B',
    'tool.semver-compare.label.incPre': 'Compare prerelease',
    'tool.semver-compare.label.list': 'Version list (one per line, 500-line limit)',
    'tool.semver-compare.pane.cmp': 'A vs B', 'tool.semver-compare.pane.sort': 'Sorted',
    'tool.semver-compare.fence.cmp': 'Comparison', 'tool.semver-compare.fence.sort': 'Sorted result',
    'tool.semver-compare.stat.ready': 'Ready · calculates as you type',
    'tool.semver-compare.err.range': 'Range operators are not supported; enter an exact version (e.g. 1.2.3)',
    'tool.semver-compare.err.format': 'Version must be x.y.z, optionally with -prerelease; please fix it',
    'tool.semver-compare.err.pre': 'Prerelease identifiers may only contain letters, digits and hyphens, separated by dots',
    'tool.semver-compare.stat.vA': 'Version A: ', 'tool.semver-compare.stat.vB': 'Version B: ',
    'tool.semver-compare.cmp.gt': 'A is newer than B', 'tool.semver-compare.cmp.lt': 'A is older than B', 'tool.semver-compare.cmp.eq': 'A equals B',
    'tool.semver-compare.note.ignorePre': 'prerelease differences ignored by config', 'tool.semver-compare.note.build': '+build ignored in comparison',
    'tool.semver-compare.stat.cmpDone': 'Compared: {a} {rel} {b}',
    'tool.semver-compare.err.listLimit': 'Version list has {n} lines, over the 500-line limit; please split it up',
    'tool.semver-compare.err.line': 'Line {n} "{v}": ',
    'tool.semver-compare.sort.empty': '(no valid versions)',
    'tool.semver-compare.stat.invalid': '{n} invalid lines skipped: {first}{more}; version must be x.y.z with optional -prerelease',
    'tool.semver-compare.stat.invalidMore': ' etc.',
    'tool.semver-compare.stat.listEmpty': 'Version list is empty; enter one version per line',
    'tool.semver-compare.stat.sorted': 'Sorted {n} versions ({mode} prerelease; +build ignored)',
    'tool.semver-compare.stat.preOn': 'including', 'tool.semver-compare.stat.preOff': 'ignoring',
    'tool.semver-compare.stat.cleared': 'Cleared; enter exact versions (^ / ~ ranges are not supported)'
  };
  if (typeof T.i18n.add === 'function') { T.i18n.add('zh', ZH); T.i18n.add('en', EN); }

  // —— 通用小工具（标识符统一小驼峰，界面文案统一中文）——
  const q = (root, sel) => root.querySelector(sel);
  const qa = (root, sel) => Array.from(root.querySelectorAll(sel));
  const setStat = (root, msg, cls) => {
    const st = q(root, '#st');
    if (!st) return;
    st.textContent = msg;
    st.className = 'stat' + (cls ? ' ' + cls : '');
  };
  const debounce = (fn, ms) => {
    let timer = null;
    return function () {
      const ctx = this, args = arguments;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => { timer = null; fn.apply(ctx, args); }, ms || 150);
    };
  };
  // 代码块：语言标签 + pre.fence，内容一律在 init 里用 textContent 写入
  const fence = (lang, id, label) =>
    '<div class="fence-hd">' + (label || lang) + '</div><pre class="fence" id="' + id + '">—</pre>';
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const readNum = (el, fallback) => {
    const v = parseFloat(el && el.value);
    return isFinite(v) ? v : fallback;
  };
  const fmtNum = n => {
    if (!isFinite(n)) return '—';
    const r = Math.round(n * 1e6) / 1e6;
    return String(parseFloat(r.toFixed(6)));
  };

  // —— 颜色转换：HEX / RGB / HSL 互转（纯本地）——
  const hexToRgb = hex => {
    const s = String(hex == null ? '' : hex).trim().replace(/^#/, '');
    if (/^[0-9a-f]{3}$/i.test(s)) {
      return { r: parseInt(s[0] + s[0], 16), g: parseInt(s[1] + s[1], 16), b: parseInt(s[2] + s[2], 16) };
    }
    if (/^[0-9a-f]{6}$/i.test(s)) {
      return { r: parseInt(s.slice(0, 2), 16), g: parseInt(s.slice(2, 4), 16), b: parseInt(s.slice(4, 6), 16) };
    }
    return null;
  };
  const rgbToHex = (r, g, b) => '#' + [r, g, b]
    .map(x => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0')).join('');
  const rgbToHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let h = 0;
    if (d) {
      if (mx === r) h = ((g - b) / d) % 6;
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60; if (h < 0) h += 360;
    }
    const l = (mx + mn) / 2;
    const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    return { h: h, s: s, l: l };
  };
  const hslToRgb = (h, s, l) => {
    h = ((h % 360) + 360) % 360; s = clamp(s, 0, 1); l = clamp(l, 0, 1);
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  };
  const parseColor = str => {
    const s = String(str == null ? '' : str).trim();
    let rgb = null;
    if (s.charAt(0) === '#') rgb = hexToRgb(s);
    else if (/^rgba?\(/i.test(s)) {
      const m = s.match(/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);
      if (m) rgb = { r: +m[1], g: +m[2], b: +m[3] };
    } else if (/^hsla?\(/i.test(s)) {
      const m = s.match(/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*%\s*,\s*(-?\d+(?:\.\d+)?)\s*%/);
      if (m) rgb = hslToRgb(+m[1], +m[2] / 100, +m[3] / 100);
    }
    if (!rgb || [rgb.r, rgb.g, rgb.b].some(x => !isFinite(x))) return null;
    rgb = { r: clamp(Math.round(rgb.r), 0, 255), g: clamp(Math.round(rgb.g), 0, 255), b: clamp(Math.round(rgb.b), 0, 255) };
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    return {
      r: rgb.r, g: rgb.g, b: rgb.b,
      hex: rgbToHex(rgb.r, rgb.g, rgb.b),
      rgb: 'rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')',
      hsl: 'hsl(' + Math.round(hsl.h) + ', ' + Math.round(hsl.s * 100) + '%, ' + Math.round(hsl.l * 100) + '%)'
    };
  };

  // ============================================================
  // 1. CSS 单位转换
  // ============================================================
  const UNIT_KEYS = ['px', 'rem', 'em', 'vw', 'vh', '%'];
  T.register({
    id: 'css-unit', name: T.i18n.t('tool.css-unit.name', 'CSS 单位转换'), desc: T.i18n.t('tool.css-unit.desc', 'px / rem / em / vw / vh / % 互转，基准字号与视口可设'),
    icon: 'U', tags: T.i18n.t('tool.css-unit.tags', 'css,单位,unit,rem,vw,px,前端,frontend').split(','), category: 'frontend',
    html: U.work({
      title: I('tool.css-unit.title', 'CSS 单位转换'), desc: I('tool.css-unit.workDesc', '输入数值与源单位，实时给出全部等值；em 假设父级字号=根字号，% 按视口估算。'),
      badge: I('tool.css-unit.badge', '本地运行 · 不上传 · 零 API'),
      bar: '<button class="btn pri" data-a="run" title="' + I('tool.css-unit.bar.runTitle', '立即换算') + '">' + I('tool.css-unit.bar.run', '转换') + '</button>' +
        '<button class="btn" data-a="swap" title="' + I('tool.css-unit.bar.swapTitle', '把首个目标单位设为源单位') + '">' + I('tool.css-unit.bar.swap', '交换源/目标') + '</button>' +
        '<button class="btn" data-a="copy" title="' + I('tool.css-unit.bar.copyTitle', '复制生成的 CSS') + '">' + I('tool.css-unit.bar.copy', '复制 CSS') + '</button>' +
        '<button class="btn danger" data-a="clear" title="' + I('tool.css-unit.bar.clearTitle', '清空输入与输出') + '">' + I('tool.css-unit.bar.clear', '清空') + '</button>',
      html: '<div class="row">' +
        '<div class="field" style="width:150px"><label>' + I('tool.css-unit.label.num', '数值') + '</label><input class="inp" id="num" type="number" value="16" step="any"></div>' +
        '<div class="field" style="width:130px"><label>' + I('tool.css-unit.label.from', '源单位') + '</label><select class="sel" id="from">' +
        UNIT_KEYS.map(u => '<option value="' + u + '">' + u + '</option>').join('') + '</select></div>' +
        '<div class="field" style="width:140px"><label>' + I('tool.css-unit.label.root', '根字号(px)') + '</label><input class="inp" id="root" type="number" value="16" min="1"></div>' +
        '<div class="field" style="width:140px"><label>' + I('tool.css-unit.label.vw', '视口宽(px)') + '</label><input class="inp" id="vw" type="number" value="1920" min="1"></div>' +
        '<div class="field" style="width:140px"><label>' + I('tool.css-unit.label.vh', '视口高(px)') + '</label><input class="inp" id="vh" type="number" value="1080" min="1"></div>' +
        '</div>' +
        '<div class="row"><span class="field"><label>' + I('tool.css-unit.label.targets', '目标单位（可多选）') + '</label></span>' +
        UNIT_KEYS.map(u => '<label class="chk"><input type="checkbox" class="tgt" value="' + u + '"' +
          (u === 'rem' || u === 'vw' || u === 'vh' ? ' checked' : '') + '> ' + u + '</label>').join('') +
        '</div>' +
        U.panes(
          { label: I('tool.css-unit.pane.eq', '等值表'), actions: '<button class="mini" data-a="copyTbl">' + I('tool.css-unit.pane.copyTbl', '复制表格') + '</button>', body: '<div class="pane-bd"><div id="unitTbl"></div></div>' },
          { label: I('tool.css-unit.pane.css', 'CSS 声明（CSS）'), actions: '<button class="mini" data-a="copy">' + I('tool.common.copy', '复制') + '</button>', body: '<div class="pane-bd">' + fence('css', 'cssOut', I('tool.css-unit.fence.css', 'CSS · 可直接复制')) + '</div>' }
        ) +
        '<div class="stat" id="st">' + I('tool.css-unit.stat.ready', '就绪 · 输入即实时换算') + '</div>'
    }),
    init(root) {
      let cssText = '';
      const render = () => {
        const numEl = q(root, '#num'), num = readNum(numEl, NaN);
        if (!isFinite(num) || num < 0 || num > 1e6) {
          setStat(root, I('tool.css-unit.err.invalidNum', '数值需为 0 ~ 1,000,000 之间的数字；当前「{v}」无效，请修正后重试', { v: numEl.value }), 'err');
          q(root, '#unitTbl').replaceChildren();
          q(root, '#cssOut').textContent = '—';
          cssText = '';
          return;
        }
        let rootSize = readNum(q(root, '#root'), 16);
        let vw = readNum(q(root, '#vw'), 1920);
        let vh = readNum(q(root, '#vh'), 1080);
        const fixed = [];
        if (!(rootSize > 0)) { rootSize = 16; fixed.push(I('tool.css-unit.fixed.root', '根字号')); }
        if (!(vw > 0)) { vw = 1920; fixed.push(I('tool.css-unit.fixed.vw', '视口宽')); }
        if (!(vh > 0)) { vh = 1080; fixed.push(I('tool.css-unit.fixed.vh', '视口高')); }
        const from = q(root, '#from').value;
        const toPx = {
          px: num, rem: num * rootSize, em: num * rootSize,
          vw: num * vw / 100, vh: num * vh / 100, '%': num * vw / 100
        };
        const base = toPx[from];
        const values = {};
        UNIT_KEYS.forEach(u => {
          if (u === 'px') values[u] = base;
          else if (u === 'rem' || u === 'em') values[u] = base / rootSize;
          else if (u === 'vw' || u === '%') values[u] = base / vw * 100;
          else values[u] = base / vh * 100;
        });
        const refs = {
          px: I('tool.css-unit.ref.px', '绝对单位'), rem: I('tool.css-unit.ref.rem', '相对根字号'), em: I('tool.css-unit.ref.em', '父级字号=根字号'),
          vw: I('tool.css-unit.ref.vw', '相对视口宽'), vh: I('tool.css-unit.ref.vh', '相对视口高'), '%': I('tool.css-unit.ref.pct', '相对父级，按视口估算')
        };
        q(root, '#unitTbl').replaceChildren(U.table([
          I('tool.css-unit.table.unit', '单位'), I('tool.css-unit.table.value', '等值'), I('tool.css-unit.table.ref', '参照')
        ], UNIT_KEYS.map(u => [u, fmtNum(values[u]), refs[u]])));
        const picked = qa(root, '.tgt').filter(x => x.checked).map(x => x.value);
        const lines = [
          I('tool.css-unit.css.header', '/* 基准：根字号 {root}px，视口 {vw}×{vh}；em 假设父级字号=根字号；% 相对父级，此处按视口估算 */', { root: rootSize, vw: vw, vh: vh }),
          ':root {'
        ];
        picked.forEach(u => {
          const note = u === 'em' ? I('tool.css-unit.css.noteEm', ' /* 父级字号=根字号 */') : (u === '%' ? I('tool.css-unit.css.notePct', ' /* 相对父级，按视口估算 */') : '');
          lines.push('  --size-' + (u === '%' ? 'pct' : u) + ': ' + fmtNum(values[u]) + u + ';' + note);
        });
        if (!picked.length) lines.push(I('tool.css-unit.css.noTarget', '  /* 请至少勾选一个目标单位 */'));
        lines.push('}');
        lines.push(I('tool.css-unit.css.usage', '/* 用法：.demo { width: var(--size-{key}); } */', { key: picked[0] === '%' ? 'pct' : (picked[0] || 'px') }));
        cssText = lines.join('\n');
        q(root, '#cssOut').textContent = cssText;
        let msg = I('tool.css-unit.stat.converted', '已换算：{v}{from} ≈ {base}px', { v: num, from: from, base: fmtNum(base) });
        if (fixed.length) msg += I('tool.css-unit.stat.fallback', '；{list} ≤0，已回落默认值', { list: fixed.join('/') });
        setStat(root, msg, fixed.length ? 'warn' : 'ok');
      };
      const live = debounce(render, 150);
      qa(root, '#num, #from, #root, #vw, #vh, .tgt').forEach(el => {
        el.addEventListener('input', live);
        el.addEventListener('change', live);
      });
      q(root, '[data-a="run"]').onclick = render;
      q(root, '[data-a="swap"]').onclick = () => {
        const fromEl = q(root, '#from');
        const picked = qa(root, '.tgt').filter(x => x.checked);
        const old = fromEl.value;
        const next = picked.length ? picked[0].value : old;
        fromEl.value = next;
        qa(root, '.tgt').forEach(x => { x.checked = (x.value === old); });
        render();
        setStat(root, I('tool.css-unit.stat.swapped', '已交换：源单位 {a}，目标仅保留 {b}', { a: next, b: old }), 'ok');
      };
      q(root, '[data-a="copy"]').onclick = () => U.copy(cssText);
      q(root, '[data-a="copyTbl"]').onclick = () => {
        const rows = qa(root, '#unitTbl tbody tr')
          .map(tr => Array.from(tr.children).map(td => td.textContent).join('\t')).join('\n');
        U.copy(I('tool.css-unit.copy.header', '单位\t等值\t参照\n') + rows);
      };
      q(root, '[data-a="clear"]').onclick = () => {
        q(root, '#num').value = '';
        q(root, '#unitTbl').replaceChildren();
        q(root, '#cssOut').textContent = '—';
        cssText = '';
        setStat(root, I('tool.css-unit.stat.cleared', '已清空；请重新输入数值后点「转换」'));
      };
      render();
    }
  });

  // ============================================================
  // 2. 颜色与渐变生成（不提供 PNG 导出：纯 CSS 输出，无需 canvas）
  // ============================================================
  const STOP_COLORS = ['#22d3ee', '#818cf8', '#f472b6', '#fbbf24'];
  T.register({
    id: 'color-gradient', name: T.i18n.t('tool.color-gradient.name', '颜色与渐变生成'), desc: T.i18n.t('tool.color-gradient.desc', 'HEX / RGB / HSL 互转 + 线性/径向渐变 CSS'),
    icon: '◐', tags: T.i18n.t('tool.color-gradient.tags', '渐变,gradient,配色,颜色,color,hex,rgb,hsl,前端,frontend').split(','), category: 'frontend',
    html: U.work({
      title: I('tool.color-gradient.title', '颜色与渐变生成'), desc: I('tool.color-gradient.workDesc', '单色三格式实时互转；2–4 个色标生成线性/径向渐变。随机配色使用 crypto.getRandomValues。'),
      badge: I('tool.color-gradient.badge', '本地运行 · 不上传 · 零 API'),
      bar: '<button class="btn pri" data-a="gen" title="' + I('tool.color-gradient.bar.genTitle', '生成渐变 CSS') + '">' + I('tool.color-gradient.bar.gen', '生成渐变') + '</button>' +
        '<button class="btn" data-a="rand" title="' + I('tool.color-gradient.bar.randTitle', '用加密随机数生成 HSL 配色') + '">' + I('tool.color-gradient.bar.rand', '随机配色') + '</button>' +
        '<button class="btn" data-a="copy" title="' + I('tool.color-gradient.bar.copyTitle', '复制渐变 CSS') + '">' + I('tool.color-gradient.bar.copy', '复制 CSS') + '</button>',
      html: '<div class="row"><span class="field"><label>' + I('tool.color-gradient.label.convert', '单色互转（改任一格，另两格同步）') + '</label></span></div>' +
        '<div class="row">' +
        '<div class="field" style="flex:1;min-width:150px"><label>HEX</label><input class="inp" id="hexIn" value="#22d3ee"></div>' +
        '<div class="field" style="flex:1;min-width:180px"><label>RGB</label><input class="inp" id="rgbIn" value="rgb(34, 211, 238)"></div>' +
        '<div class="field" style="flex:1;min-width:180px"><label title="' + I('tool.color-gradient.hsl.title', 'HSL 为整数近似值，往返转换可能有 1–2 级色差') + '">' + I('tool.color-gradient.label.hsl', 'HSL（整数近似）') + '</label><input class="inp" id="hslIn" value="hsl(187, 92%, 53%)"></div>' +
        '<div class="field" style="width:64px"><label>' + I('tool.color-gradient.label.preview', '预览') + '</label><div id="convSw" style="height:38px;border:1px solid var(--line);border-radius:8px;background:#22d3ee"></div></div>' +
        '<button class="btn" data-a="toStop" title="' + I('tool.color-gradient.bar.toStopTitle', '把当前颜色设为色标 1') + '">' + I('tool.color-gradient.bar.toStop', '用作色标 1') + '</button>' +
        '</div>' +
        '<div class="row">' +
        '<div class="field" style="width:130px"><label>' + I('tool.color-gradient.label.stops', '色标数量') + '</label><select class="sel" id="stopCount">' +
        [2, 3, 4].map(n => '<option value="' + n + '"' + (n === 3 ? ' selected' : '') + '>' + I('tool.color-gradient.stop.n', '{n} 个', { n: n }) + '</option>').join('') + '</select></div>' +
        '<div class="field" style="width:130px"><label>' + I('tool.color-gradient.label.type', '类型') + '</label><select class="sel" id="gradType">' +
        '<option value="linear">linear</option><option value="radial">radial</option></select></div>' +
        '<div class="field" style="width:110px"><label>' + I('tool.color-gradient.label.angle', '角度(deg)') + '</label><input class="inp" id="angle" type="number" value="90"></div>' +
        '<div class="field" style="width:110px"><label>' + I('tool.color-gradient.label.radius', '圆角(px)') + '</label><input class="inp" id="radius" type="number" value="12"></div>' +
        '<div class="field" style="width:110px"><label>' + I('tool.color-gradient.label.pw', '预览宽(px)') + '</label><input class="inp" id="pW" type="number" value="480"></div>' +
        '<div class="field" style="width:110px"><label>' + I('tool.color-gradient.label.ph', '预览高(px)') + '</label><input class="inp" id="pH" type="number" value="180"></div>' +
        '</div>' +
        '<div class="row" id="stopRows">' +
        STOP_COLORS.map((c, i) =>
          '<div class="field stopRow" data-i="' + i + '" style="flex:1;min-width:190px"><label>' + I('tool.color-gradient.stop.label', '色标 {n} · 位置%', { n: i + 1 }) + '</label>' +
          '<div class="row" style="margin:0;gap:6px">' +
          '<input type="color" class="stopPick" value="' + c + '" title="' + I('tool.color-gradient.stop.pickTitle', '选色') + '" style="width:50px;height:38px;padding:0;border:1px solid var(--line2);border-radius:8px;background:transparent;cursor:pointer">' +
          '<input class="inp stopHex" value="' + c + '" title="' + I('tool.color-gradient.stop.hexTitle', 'HEX 色值') + '" style="flex:1;min-width:76px">' +
          '<input class="inp stopPos" type="number" min="0" max="100" value="' + Math.round(i * 100 / (STOP_COLORS.length - 1)) + '" title="' + I('tool.color-gradient.stop.posTitle', '位置 0–100') + '" style="width:62px">' +
          '</div></div>').join('') +
        '</div>' +
        U.panes(
          { label: I('tool.color-gradient.pane.preview', '渐变预览'), actions: '<button class="mini" data-a="copyList">' + I('tool.color-gradient.pane.copyList', '复制色值') + '</button>', body: '<div class="pane-bd"><div id="preview" style="height:180px;border:1px solid var(--line);border-radius:12px;max-width:100%"></div><pre class="fence" id="stopList" style="margin-top:12px">—</pre></div>' },
          { label: I('tool.color-gradient.pane.css', 'CSS 代码（CSS）'), actions: '<button class="mini" data-a="copy">' + I('tool.common.copy', '复制') + '</button>', body: '<div class="pane-bd">' + fence('css', 'gradOut', I('tool.color-gradient.fence.css', 'CSS · 可直接复制')) + '</div>' }
        ) +
        '<div class="stat" id="st">' + I('tool.color-gradient.stat.ready', '就绪 · 修改色标即实时预览') + '</div>'
    }),
    init(root) {
      let cssText = '', current = parseColor('#22d3ee');
      const rows = qa(root, '.stopRow');
      const syncConverter = (fromId) => {
        const src = q(root, '#' + fromId).value;
        const c = parseColor(src);
        if (!c) {
          setStat(root, I('tool.color-gradient.err.color', '颜色格式无法识别「{v}」；请用 #RRGGBB / rgb(r,g,b) / hsl(h,s%,l%) 之一', { v: src }), 'err');
          return;
        }
        current = c;
        q(root, '#hexIn').value = c.hex;
        q(root, '#rgbIn').value = c.rgb;
        q(root, '#hslIn').value = c.hsl;
        q(root, '#convSw').style.background = c.hex;
      };
      const generate = () => {
        const count = clamp(Math.round(readNum(q(root, '#stopCount'), 3)), 2, 4);
        if (count < 2) {
          setStat(root, I('tool.color-gradient.err.minStops', '色标至少 2 个才能生成渐变；当前 {n} 个，请增加后重试', { n: count }), 'err');
          return;
        }
        rows.forEach((row, i) => { row.hidden = i >= count; });
        const type = q(root, '#gradType').value;
        const angle = clamp(Math.round(readNum(q(root, '#angle'), 90)), 0, 360);
        const radius = clamp(Math.round(readNum(q(root, '#radius'), 12)), 0, 999);
        const pW = clamp(Math.round(readNum(q(root, '#pW'), 480)), 40, 2000);
        const pH = clamp(Math.round(readNum(q(root, '#pH'), 180)), 40, 2000);
        const pieces = [], notes = [], details = [];
        for (let i = 0; i < count; i++) {
          const row = rows[i];
          const pickEl = q(row, '.stopPick'), hexEl = q(row, '.stopHex'), posEl = q(row, '.stopPos');
          let c = parseColor(hexEl.value);
          if (!c) c = parseColor(pickEl.value);
          if (!c) c = parseColor(STOP_COLORS[i]);
          let pos = readNum(posEl, 0);
          if (!isFinite(pos)) pos = 0;
          const fixedPos = clamp(pos, 0, 100);
          if (fixedPos !== pos) notes.push(I('tool.color-gradient.note.clamp', '色标 {i} 位置 {pos}% 越界，已钳制为 {fixed}%', { i: i + 1, pos: pos, fixed: fixedPos }));
          posEl.value = String(fixedPos);
          pickEl.value = c.hex;
          hexEl.value = c.hex;
          pieces.push(c.hex + ' ' + fmtNum(fixedPos) + '%');
          details.push(I('tool.color-gradient.stop.detail', '色标 {i}: ', { i: i + 1 }) + c.hex + ' · ' + c.rgb + ' · ' + c.hsl + ' @ ' + fmtNum(fixedPos) + '%');
        }
        const gradient = type === 'linear'
          ? 'linear-gradient(' + angle + 'deg, ' + pieces.join(', ') + ')'
          : 'radial-gradient(circle at 50% 50%, ' + pieces.join(', ') + ')';
        const preview = q(root, '#preview');
        preview.style.backgroundImage = gradient;
        preview.style.borderRadius = radius + 'px';
        preview.style.width = pW + 'px';
        preview.style.height = pH + 'px';
        cssText = I('tool.color-gradient.css.header', '/* {n} 个色标 · {type} · 角度 {angle}deg */', { n: count, type: type, angle: angle }) + '\n' +
          '.gradient-demo {\n  background: ' + gradient + ';\n  border-radius: ' + radius + 'px;\n}';
        q(root, '#gradOut').textContent = cssText;
        q(root, '#stopList').textContent = details.join('\n');
        const msg = I('tool.color-gradient.stat.generated', '已生成 {n} 个色标的 {type} 渐变', { n: count, type: type }) +
          (notes.length ? I('tool.color-gradient.stat.sep', '；') + notes.join(I('tool.color-gradient.stat.sep', '；')) : I('tool.color-gradient.stat.posOk', '；位置均在 0–100 范围内'));
        setStat(root, msg, notes.length ? 'warn' : 'ok');
      };
      const live = debounce(generate, 150);
      qa(root, '#stopCount, #gradType, #angle, #radius, #pW, #pH, .stopPick, .stopHex, .stopPos').forEach(el => {
        el.addEventListener('input', live);
        el.addEventListener('change', live);
      });
      ['hexIn', 'rgbIn', 'hslIn'].forEach(id => {
        q(root, '#' + id).addEventListener('input', debounce(() => syncConverter(id), 150));
      });
      q(root, '[data-a="gen"]').onclick = generate;
      q(root, '[data-a="rand"]').onclick = () => {
        const count = clamp(Math.round(readNum(q(root, '#stopCount'), 3)), 2, 4);
        const bytes = new Uint8Array(count * 3);
        crypto.getRandomValues(bytes);
        const gap = 360 / count;
        for (let i = 0; i < count; i++) {
          const h = (i * gap + bytes[i * 3] % 30) % 360;
          const s = (55 + bytes[i * 3 + 1] % 30) / 100;
          const l = (45 + bytes[i * 3 + 2] % 20) / 100;
          const rgb = hslToRgb(h, s, l);
          const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
          q(rows[i], '.stopPick').value = hex;
          q(rows[i], '.stopHex').value = hex;
          q(rows[i], '.stopPos').value = String(Math.round(i * 100 / (count - 1)));
        }
        generate();
        setStat(root, I('tool.color-gradient.stat.random', '已用 crypto.getRandomValues 生成 {n} 组 HSL 配色（随机源为浏览器加密随机数）', { n: count }), 'ok');
      };
      q(root, '[data-a="toStop"]').onclick = () => {
        if (!current) syncConverter('hexIn');
        if (!current) return;
        q(rows[0], '.stopPick').value = current.hex;
        q(rows[0], '.stopHex').value = current.hex;
        generate();
        setStat(root, I('tool.color-gradient.stat.toStop', '已将 {hex} 设为色标 1，渐变已更新', { hex: current.hex }), 'ok');
      };
      q(root, '[data-a="copy"]').onclick = () => U.copy(cssText);
      q(root, '[data-a="copyList"]').onclick = () => U.copy(q(root, '#stopList').textContent);
      syncConverter('hexIn');
      generate();
    }
  });

  // ============================================================
  // 3. Flex / Grid 代码生成
  // ============================================================
  T.register({
    id: 'flex-grid', name: T.i18n.t('tool.flex-grid.name', 'Flex / Grid 代码生成'), desc: T.i18n.t('tool.flex-grid.desc', '勾选配置生成 Flex / Grid 容器与子项 CSS + HTML 骨架'),
    icon: '▦', tags: T.i18n.t('tool.flex-grid.tags', 'flex,grid,布局,layout,css,前端,frontend').split(','), category: 'frontend',
    html: U.work({
      title: I('tool.flex-grid.title', 'Flex / Grid 代码生成'), desc: I('tool.flex-grid.workDesc', '纯配置生成 CSS 与 HTML 骨架；输出不含 vendor prefix。'),
      badge: I('tool.flex-grid.badge', '本地运行 · 不上传 · 零 API'),
      bar: '<button class="btn pri" data-a="css" title="' + I('tool.flex-grid.bar.cssTitle', '生成 CSS') + '">' + I('tool.flex-grid.bar.css', '生成 CSS') + '</button>' +
        '<button class="btn" data-a="html" title="' + I('tool.flex-grid.bar.htmlTitle', '生成 HTML 骨架') + '">' + I('tool.flex-grid.bar.html', '生成 HTML 骨架') + '</button>' +
        '<button class="btn" data-a="copy" title="' + I('tool.flex-grid.bar.copyTitle', '复制 CSS 与 HTML 全部内容') + '">' + I('tool.flex-grid.bar.copy', '复制全部') + '</button>' +
        '<button class="btn danger" data-a="clear" title="' + I('tool.flex-grid.bar.clearTitle', '清空输出') + '">' + I('tool.flex-grid.bar.clear', '清空') + '</button>',
      html: '<div class="tabs" id="tabs"><button class="tab on" data-mode="flex">' + I('tool.flex-grid.tab.flex', 'Flex') + '</button><button class="tab" data-mode="grid">' + I('tool.flex-grid.tab.grid', 'Grid') + '</button></div>' +
        '<div class="row" id="flexCfg" style="margin-top:16px">' +
        '<div class="field" style="width:160px"><label>' + I('tool.flex-grid.label.dir', 'direction') + '</label><select class="sel" id="dir">' +
        ['row', 'row-reverse', 'column', 'column-reverse'].map(v => '<option>' + v + '</option>').join('') + '</select></div>' +
        '<div class="field" style="width:140px"><label>' + I('tool.flex-grid.label.wrap', 'wrap') + '</label><select class="sel" id="wrap">' +
        ['nowrap', 'wrap', 'wrap-reverse'].map(v => '<option>' + v + '</option>').join('') + '</select></div>' +
        '<div class="field" style="width:170px"><label>' + I('tool.flex-grid.label.justify', 'justify-content') + '</label><select class="sel" id="just">' +
        ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'].map(v => '<option>' + v + '</option>').join('') + '</select></div>' +
        '<div class="field" style="width:150px"><label>' + I('tool.flex-grid.label.align', 'align-items') + '</label><select class="sel" id="align">' +
        ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'].map(v => '<option>' + v + '</option>').join('') + '</select></div>' +
        '<div class="field" style="width:110px"><label>' + I('tool.flex-grid.label.gap', 'gap(px)') + '</label><input class="inp" id="fgap" type="number" value="12" min="0"></div>' +
        '</div>' +
        '<div class="row" id="gridCfg" style="margin-top:16px" hidden>' +
        '<div class="field" style="width:120px"><label>' + I('tool.flex-grid.label.cols', '列数 1–12') + '</label><input class="inp" id="cols" type="number" value="3" min="1" max="12"></div>' +
        '<div class="field" style="flex:1;min-width:200px"><label>' + I('tool.flex-grid.label.gtpl', '自定义 grid-template-columns（可空）') + '</label><input class="inp" id="gtpl" placeholder="' + I('tool.flex-grid.placeholder.gtpl', '如 repeat(3, 1fr) 或 200px 1fr 2fr') + '"></div>' +
        '<div class="field" style="width:120px"><label>' + I('tool.flex-grid.label.rgap', 'row-gap(px)') + '</label><input class="inp" id="rgap" type="number" value="12" min="0"></div>' +
        '<div class="field" style="width:130px"><label>' + I('tool.flex-grid.label.cgap', 'column-gap(px)') + '</label><input class="inp" id="cgap" type="number" value="12" min="0"></div>' +
        '<div class="field" style="width:150px"><label>' + I('tool.flex-grid.label.ji', 'justify-items') + '</label><select class="sel" id="ji">' +
        ['stretch', 'start', 'center', 'end'].map(v => '<option>' + v + '</option>').join('') + '</select></div>' +
        '<div class="field" style="width:150px"><label>' + I('tool.flex-grid.label.ai', 'align-items') + '</label><select class="sel" id="ai">' +
        ['stretch', 'start', 'center', 'end'].map(v => '<option>' + v + '</option>').join('') + '</select></div>' +
        '</div>' +
        U.panes(
          { label: I('tool.flex-grid.pane.css', 'CSS（CSS）'), actions: '<button class="mini" data-a="copyCss">' + I('tool.common.copy', '复制') + '</button>', body: '<div class="pane-bd">' + fence('css', 'cssOut', I('tool.flex-grid.fence.css', 'CSS · 可直接复制')) + '</div>' },
          { label: I('tool.flex-grid.pane.html', 'HTML 骨架（HTML）'), actions: '<button class="mini" data-a="copyHtml">' + I('tool.common.copy', '复制') + '</button>', body: '<div class="pane-bd">' + fence('html', 'htmlOut', I('tool.flex-grid.fence.html', 'HTML · 可直接复制')) + '</div>' }
        ) +
        '<div class="stat" id="st">' + I('tool.flex-grid.stat.ready', '就绪 · 修改配置即实时生成') + '</div>'
    }),
    init(root) {
      let mode = 'flex', cssText = '', htmlText = '';
      const skeleton = n => '<div class="container">\n' +
        Array.from({ length: n }, (_, i) => '  <div class="item">' + (i + 1) + '</div>').join('\n') + '\n</div>';
      const generate = () => {
        const notes = [];
        if (mode === 'flex') {
          const gap = clamp(readNum(q(root, '#fgap'), 12), 0, 9999);
          cssText = '.container {\n' +
            '  display: flex;\n' +
            '  flex-direction: ' + q(root, '#dir').value + ';\n' +
            '  flex-wrap: ' + q(root, '#wrap').value + ';\n' +
            '  justify-content: ' + q(root, '#just').value + ';\n' +
            '  align-items: ' + q(root, '#align').value + ';\n' +
            '  gap: ' + fmtNum(gap) + 'px;\n' +
            '}\n\n.item {\n  flex: 1 1 auto;\n}';
          htmlText = skeleton(3);
        } else {
          let cols = readNum(q(root, '#cols'), 3);
          if (!isFinite(cols)) cols = 3;
          const clamped = cols < 1 || cols > 12;
          cols = clamp(Math.round(cols), 1, 12);
          if (clamped) notes.push(I('tool.flex-grid.note.clampCols', '列数需在 1–12 之间，已钳制为 {n}', { n: cols }));
          const custom = q(root, '#gtpl').value.trim();
          let tpl;
          if (custom) {
            tpl = custom;
            notes.push(I('tool.flex-grid.note.custom', '自定义 grid-template 已原样输出，请自行验证语法'));
          } else tpl = 'repeat(' + cols + ', 1fr)';
          const rg = clamp(readNum(q(root, '#rgap'), 12), 0, 9999);
          const cg = clamp(readNum(q(root, '#cgap'), 12), 0, 9999);
          cssText = '.container {\n' +
            '  display: grid;\n' +
            '  grid-template-columns: ' + tpl + ';\n' +
            '  row-gap: ' + fmtNum(rg) + 'px;\n' +
            '  column-gap: ' + fmtNum(cg) + 'px;\n' +
            '  justify-items: ' + q(root, '#ji').value + ';\n' +
            '  align-items: ' + q(root, '#ai').value + ';\n' +
            '}\n\n.item {\n' + I('tool.flex-grid.css.itemComment', '  /* 子项样式 */') + '\n}';
          htmlText = skeleton(custom ? 3 : cols);
        }
        q(root, '#cssOut').textContent = cssText;
        q(root, '#htmlOut').textContent = htmlText;
        setStat(root, I('tool.flex-grid.stat.generated', '已生成 {mode} 的 CSS 与 HTML 骨架；输出不含 vendor prefix', { mode: mode.toUpperCase() }) +
          (notes.length ? I('tool.color-gradient.stat.sep', '；') + notes.join(I('tool.color-gradient.stat.sep', '；')) : ''), notes.length ? 'warn' : 'ok');
      };
      const live = debounce(generate, 150);
      qa(root, '#dir, #wrap, #just, #align, #fgap, #cols, #gtpl, #rgap, #cgap, #ji, #ai').forEach(el => {
        el.addEventListener('input', live);
        el.addEventListener('change', live);
      });
      qa(root, '#tabs .tab').forEach(tab => {
        tab.onclick = () => {
          mode = tab.dataset.mode;
          qa(root, '#tabs .tab').forEach(t => { t.classList.toggle('on', t === tab); });
          q(root, '#flexCfg').hidden = (mode !== 'flex');
          q(root, '#gridCfg').hidden = (mode !== 'grid');
          generate();
        };
      });
      q(root, '[data-a="css"]').onclick = () => { generate(); setStat(root, I('tool.flex-grid.stat.cssGen', 'CSS 已生成并可复制；{mode} 配置 · 输出不含 vendor prefix', { mode: mode.toUpperCase() }), 'ok'); };
      q(root, '[data-a="html"]').onclick = () => { generate(); setStat(root, I('tool.flex-grid.stat.htmlGen', 'HTML 骨架已生成并可复制；子项数量与配置一致'), 'ok'); };
      q(root, '[data-a="copy"]').onclick = () => U.copy(cssText + '\n\n' + htmlText);
      q(root, '[data-a="copyCss"]').onclick = () => U.copy(cssText);
      q(root, '[data-a="copyHtml"]').onclick = () => U.copy(htmlText);
      q(root, '[data-a="clear"]').onclick = () => {
        cssText = ''; htmlText = '';
        q(root, '#cssOut').textContent = '—';
        q(root, '#htmlOut').textContent = '—';
        setStat(root, I('tool.flex-grid.stat.cleared', '已清空；修改配置或点「生成 CSS」重新生成'));
      };
      generate();
    }
  });

  // ============================================================
  // 4. CSS 压缩 / 格式化（状态机扫描，保护注释 / 字符串 / url()）
  // ============================================================
  const cssTokenize = src => {
    const tokens = [];
    let i = 0, line = 1, buf = '';
    const flush = () => { if (buf) { tokens.push({ type: 'code', text: buf }); buf = ''; } };
    const countLines = s => { for (let k = 0; k < s.length; k++) if (s[k] === '\n') line++; };
    while (i < src.length) {
      const c = src[i];
      if (c === '/' && src[i + 1] === '*') {
        const end = src.indexOf('*/', i + 2);
        if (end === -1) throw new Error(I('tool.css-minify.err.unclosedComment', '第 {line} 行未闭合的注释 /*，请补全 */ 后重试', { line: line }));
        flush();
        const text = src.slice(i, end + 2);
        tokens.push({ type: 'comment', text: text, important: text.charAt(2) === '!' });
        countLines(text);
        i = end + 2;
        continue;
      }
      if (c === '"' || c === "'") {
        const quote = c;
        let j = i + 1, closed = false;
        while (j < src.length) {
          if (src[j] === '\\') { j += 2; continue; }
          if (src[j] === quote) { closed = true; break; }
          if (src[j] === '\n') line++;
          j++;
        }
        if (!closed) throw new Error(I('tool.css-minify.err.unclosedString', '第 {line} 行未闭合的字符串（{q}），请补全引号后重试', { line: line, q: quote }));
        flush();
        tokens.push({ type: 'string', text: src.slice(i, j + 1) });
        i = j + 1;
        continue;
      }
      if ((c === 'u' || c === 'U') && /^url\(/i.test(src.slice(i, i + 4)) &&
        (i === 0 || !/[\w-]/.test(src.charAt(i - 1)))) {
        let j = i + 4, depth = 1;
        while (j < src.length && depth > 0) {
          const ch = src[j];
          if (ch === '"' || ch === "'") {
            const quote = ch;
            j++;
            while (j < src.length && src[j] !== quote) {
              if (src[j] === '\n') line++;
              if (src[j] === '\\') j++;
              j++;
            }
          } else if (ch === '(') depth++;
          else if (ch === ')') depth--;
          else if (ch === '\n') line++;
          j++;
        }
        if (depth > 0) throw new Error(I('tool.css-minify.err.unclosedUrl', '第 {line} 行 url() 未闭合，请补全右括号后重试', { line: line }));
        flush();
        tokens.push({ type: 'url', text: src.slice(i, j) });
        i = j;
        continue;
      }
      if (c === '\n') line++;
      buf += c;
      i++;
    }
    flush();
    return tokens;
  };
  const cssJoin = (out, next) => {
    if (!out || !next) return out + next;
    const a = out.charAt(out.length - 1), b = next.charAt(0);
    return (/[\w%\]]/.test(a) && /\w/.test(b)) ? out + ' ' + next : out + next;
  };
  const minifyCss = tokens => {
    let out = '';
    tokens.forEach(tk => {
      if (tk.type === 'comment') { if (tk.important) out = cssJoin(out, tk.text); return; }
      if (tk.type === 'string' || tk.type === 'url') { out = cssJoin(out, tk.text); return; }
      const s = tk.text.replace(/\s+/g, ' ')
        .replace(/\s*([{}:;,])\s*/g, '$1')
        .replace(/;}/g, '}')
        .trim();
      if (s) out = cssJoin(out, s);
    });
    return out.trim();
  };
  const formatCss = (tokens, indent) => {
    let out = '', depth = 0, line = '';
    const push = () => {
      const s = line.trim();
      if (s) out += indent.repeat(depth) + s + '\n';
      line = '';
    };
    tokens.forEach(tk => {
      if (tk.type === 'comment') {
        push();
        tk.text.split('\n').forEach(l => { out += indent.repeat(depth) + l.trim() + '\n'; });
        return;
      }
      if (tk.type === 'string' || tk.type === 'url') { line += tk.text; return; }
      const s = tk.text;
      let pendingSpace = false;
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (/\s/.test(c)) { pendingSpace = true; continue; }
        if (c === '{') {
          line = line.replace(/\s+$/, '') + ' {';
          push();
          depth = Math.min(depth + 1, 20);
          pendingSpace = false;
        } else if (c === '}') {
          push();
          depth = Math.max(depth - 1, 0);
          line = '}';
          push();
          pendingSpace = false;
        } else if (c === ';') {
          line += ';';
          push();
          pendingSpace = false;
        } else if (c === ':') {
          line = line.replace(/\s+$/, '') + ': ';
          pendingSpace = false;
        } else if (c === ',') {
          line = line.replace(/\s+$/, '') + ', ';
          pendingSpace = false;
        } else {
          if (pendingSpace && line && !/\s$/.test(line) && !/[{(,]$/.test(line)) line += ' ';
          line += c;
          pendingSpace = false;
        }
      }
    });
    push();
    return out.trim() + '\n';
  };
  T.register({
    id: 'css-minify', name: T.i18n.t('tool.css-minify.name', 'CSS 压缩 / 格式化'), desc: T.i18n.t('tool.css-minify.desc', '语法感知的 CSS 压缩与展开，保护字符串和 url()'),
    icon: '{}', tags: T.i18n.t('tool.css-minify.tags', 'css,压缩,css压缩,minify,格式化css,format,前端,frontend').split(','), category: 'frontend',
    html: U.work({
      title: I('tool.css-minify.title', 'CSS 压缩 / 格式化'), desc: I('tool.css-minify.workDesc', '状态机扫描：/*! 重要注释保留，普通注释删除，字符串与 url() 内容不动。'),
      badge: I('tool.css-minify.badge', '本地运行 · 不上传 · 零 API'),
      bar: '<button class="btn pri" data-a="min" title="' + I('tool.css-minify.bar.minTitle', '压缩 CSS') + '">' + I('tool.css-minify.bar.min', '压缩') + '</button>' +
        '<button class="btn" data-a="fmt" title="' + I('tool.css-minify.bar.fmtTitle', '格式化 CSS') + '">' + I('tool.css-minify.bar.fmt', '格式化') + '</button>' +
        '<button class="btn" data-a="copy" title="' + I('tool.css-minify.bar.copyTitle', '复制处理结果') + '">' + I('tool.css-minify.bar.copy', '复制') + '</button>' +
        '<button class="btn danger" data-a="clear" title="' + I('tool.css-minify.bar.clearTitle', '清空输入与输出') + '">' + I('tool.css-minify.bar.clear', '清空') + '</button>',
      html: '<div class="row"><div class="field" style="width:150px"><label>' + I('tool.css-minify.label.indent', '格式化缩进') + '</label><select class="sel" id="indent">' +
        '<option value="2">' + I('tool.css-minify.indent.2', '2 空格') + '</option><option value="4">' + I('tool.css-minify.indent.4', '4 空格') + '</option></select></div>' +
        '<span class="field"><label>' + I('tool.css-minify.hint.limit', '输入上限 200KB；未闭合注释/引号会就地报出对应行号') + '</label></span></div>' +
        U.panes(
          { label: I('tool.css-minify.pane.src', 'CSS 输入'), actions: '', body: '<div class="pane-bd">' + U.area('src', I('tool.css-minify.placeholder.src', '/* 在此粘贴 CSS … */')) + '</div>' },
          { label: I('tool.css-minify.pane.out', '处理结果（CSS）'), actions: '<button class="mini" data-a="copy">' + I('tool.common.copy', '复制') + '</button>', body: '<div class="pane-bd">' + fence('css', 'out', I('tool.css-minify.fence.css', 'CSS · 可直接复制')) + '</div>' }
        ) +
        '<div class="stat" id="st">' + I('tool.css-minify.stat.ready', '就绪') + '</div>'
    }),
    init(root) {
      let lastMode = 'min', resultText = '';
      q(root, '#src').value = I('tool.css-minify.sample', '/*! 重要注释：压缩时保留 */\n.card {\n  color: red;   /* 普通注释：压缩时删除 */\n  content: "a  b";\n  background: url("img/a b.png");\n}\n');
      const run = mode => {
        lastMode = mode;
        const src = q(root, '#src').value;
        if (src.length > 200 * 1024) {
          setStat(root, I('tool.css-minify.err.size', '输入 {size}KB，超过 200KB 上限；请拆分后重试', { size: (src.length / 1024).toFixed(1) }), 'err');
          q(root, '#out').textContent = '—';
          resultText = '';
          return;
        }
        if (!src.trim()) {
          setStat(root, I('tool.css-minify.err.empty', 'CSS 输入为空；请粘贴内容或点「清空」后重新输入'), 'warn');
          q(root, '#out').textContent = '—';
          resultText = '';
          return;
        }
        let tokens;
        try {
          tokens = cssTokenize(src);
        } catch (err) {
          setStat(root, err.message, 'err');
          q(root, '#out').textContent = '—';
          resultText = '';
          return;
        }
        const indent = q(root, '#indent').value === '4' ? '    ' : '  ';
        resultText = mode === 'min' ? minifyCss(tokens) : formatCss(tokens, indent);
        q(root, '#out').textContent = resultText || '—';
        const before = src.length, after = resultText.length;
        const pct = before ? Math.round((1 - after / before) * 100) : 0;
        const kept = tokens.filter(t => t.type === 'comment' && t.important).length;
        setStat(root, I('tool.css-minify.stat.result', '{mode}：{before} → {after} 字符{pctPart}；保留 {kept} 条 /*! 注释', {
          mode: I(mode === 'min' ? 'tool.css-minify.label.min' : 'tool.css-minify.label.fmt', mode === 'min' ? '压缩' : '格式化'),
          before: before, after: after,
          pctPart: mode === 'min' ? I('tool.css-minify.stat.pct', '（减少 {pct}%）', { pct: pct }) : '',
          kept: kept
        }), 'ok');
      };
      const live = debounce(() => run(lastMode), 150);
      q(root, '#src').addEventListener('input', live);
      q(root, '#indent').addEventListener('change', live);
      q(root, '[data-a="min"]').onclick = () => run('min');
      q(root, '[data-a="fmt"]').onclick = () => run('fmt');
      q(root, '[data-a="copy"]').onclick = () => U.copy(resultText);
      q(root, '[data-a="clear"]').onclick = () => {
        q(root, '#src').value = '';
        q(root, '#out').textContent = '—';
        resultText = '';
        setStat(root, I('tool.css-minify.stat.cleared', '已清空；请粘贴 CSS 后点「压缩」或「格式化」'));
      };
      run('min');
    }
  });

  // ============================================================
  // 5. User-Agent 解析（有序规则表，先特殊壳后主浏览器）
  // ============================================================
  const UA_EXAMPLES = [
    { key: 'chrome', label: 'Chrome（示例数据）', ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' },
    { key: 'safari', label: 'Safari（示例数据）', ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15' },
    { key: 'wechat', label: '微信（示例数据）', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.40(0x1800282a) NetType/WIFI Language/zh_CN' },
    { key: 'android', label: '安卓（示例数据）', ua: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36' }
  ];
  const parseUa = ua => {
    const s = String(ua == null ? '' : ua);
    let browser = '未知', version = '未知', engine = '未知', os = '未知', device = '未知';
    const pick = (re, name) => {
      const m = re.exec(s);
      if (m) { browser = name; version = m[1].replace(/_/g, '.'); return true; }
      return false;
    };
    // 特殊外壳优先，避免 MicroMessenger / Edg / OPR 被 Chrome 抢先命中
    if (!pick(/Edg\/([\d.]+)/, 'Edge') &&
      !pick(/OPR\/([\d.]+)/, 'Opera') &&
      !pick(/MicroMessenger\/([\d.]+)/, '微信') &&
      !pick(/Firefox\/([\d.]+)/, 'Firefox') &&
      !pick(/Chrome\/([\d.]+)/, 'Chrome') &&
      !pick(/Version\/([\d.]+)[\s\S]*?Safari\//, 'Safari')) {
      // 识别不到就写「未知」，不猜测
    }
    let m;
    if ((m = /Windows NT ([\d.]+)/.exec(s))) {
      const map = { '10.0': '10', '6.3': '8.1', '6.2': '8', '6.1': '7', '6.0': 'Vista', '5.1': 'XP' };
      os = 'Windows ' + (map[m[1]] || m[1]);
    } else if ((m = /iPhone OS ([\d_]+)/.exec(s))) os = 'iOS ' + m[1].replace(/_/g, '.');
    else if ((m = /iPad[^)]*OS ([\d_]+)/.exec(s))) os = 'iPadOS ' + m[1].replace(/_/g, '.');
    else if ((m = /Android[ /]([\d.]+)/.exec(s))) os = 'Android ' + m[1];
    else if ((m = /Mac OS X ([\d_]+)/.exec(s))) os = 'macOS ' + m[1].replace(/_/g, '.');
    else if (/CrOS/.test(s)) os = 'ChromeOS';
    else if (/Linux/.test(s)) os = 'Linux';
    if (/Edg\//.test(s) || /OPR\//.test(s) || /Chrome\//.test(s)) engine = 'Blink';
    else if (/Firefox\//.test(s)) engine = 'Gecko';
    else if (/Version\/[\s\S]*?Safari\//.test(s)) engine = 'WebKit';
    if (/iPad/.test(s)) device = '平板（iPad）';
    else if (/iPhone/.test(s)) device = '手机（iPhone）';
    else if (/Android/.test(s)) device = /Mobile/i.test(s) ? '手机（Android）' : '平板（Android）';
    else if (/Windows/.test(s)) device = '桌面（Windows）';
    else if (/Macintosh/.test(s)) device = '桌面（Mac）';
    return { browser: browser, version: version, engine: engine, os: os, device: device };
  };
  T.register({
    id: 'ua-parser', name: T.i18n.t('tool.ua-parser.name', 'User-Agent 解析'), desc: T.i18n.t('tool.ua-parser.desc', '粘贴 UA 得到浏览器 / 版本 / 引擎 / OS / 设备'),
    icon: 'UA', tags: T.i18n.t('tool.ua-parser.tags', 'ua,user-agent,浏览器识别,browser,前端,frontend').split(','), category: 'frontend',
    html: U.work({
      title: I('tool.ua-parser.title', 'User-Agent 解析'), desc: I('tool.ua-parser.workDesc', '有序正则规则表，先匹配特殊壳再匹配主浏览器；识别不到写「未知」，不猜测。'),
      badge: I('tool.ua-parser.badge', '本地运行 · 不上传 · 零 API'),
      bar: '<button class="btn pri" data-a="run" title="' + I('tool.ua-parser.bar.runTitle', '解析 UA') + '">' + I('tool.ua-parser.bar.run', '解析') + '</button>' +
        '<button class="btn" data-a="copy" title="' + I('tool.ua-parser.bar.copyTitle', '复制 JSON 结果') + '">' + I('tool.ua-parser.bar.copy', '复制 JSON') + '</button>' +
        '<button class="btn danger" data-a="clear" title="' + I('tool.ua-parser.bar.clearTitle', '清空输入与输出') + '">' + I('tool.ua-parser.bar.clear', '清空') + '</button>',
      html: '<div class="row">' +
        '<div class="field" style="flex:1;min-width:260px"><label>' + I('tool.ua-parser.label.ua', 'User-Agent 字符串（上限 8KB）') + '</label>' + U.area('ua', I('tool.ua-parser.placeholder.ua', '粘贴 User-Agent 字符串…')) + '</div>' +
        '<div class="field" style="width:220px"><label>' + I('tool.ua-parser.label.demo', '示例 UA（示例数据）') + '</label><select class="sel" id="demo">' +
        '<option value="">' + I('tool.ua-parser.demo.choose', '选择示例…') + '</option>' +
        UA_EXAMPLES.map(e => '<option value="' + e.key + '">' + I('tool.ua-parser.demo.' + e.key, e.label) + '</option>').join('') +
        '</select><button class="btn" data-a="cur" style="margin-top:10px" title="' + I('tool.ua-parser.bar.curTitle', '读取 navigator.userAgent') + '">' + I('tool.ua-parser.bar.cur', '用当前浏览器 UA') + '</button></div>' +
        '</div>' +
        U.panes(
          { label: I('tool.ua-parser.pane.result', '解析结果'), actions: '<button class="mini" data-a="copy">' + I('tool.ua-parser.bar.copy', '复制 JSON') + '</button>', body: '<div class="pane-bd"><div id="uaTbl"></div></div>' },
          { label: I('tool.ua-parser.pane.json', 'JSON（JSON）'), actions: '<button class="mini" data-a="copy">' + I('tool.common.copy', '复制') + '</button>', body: '<div class="pane-bd">' + fence('json', 'jsonOut', I('tool.ua-parser.fence.json', 'JSON · 可直接复制')) + '</div>' }
        ) +
        '<div class="stat" id="st">' + I('tool.ua-parser.stat.ready', '就绪') + '</div>'
    }),
    init(root) {
      let jsonText = '';
      const labels = {
        browser: I('tool.ua-parser.labels.browser', '浏览器'), version: I('tool.ua-parser.labels.version', '版本'),
        engine: I('tool.ua-parser.labels.engine', '渲染引擎'), os: I('tool.ua-parser.labels.os', '操作系统'),
        device: I('tool.ua-parser.labels.device', '设备')
      };
      const parse = () => {
        const ua = q(root, '#ua').value;
        if (ua.length > 8 * 1024) {
          setStat(root, I('tool.ua-parser.err.size', 'UA 长度 {n} 字符，超过 8KB 上限；请粘贴更短的字符串', { n: ua.length }), 'err');
          q(root, '#uaTbl').replaceChildren();
          q(root, '#jsonOut').textContent = '—';
          jsonText = '';
          return;
        }
        if (!ua.trim()) {
          setStat(root, I('tool.ua-parser.err.empty', 'UA 为空；请粘贴字符串、选示例 UA，或点「用当前浏览器 UA」'), 'warn');
          q(root, '#uaTbl').replaceChildren();
          q(root, '#jsonOut').textContent = '—';
          jsonText = '';
          return;
        }
        const data = parseUa(ua);
        q(root, '#uaTbl').replaceChildren(U.table([
          I('tool.ua-parser.table.item', '项目'), I('tool.ua-parser.table.result', '结果')
        ], Object.keys(labels).map(k => [labels[k], data[k]])));
        jsonText = JSON.stringify(data, null, 2);
        q(root, '#jsonOut').textContent = jsonText;
        const known = Object.keys(labels).filter(k => data[k] !== '未知').length;
        setStat(root, I('tool.ua-parser.stat.parsed', '解析完成：识别 {n}/5 项{unknownNote}', {
          n: known, unknownNote: known < 5 ? I('tool.ua-parser.stat.unknownNote', '；未识别项标注为「未知」，不做猜测') : ''
        }), known === 5 ? 'ok' : 'warn');
      };
      const live = debounce(parse, 150);
      q(root, '#ua').addEventListener('input', live);
      q(root, '[data-a="run"]').onclick = parse;
      q(root, '#demo').onchange = () => {
        const ex = UA_EXAMPLES.find(e => e.key === q(root, '#demo').value);
        if (!ex) return;
        q(root, '#ua').value = ex.ua;
        parse();
        setStat(root, I('tool.ua-parser.stat.demo', '已载入示例数据（非真实 UA）→ 请核对上方结果，点「复制 JSON」取走'), 'warn');
      };
      q(root, '[data-a="cur"]').onclick = () => {
        q(root, '#ua').value = navigator.userAgent || '';
        q(root, '#demo').value = '';
        parse();
        setStat(root, I('tool.ua-parser.stat.current', '已读取当前浏览器 UA（真实数据）→ 结果可复制'), 'ok');
      };
      q(root, '[data-a="copy"]').onclick = () => U.copy(jsonText);
      q(root, '[data-a="clear"]').onclick = () => {
        q(root, '#ua').value = '';
        q(root, '#demo').value = '';
        q(root, '#uaTbl').replaceChildren();
        q(root, '#jsonOut').textContent = '—';
        jsonText = '';
        setStat(root, I('tool.ua-parser.stat.cleared', '已清空；请粘贴 UA 或选示例'));
      };
      q(root, '#ua').value = UA_EXAMPLES[0].ua;
      parse();
      setStat(root, I('tool.ua-parser.stat.initDemo', '已载入示例数据（Chrome 示例，非真实 UA）→ 可切换示例或粘贴真实 UA'), 'warn');
    }
  });

  // ============================================================
  // 6. HTTP 状态码速查（60+ 条内置表）
  // ============================================================
  // 每行：码 / 别名 / 含义 / 常见场景 / 排查建议
  const HTTP_CODES = [
    ['100', 'Continue', '继续', '客户端应继续发送请求体', '检查 Expect: 100-continue 与服务端是否支持'],
    ['101', 'Switching Protocols', '切换协议', 'WebSocket 握手完成', '核对 Upgrade / Connection 头与服务端一致'],
    ['102', 'Processing', '处理中', 'WebDAV 长时间的扩展方法', '无需处理，等待最终响应即可'],
    ['103', 'Early Hints', '早期提示', '服务端提前推送资源提示', '检查 Link 预加载头是否被客户端支持'],
    ['200', 'OK', '成功', '常规 GET / POST 成功', '检查返回体是否符合接口契约'],
    ['201', 'Created', '已创建', 'POST 创建对象成功', '确认 Location 头指向新资源'],
    ['202', 'Accepted', '已接受', '异步任务已入队', '通过轮询或回调确认任务最终状态'],
    ['203', 'Non-Authoritative Information', '非授权信息', '代理改写原始响应', '检查链路上的中间代理行为'],
    ['204', 'No Content', '无内容', 'DELETE 成功或无需返回体', '前端不要尝试解析响应体'],
    ['205', 'Reset Content', '重置内容', '要求客户端重置表单', '客户端清空对应表单字段'],
    ['206', 'Partial Content', '部分内容', '断点续传 / 视频分片', '检查 Range 与 Content-Range 头是否匹配'],
    ['207', 'Multi-Status', '多状态', 'WebDAV 批量操作', '解析 XML 内每个子操作的状态'],
    ['208', 'Already Reported', '已报告', 'WebDAV 避免重复列举', '由 WebDAV 客户端处理，通常无需干预'],
    ['226', 'IM Used', '已应用增量', 'HTTP 增量编码响应', '客户端需支持 Delta Encoding'],
    ['300', 'Multiple Choices', '多种选择', '资源存在多个表示', '返回可选列表让客户端选择'],
    ['301', 'Moved Permanently', '永久重定向', '域名或路径永久迁移', '更新书签、内链与 SEO 引用'],
    ['302', 'Found', '临时重定向', '临时跳转到另一地址', '确认是否误用 301，避免缓存固化'],
    ['303', 'See Other', '查看其他', 'POST 后跳转到 GET', '改用 GET 获取最终结果'],
    ['304', 'Not Modified', '未修改', '缓存协商命中', '检查 ETag / Last-Modified 与缓存策略'],
    ['305', 'Use Proxy', '使用代理', '历史遗留状态码，已弃用', '避免使用，改用现代代理配置'],
    ['307', 'Temporary Redirect', '临时重定向（保留方法）', 'POST 临时跳转且保留方法', '确认请求方法未被客户端改写'],
    ['308', 'Permanent Redirect', '永久重定向（保留方法）', 'API 地址永久迁移', '确认方法与请求体被保留'],
    ['400', 'Bad Request', '请求错误', '参数格式错误 / JSON 非法', '检查查询参数与请求体格式'],
    ['401', 'Unauthorized', '未认证', '缺少或失效的身份凭证', '补全 Authorization 头并确认 token 未过期'],
    ['402', 'Payment Required', '需要付款', '预留状态码', '按业务层支付逻辑处理'],
    ['403', 'Forbidden', '禁止访问', '已认证但无权限', '检查角色、权限与资源归属配置'],
    ['404', 'Not Found', '未找到', '路径或资源不存在', '核对 URL、路由注册与资源 ID'],
    ['405', 'Method Not Allowed', '方法不允许', 'GET / POST 等方法用错', '查看 Allow 头并使用允许的方法'],
    ['406', 'Not Acceptable', '不可接受', 'Accept 头与服务端格式不匹配', '调整 Accept 头或服务端返回格式'],
    ['407', 'Proxy Authentication Required', '需要代理认证', '缺少代理凭证', '配置 Proxy-Authorization 头'],
    ['408', 'Request Timeout', '请求超时', '客户端发送过慢', '检查网络状况或适当增大服务端超时'],
    ['409', 'Conflict', '冲突', '版本冲突 / 资源状态冲突', '重新读取最新数据后重试或合并'],
    ['410', 'Gone', '已删除', '资源永久下线', '移除相关入口并告知用户替代资源'],
    ['411', 'Length Required', '需要长度', '缺少 Content-Length', '补上 Content-Length 或改用分块传输'],
    ['412', 'Precondition Failed', '前置条件失败', 'If-Match 等条件头不匹配', '重新获取最新 ETag 再提交'],
    ['413', 'Payload Too Large', '负载过大', '上传文件超过限制', '改用分片上传或调大服务端限制'],
    ['414', 'URI Too Long', 'URI 过长', 'GET 查询参数过长', '把长参数改为 POST 请求体'],
    ['415', 'Unsupported Media Type', '媒体类型不支持', 'Content-Type 不符合要求', '改为 application/json 等服务端支持的类型'],
    ['416', 'Range Not Satisfiable', '范围不满足', 'Range 超出文件大小', '检查 Range 起点与 Content-Range'],
    ['417', 'Expectation Failed', '期望失败', 'Expect 头无法满足', '移除 Expect 头后重试'],
    ['418', "I'm a teapot", '我是茶壶', 'RFC 2324 愚人节彩蛋', '不要在生产接口使用此状态'],
    ['421', 'Misdirected Request', '请求被错误路由', 'HTTP/2 主机不匹配', '检查 SNI、Host 与证书配置'],
    ['422', 'Unprocessable Entity', '实体不可处理', '语义校验失败', '按字段校验错误逐项修正'],
    ['423', 'Locked', '已锁定', 'WebDAV 资源被锁定', '等待锁释放或获取解锁凭证'],
    ['424', 'Failed Dependency', '依赖失败', 'WebDAV 前置操作失败', '检查并重试前置操作'],
    ['425', 'Too Early', '过早', 'TLS 早期数据被拒绝', '禁用 0-RTT 或直接重试'],
    ['426', 'Upgrade Required', '需要升级', '需切换到 TLS / HTTP2', '升级客户端协议后再请求'],
    ['428', 'Precondition Required', '需要前置条件', '服务端要求条件头', '补上 If-Match 等条件头'],
    ['429', 'Too Many Requests', '请求过多', '触发限流', '按 Retry-After 退避重试并降低频率'],
    ['431', 'Request Header Fields Too Large', '请求头过大', 'Cookie 或自定义头过多', '清理无效 Cookie 并精简请求头'],
    ['451', 'Unavailable For Legal Reasons', '法律原因不可用', '合规或版权屏蔽', '联系服务方确认访问策略'],
    ['500', 'Internal Server Error', '服务器内部错误', '服务端未捕获异常', '查服务端日志与最近一次变更'],
    ['501', 'Not Implemented', '未实现', '服务端不支持该方法', '确认接口是否完整实现'],
    ['502', 'Bad Gateway', '网关错误', '上游返回无效响应', '检查上游服务健康与网关配置'],
    ['503', 'Service Unavailable', '服务不可用', '服务过载或维护中', '查看 Retry-After 与运维公告'],
    ['504', 'Gateway Timeout', '网关超时', '上游响应超时', '检查上游耗时与网关超时配置'],
    ['505', 'HTTP Version Not Supported', 'HTTP 版本不支持', '协议版本过旧或过新', '升级客户端或服务端协议栈'],
    ['506', 'Variant Also Negotiates', '变体也协商', '内容协商配置错误', '检查服务端协商配置'],
    ['507', 'Insufficient Storage', '存储不足', 'WebDAV 空间已满', '清理存储空间后重试'],
    ['508', 'Loop Detected', '检测到循环', 'WebDAV 检测到无限循环', '检查重定向或资源引用环'],
    ['510', 'Not Extended', '需要扩展', '需要额外协议扩展', '极少使用，通常无需处理'],
    ['511', 'Network Authentication Required', '需要网络认证', ' captive portal 拦截', '完成网络登录后再访问']
  ];
  T.register({
    id: 'http-status', name: T.i18n.t('tool.http-status.name', 'HTTP 状态码速查'), desc: T.i18n.t('tool.http-status.desc', '1xx–5xx 状态码 / 别名 / 场景 / 排查建议'),
    icon: '4xx', tags: T.i18n.t('tool.http-status.tags', '状态码,http,status,404,500,前端,frontend').split(','), category: 'frontend',
    html: U.work({
      title: I('tool.http-status.title', 'HTTP 状态码速查'), desc: I('tool.http-status.workDesc', '内置 {n} 条常用状态码，输入数字或关键词实时过滤。', { n: HTTP_CODES.length }),
      badge: I('tool.http-status.badge', '本地运行 · 不上传 · 零 API'),
      bar: '<button class="btn pri" data-a="copy" title="' + I('tool.http-status.bar.copyTitle', '复制当前选中的条目') + '">' + I('tool.http-status.bar.copy', '复制当前条目') + '</button>',
      html: '<div class="row"><div class="field" style="flex:1;min-width:220px"><label>' + I('tool.http-status.label.search', '搜索（码 / 别名 / 含义 / 场景，大小写不敏感）') + '</label>' +
        '<input class="inp" id="kw" placeholder="' + I('tool.http-status.placeholder.kw', '如 404 / redirect / 缓存') + '"></div></div>' +
        '<div class="row" id="chips"><button class="chip on" data-cat="all">' + I('tool.http-status.chip.all', '全部') + '</button>' +
        ['1xx', '2xx', '3xx', '4xx', '5xx'].map(c => '<button class="chip" data-cat="' + c + '">' + c + '</button>').join('') +
        '</div>' +
        '<div class="stat" id="st">' + I('tool.http-status.stat.ready', '就绪') + '</div>' +
        '<div id="cards" style="margin-top:14px"></div>'
    }),
    init(root) {
      let currentCat = 'all', filtered = [], selected = 0, cardEls = [];
      const entryText = r => 'HTTP ' + r[0] + ' ' + r[1] + '（' + r[2] + '）\n' +
        I('tool.http-status.entry.meaning', '常见场景：') + r[3] + '\n' + I('tool.http-status.entry.fix', '排查建议：') + r[4];
      const render = () => {
        const kw = q(root, '#kw').value.trim().toLowerCase();
        filtered = HTTP_CODES.filter(r => {
          if (currentCat !== 'all' && r[0].charAt(0) !== currentCat.charAt(0)) return false;
          if (!kw) return true;
          return (r[0] + ' ' + r[1] + ' ' + r[2] + ' ' + r[3] + ' ' + r[4]).toLowerCase().indexOf(kw) !== -1;
        });
        if (selected >= filtered.length) selected = 0;
        const box = q(root, '#cards');
        box.replaceChildren();
        cardEls = [];
        if (!filtered.length) {
          const hint = U.dom('div', 'stat warn', I('tool.http-status.noMatch.hint', '没有匹配「{kw}」的状态码；试试关键词如 404 / redirect', { kw: q(root, '#kw').value.trim() }));
          box.appendChild(hint);
          setStat(root, I('tool.http-status.stat.noMatch', '无匹配结果 · 可尝试 404 / redirect / 缓存 等关键词'), 'warn');
          return;
        }
        filtered.forEach((r, idx) => {
          const card = U.dom('div', 'card');
          card.style.cursor = 'pointer';
          card.style.marginBottom = '10px';
          card.style.padding = '14px 18px';
          card.style.borderColor = idx === selected ? 'var(--cyan)' : '';
          const hd = U.dom('div', 'card-top');
          const left = U.dom('div');
          left.appendChild(U.dom('b', '', r[0]));
          left.appendChild(U.dom('span', '', '  ' + r[1]));
          hd.appendChild(left);
          const mini = U.dom('button', 'mini', I('tool.http-status.mini.copy', '复制'));
          mini.type = 'button';
          mini.title = I('tool.http-status.mini.title', '复制该状态码条目');
          mini.onclick = ev => { ev.stopPropagation(); selected = idx; U.copy(entryText(r)); };
          hd.appendChild(mini);
          card.appendChild(hd);
          card.appendChild(U.dom('p', '', I('tool.http-status.card.meaning', '含义：') + r[2]));
          card.appendChild(U.dom('p', '', I('tool.http-status.card.scene', '场景：') + r[3]));
          card.appendChild(U.dom('p', '', I('tool.http-status.card.fix', '排查：') + r[4]));
          card.onclick = () => {
            selected = idx;
            cardEls.forEach((el, i) => { el.style.borderColor = i === idx ? 'var(--cyan)' : ''; });
            setStat(root, I('tool.http-status.stat.selected', '已选中 HTTP {code} {alias}；点「复制当前条目」取走', { code: r[0], alias: r[1] }), 'ok');
          };
          cardEls.push(card);
          box.appendChild(card);
        });
        setStat(root, I('tool.http-status.stat.count', '共 {n} 条{catPart}{kwPart}；点卡片选中后可复制', {
          n: filtered.length,
          catPart: currentCat === 'all' ? '' : I('tool.http-status.stat.catPart', '（{cat}）', { cat: currentCat }),
          kwPart: kw ? I('tool.http-status.stat.kwPart', ' · 关键词「{kw}」', { kw: kw }) : ''
        }), 'ok');
      };
      const live = debounce(render, 150);
      q(root, '#kw').addEventListener('input', live);
      qa(root, '#chips .chip').forEach(chip => {
        chip.onclick = () => {
          currentCat = chip.dataset.cat;
          qa(root, '#chips .chip').forEach(c => { c.classList.toggle('on', c === chip); });
          selected = 0;
          render();
        };
      });
      q(root, '[data-a="copy"]').onclick = () => {
        if (!filtered.length) { setStat(root, I('tool.http-status.stat.none', '当前无条目可复制；请先调整搜索词或分类'), 'warn'); return; }
        U.copy(entryText(filtered[selected]));
        setStat(root, I('tool.http-status.stat.copied', '已复制 HTTP {code} {alias}', { code: filtered[selected][0], alias: filtered[selected][1] }), 'ok');
      };
      render();
    }
  });

  // ============================================================
  // 7. 版本号（SemVer）比较与排序
  // ============================================================
  const parseSemver = s => {
    const str = String(s == null ? '' : s).trim();
    if (/[\^~><=]/.test(str)) return { error: I('tool.semver-compare.err.range', '范围符号暂不支持，请输入具体版本（如 1.2.3）') };
    const m = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/.exec(str);
    if (!m) return { error: I('tool.semver-compare.err.format', '版本格式应为 x.y.z，可带 -prerelease，请修正') };
    const pre = m[4] ? m[4].split('.') : [];
    if (pre.some(x => !x || !/^[0-9A-Za-z-]+$/.test(x))) {
      return { error: I('tool.semver-compare.err.pre', 'prerelease 段只能含字母、数字、连字符，并用 . 分隔') };
    }
    return { major: +m[1], minor: +m[2], patch: +m[3], pre: pre, build: m[5] || '', raw: str };
  };
  const cmpSemver = (a, b, includePre) => {
    const keys = ['major', 'minor', 'patch'];
    for (let i = 0; i < keys.length; i++) {
      if (a[keys[i]] !== b[keys[i]]) return a[keys[i]] > b[keys[i]] ? 1 : -1;
    }
    if (!includePre) return 0;
    if (!a.pre.length && !b.pre.length) return 0;
    if (!a.pre.length) return 1;
    if (!b.pre.length) return -1;
    const n = Math.min(a.pre.length, b.pre.length);
    for (let i = 0; i < n; i++) {
      const x = a.pre[i], y = b.pre[i];
      const nx = /^\d+$/.test(x), ny = /^\d+$/.test(y);
      if (nx && ny) {
        const d = Number(x) - Number(y);
        if (d) return d > 0 ? 1 : -1;
      } else if (nx && !ny) return -1;      // 数字段 < 字母段
      else if (!nx && ny) return 1;
      else if (x !== y) return x > y ? 1 : -1; // 同类型按字典序
    }
    return a.pre.length - b.pre.length;      // 段数多者优先
  };
  T.register({
    id: 'semver-compare', name: T.i18n.t('tool.semver-compare.name', 'npm 版本号比较'), desc: T.i18n.t('tool.semver-compare.desc', '比较两个版本、排序版本列表，支持 prerelease'),
    icon: 'v', tags: T.i18n.t('tool.semver-compare.tags', 'semver,版本号,版本比较,npm,version,前端,frontend').split(','), category: 'frontend',
    html: U.work({
      title: I('tool.semver-compare.title', 'npm 版本号比较'), desc: I('tool.semver-compare.workDesc', '解析 major.minor.patch[-prerelease][+build]；+build 不参与比较。'),
      badge: I('tool.semver-compare.badge', '本地运行 · 不上传 · 零 API'),
      bar: '<button class="btn pri" data-a="cmp" title="' + I('tool.semver-compare.bar.cmpTitle', '比较版本 A 与 B') + '">' + I('tool.semver-compare.bar.cmp', '比较') + '</button>' +
        '<button class="btn" data-a="sort" title="' + I('tool.semver-compare.bar.sortTitle', '对版本列表排序') + '">' + I('tool.semver-compare.bar.sort', '排序列表') + '</button>' +
        '<button class="btn" data-a="copy" title="' + I('tool.semver-compare.bar.copyTitle', '复制比较与排序结果') + '">' + I('tool.semver-compare.bar.copy', '复制结果') + '</button>' +
        '<button class="btn danger" data-a="clear" title="' + I('tool.semver-compare.bar.clearTitle', '清空输入与输出') + '">' + I('tool.semver-compare.bar.clear', '清空') + '</button>',
      html: '<div class="row">' +
        '<div class="field" style="width:180px"><label>' + I('tool.semver-compare.label.a', '版本 A') + '</label><input class="inp" id="va" value="1.2.3"></div>' +
        '<div class="field" style="width:180px"><label>' + I('tool.semver-compare.label.b', '版本 B') + '</label><input class="inp" id="vb" value="1.2.3-beta.1"></div>' +
        '<label class="chk"><input type="checkbox" id="incPre" checked> ' + I('tool.semver-compare.label.incPre', '含 prerelease 比较') + '</label>' +
        '</div>' +
        '<div class="row"><div class="field" style="flex:1;min-width:260px"><label>' + I('tool.semver-compare.label.list', '版本列表（每行一个，上限 500 行）') + '</label>' +
        U.area('list', '1.2.3\n1.2.3-beta.1\n2.0.0-alpha\n1.10.0') + '</div></div>' +
        U.panes(
          { label: I('tool.semver-compare.pane.cmp', 'A vs B'), actions: '<button class="mini" data-a="copyCmp">' + I('tool.common.copy', '复制') + '</button>', body: '<div class="pane-bd">' + fence('text', 'cmpOut', I('tool.semver-compare.fence.cmp', '比较结果')) + '</div>' },
          { label: I('tool.semver-compare.pane.sort', '排序结果'), actions: '<button class="mini" data-a="copySort">' + I('tool.common.copy', '复制') + '</button>', body: '<div class="pane-bd">' + fence('text', 'sortOut', I('tool.semver-compare.fence.sort', '排序结果')) + '</div>' }
        ) +
        '<div class="stat" id="st">' + I('tool.semver-compare.stat.ready', '就绪 · 输入即实时计算') + '</div>'
    }),
    init(root) {
      let cmpText = '', sortText = '';
      q(root, '#list').value = '1.2.3\n1.2.3-beta.1\n1.2.3-beta.2\n2.0.0-alpha\n1.10.0\n1.2.3+build.5';
      const includePre = () => q(root, '#incPre').checked;
      const runCmp = () => {
        const a = parseSemver(q(root, '#va').value), b = parseSemver(q(root, '#vb').value);
        if (a.error || b.error) {
          cmpText = '';
          q(root, '#cmpOut').textContent = '—';
          setStat(root, a.error ? I('tool.semver-compare.stat.vA', '版本 A：') + a.error : (b.error ? I('tool.semver-compare.stat.vB', '版本 B：') + b.error : ''), 'err');
          return false;
        }
        const r = cmpSemver(a, b, includePre());
        const rel = r > 0 ? '>' : r < 0 ? '<' : '=';
        const desc = r > 0 ? I('tool.semver-compare.cmp.gt', 'A 高于 B') : r < 0 ? I('tool.semver-compare.cmp.lt', 'A 低于 B') : I('tool.semver-compare.cmp.eq', 'A 与 B 等价');
        const notes = [];
        if (!includePre() && (a.pre.length || b.pre.length)) notes.push(I('tool.semver-compare.note.ignorePre', '已按配置忽略 prerelease 差异'));
        if (a.raw !== b.raw && r === 0) notes.push(I('tool.semver-compare.note.build', '+build 不参与比较'));
        cmpText = a.raw + ' ' + rel + ' ' + b.raw + '\n' + desc + (notes.length ? '\n（' + notes.join(I('tool.color-gradient.stat.sep', '；')) + '）' : '');
        q(root, '#cmpOut').textContent = cmpText;
        setStat(root, I('tool.semver-compare.stat.cmpDone', '比较完成：{a} {rel} {b}', { a: a.raw, rel: rel, b: b.raw }), 'ok');
        return true;
      };
      const runSort = () => {
        const rawLines = q(root, '#list').value.split(/\r?\n/);
        const lines = rawLines.map(x => x.trim()).filter(Boolean);
        if (lines.length > 500) {
          sortText = '';
          q(root, '#sortOut').textContent = '—';
          setStat(root, I('tool.semver-compare.err.listLimit', '版本列表 {n} 行，超过 500 行上限；请拆分后重试', { n: lines.length }), 'err');
          return false;
        }
        const parsed = [], errs = [];
        lines.forEach((ln, i) => {
          const p = parseSemver(ln);
          if (p.error) errs.push(I('tool.semver-compare.err.line', '第 {n} 行「{v}」：', { n: i + 1, v: ln }) + p.error);
          else parsed.push(p);
        });
        parsed.sort((x, y) => cmpSemver(x, y, includePre()));
        sortText = parsed.map((p, i) => String(i + 1).padStart(2, '0') + '. ' + p.raw).join('\n') || I('tool.semver-compare.sort.empty', '（无有效版本）');
        q(root, '#sortOut').textContent = sortText;
        if (errs.length) {
          setStat(root, I('tool.semver-compare.stat.invalid', '{n} 行非法已跳过：{first}{more}；版本格式应为 x.y.z，可带 -prerelease', {
            n: errs.length, first: errs[0], more: errs.length > 1 ? I('tool.semver-compare.stat.invalidMore', ' 等') : ''
          }), 'warn');
        } else if (!lines.length) {
          setStat(root, I('tool.semver-compare.stat.listEmpty', '版本列表为空；请每行输入一个版本号'), 'warn');
        } else {
          setStat(root, I('tool.semver-compare.stat.sorted', '已排序 {n} 个版本（{mode} prerelease；+build 不参与）', {
            n: parsed.length, mode: I(includePre() ? 'tool.semver-compare.stat.preOn' : 'tool.semver-compare.stat.preOff', includePre() ? '含' : '忽略')
          }), 'ok');
        }
        return true;
      };
      const runAll = () => {
        const aOk = runCmp();
        const cmpError = aOk ? '' : q(root, '#st').textContent;
        runSort();
        if (!aOk) setStat(root, cmpError, 'err');
      };
      const live = debounce(runAll, 150);
      qa(root, '#va, #vb, #list, #incPre').forEach(el => {
        el.addEventListener('input', live);
        el.addEventListener('change', live);
      });
      q(root, '[data-a="cmp"]').onclick = runAll;
      q(root, '[data-a="sort"]').onclick = runAll;
      q(root, '[data-a="copy"]').onclick = () => U.copy(cmpText + '\n\n' + sortText);
      q(root, '[data-a="copyCmp"]').onclick = () => U.copy(cmpText);
      q(root, '[data-a="copySort"]').onclick = () => U.copy(sortText);
      q(root, '[data-a="clear"]').onclick = () => {
        q(root, '#va').value = ''; q(root, '#vb').value = ''; q(root, '#list').value = '';
        cmpText = ''; sortText = '';
        q(root, '#cmpOut').textContent = '—';
        q(root, '#sortOut').textContent = '—';
        setStat(root, I('tool.semver-compare.stat.cleared', '已清空；请输入具体版本（不支持 ^ / ~ 范围符号）'));
      };
      runAll();
    }
  });
})();
