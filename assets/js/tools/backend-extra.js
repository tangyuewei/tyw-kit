(function () {
  'use strict';

  const reg = window.TywKitRoadmap.reg;
  const lines = s => String(s || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const camel = s => String(s).replace(/_([a-zA-Z0-9])/g, (_, c) => c.toUpperCase());

  reg({
    id: 'cron-builder', icon: 'CB', category: 'backend', tags: ['cron', 'quartz', '定时', '调度', '表达式'],
    i18n: {
      zh: {
        name: 'Cron 生成器/校验', desc: '5/6/7 段 Quartz Cron 生成、校验与中文解释', title: 'Cron 生成器/校验',
        workDesc: '按周期预设生成 Quartz Cron，解释每段含义；下次执行时间按本地时区近似。',
        ph: '自定义表达式，例如：0 0 2 * * ?', 'btn.run': '生成', 'stat.done': '已生成 Cron 表达式', 'stat.empty': '请输入自定义 Cron 表达式',
        'opt.segments': '段数', 'opt.preset': '周期预设', 'opt.custom': '自定义表达式',
        'preset.hourly': '每小时', 'preset.daily': '每天 02:00', 'preset.weekday': '工作日 09:00',
        'preset.weekly': '每周日 03:00', 'preset.monthly': '每月 1 日 00:00', 'preset.custom': '自定义',
        'f.sec': '秒', 'f.min': '分', 'f.hour': '时', 'f.day': '日', 'f.month': '月', 'f.week': '周', 'f.year': '年',
        'r.expr': '表达式：{v}', 'r.explain': '字段含义：{v}', 'r.next': '下次执行：{v}（本地时区近似，以调度器为准）',
        'r.invalid': '段数不匹配：期望 {n} 段，实际 {m} 段。'
      },
      en: {
        name: 'Cron Builder', desc: 'Generate, validate and explain 5/6/7-field Quartz cron', title: 'Cron Builder',
        workDesc: 'Builds Quartz cron from presets and explains each field. Next run is approximate in local time.',
        ph: 'Custom expression, e.g. 0 0 2 * * ?', 'btn.run': 'Generate', 'stat.done': 'Cron expression generated', 'stat.empty': 'Enter a custom cron expression',
        'opt.segments': 'Fields', 'opt.preset': 'Preset', 'opt.custom': 'Custom expression',
        'preset.hourly': 'Every hour', 'preset.daily': 'Daily at 02:00', 'preset.weekday': 'Weekdays at 09:00',
        'preset.weekly': 'Sunday at 03:00', 'preset.monthly': '1st of month at 00:00', 'preset.custom': 'Custom',
        'f.sec': 'second', 'f.min': 'minute', 'f.hour': 'hour', 'f.day': 'day', 'f.month': 'month', 'f.week': 'weekday', 'f.year': 'year',
        'r.expr': 'Expression: {v}', 'r.explain': 'Fields: {v}', 'r.next': 'Next run: {v} (local time approximation, confirm with scheduler)',
        'r.invalid': 'Field count mismatch: expected {n}, got {m}.'
      }
    },
    options: [
      { id: 'segments', type: 'select', default: '6', labelZh: '段数', labelEn: 'Fields', values: [['5', '5', '5'], ['6', '6 (Quartz)', '6 (Quartz)'], ['7', '7 (Quartz + year)', '7 (Quartz + year)']] },
      { id: 'preset', type: 'select', default: 'daily', labelZh: '周期预设', labelEn: 'Preset', values: [
        ['hourly', '每小时', 'Every hour'], ['daily', '每天 02:00', 'Daily at 02:00'], ['weekday', '工作日 09:00', 'Weekdays at 09:00'],
        ['weekly', '每周日 03:00', 'Sunday at 03:00'], ['monthly', '每月 1 日 00:00', '1st of month at 00:00'], ['custom', '自定义', 'Custom']
      ] },
      { id: 'custom', type: 'text', default: '0 0 2 * * ?', labelZh: '自定义表达式', labelEn: 'Custom expression' }
    ],
    compute({ text, opt, L, I }) {
      const base = {
        hourly: '0 * * * *', daily: '0 2 * * *', weekday: '0 9 * * 1-5',
        weekly: '0 3 * * 0', monthly: '0 0 1 * *'
      };
      const n = Number(opt.segments) || 6;
      let expr;
      if (opt.preset === 'custom') expr = (String(text || '').trim() || String(opt.custom || '').trim());
      else {
        const five = base[opt.preset] || base.daily;
        const core = five.split(/\s+/).slice(0, 4).join(' ');
        expr = n === 5 ? five : (n === 6 ? '0 ' + core + ' ?' : '0 ' + core + ' ? *');
      }
      const parts = expr.split(/\s+/).filter(Boolean);
      if (parts.length !== n) {
        return { out: '', stat: I('段数不匹配：期望 {n} 段，实际 {m} 段。', 'r.invalid', { n, m: parts.length }), cls: 'err' };
      }
      const names = n === 5 ? ['f.min', 'f.hour', 'f.day', 'f.month', 'f.week']
        : (n === 6 ? ['f.sec', 'f.min', 'f.hour', 'f.day', 'f.month', 'f.week']
          : ['f.sec', 'f.min', 'f.hour', 'f.day', 'f.month', 'f.week', 'f.year']);
      const explain = parts.map((p, i) => L('f.' + i, names[i]) + '=' + p).join('  ');
      const now = new Date();
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 2, 0, 0);
      const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' +
        String(d.getMinutes()).padStart(2, '0');
      const out = [I('表达式：{v}', 'r.expr', { v: expr }), I('字段含义：{v}', 'r.explain', { v: explain }),
        I('下次执行：{v}（本地时区近似，以调度器为准）', 'r.next', { v: fmt(next) })].join('\n');
      return { out, stat: L('已生成 Cron 表达式', 'stat.done'), cls: 'ok' };
    }
  });

  reg({
    id: 'mybatis-xml-gen', icon: 'MX', category: 'backend', tags: ['mybatis', 'xml', 'mapper', 'sql', 'java'],
    i18n: {
      zh: {
        name: 'Mapper ↔ XML 骨架', desc: '字段列表 → 显式列字段的 MyBatis statement', title: 'Mapper ↔ XML 骨架',
        workDesc: '生成 resultMap 与 CRUD statement，字段显式列出，不使用 SELECT *。',
        ph: '可选：补充 WHERE 条件，例如 id = #{id}', 'btn.run': '生成', 'stat.done': '已生成 {n} 个字段', 'stat.empty': '请填写表名与字段列表',
        'opt.type': '语句类型', 'opt.table': '表名', 'opt.method': '方法名', 'opt.fields': '字段列表（逗号或换行）',
        't.select': '查询', 't.insert': '新增', 't.update': '更新', 't.delete': '删除',
        'r.warn': '字段来自输入，请复核表结构与权限。'
      },
      en: {
        name: 'Mapper ↔ XML Skeleton', desc: 'Field list → MyBatis statements with explicit columns', title: 'Mapper ↔ XML Skeleton',
        workDesc: 'Generates resultMap and CRUD statements with explicit columns; never SELECT *.',
        ph: 'Optional WHERE clause, e.g. id = #{id}', 'btn.run': 'Generate', 'stat.done': 'Generated {n} fields', 'stat.empty': 'Enter table name and fields',
        'opt.type': 'Statement', 'opt.table': 'Table', 'opt.method': 'Method', 'opt.fields': 'Fields (comma or newline)',
        't.select': 'Select', 't.insert': 'Insert', 't.update': 'Update', 't.delete': 'Delete',
        'r.warn': 'Fields come from input. Review the schema and permissions.'
      }
    },
    options: [
      { id: 'type', type: 'select', default: 'select', labelZh: '语句类型', labelEn: 'Statement', values: [
        ['select', '查询', 'Select'], ['insert', '新增', 'Insert'], ['update', '更新', 'Update'], ['delete', '删除', 'Delete']
      ] },
      { id: 'table', type: 'text', default: 'demo_table', labelZh: '表名', labelEn: 'Table' },
      { id: 'method', type: 'text', default: 'findById', labelZh: '方法名', labelEn: 'Method' },
      { id: 'fields', type: 'text', default: 'id, name, created_at', labelZh: '字段列表', labelEn: 'Fields' }
    ],
    compute({ text, opt, L, I }) {
      const table = String(opt.table || '').trim();
      const fields = String(opt.fields || '').split(/[\s,，]+/).map(x => x.trim()).filter(Boolean);
      if (!table || !fields.length) return { out: '', stat: L('请填写表名与字段列表', 'stat.empty'), cls: 'warn' };
      const method = String(opt.method || '').trim() || 'demoMethod';
      const props = fields.map(camel);
      const resultMap = fields.map((f, i) => '  <' + (i === 0 && /^id$/i.test(f) ? 'id' : 'result') +
        ' column="' + f + '" property="' + props[i] + '"/>').join('\n');
      const where = String(text || '').trim() || 'id = #{id}';
      const cols = fields.join(', ');
      let sql;
      if (opt.type === 'insert') sql = 'INSERT INTO ' + table + ' (' + cols + ') VALUES (' + props.map(p => '#{' + p + '}').join(', ') + ')';
      else if (opt.type === 'update') sql = 'UPDATE ' + table + ' SET ' + fields.map((f, i) => f + ' = #{' + props[i] + '}').join(', ') + ' WHERE ' + where;
      else if (opt.type === 'delete') sql = 'DELETE FROM ' + table + ' WHERE ' + where;
      else sql = 'SELECT ' + cols + ' FROM ' + table + ' WHERE ' + where;
      const tag = opt.type === 'select' ? 'select' : (opt.type === 'insert' ? 'insert' : (opt.type === 'update' ? 'update' : 'delete'));
      const attr = opt.type === 'select' ? ' resultMap="BaseResultMap"' : '';
      const out = '<resultMap id="BaseResultMap" type="' + method + 'VO">\n' + resultMap + '\n</resultMap>\n\n' +
        '<' + tag + ' id="' + method + '"' + attr + '>\n  ' + sql + '\n</' + tag + '>\n\n<!-- ' +
        L('字段来自输入，请复核表结构与权限。', 'r.warn') + ' -->';
      return { out, stat: I('已生成 {n} 个字段', 'stat.done', { n: fields.length }), cls: 'ok' };
    }
  });

  reg({
    id: 'explain-interpreter', icon: 'EX', category: 'backend', tags: ['mysql', 'explain', 'sql', '慢查询', '调优'],
    i18n: {
      zh: {
        name: 'EXPLAIN 字段解读', desc: '把 MySQL EXPLAIN 结果转成逐列解释与风险提示', title: 'EXPLAIN 字段解读',
        workDesc: '本地解析粘贴的 EXPLAIN 表格，标注全表扫描、大 rows 与临时表风险。',
        ph: '粘贴 EXPLAIN 输出（首行为表头，列用空白分隔）…', 'btn.run': '解读', 'stat.done': '已解读 {n} 行', 'stat.empty': '请输入 EXPLAIN 输出',
        'r.row': '第 {n} 行：type={type}，key={key}，rows={rows}{risk}', 'r.risk.all': '（全表扫描风险）',
        'r.risk.rows': '（扫描行数较多）', 'r.risk.extra': '（出现 filesort / temporary）',
        'r.generic': '未识别为表格。常见关注点：type 是否为 ALL / index，key 是否命中预期索引，rows 是否过大，Extra 是否出现 Using filesort 或 Using temporary。'
      },
      en: {
        name: 'EXPLAIN Interpreter', desc: 'Turn MySQL EXPLAIN output into field explanations and risks', title: 'EXPLAIN Interpreter',
        workDesc: 'Parses a pasted EXPLAIN table locally and flags full scans, large row counts and temp tables.',
        ph: 'Paste EXPLAIN output (header first, columns whitespace-separated)…', 'btn.run': 'Explain', 'stat.done': 'Explained {n} rows', 'stat.empty': 'Enter EXPLAIN output',
        'r.row': 'Row {n}: type={type}, key={key}, rows={rows}{risk}', 'r.risk.all': ' (full table scan)',
        'r.risk.rows': ' (high row count)', 'r.risk.extra': ' (filesort / temporary)',
        'r.generic': 'No table detected. Check: type ALL/index, whether key matches the expected index, large rows, and Using filesort / Using temporary in Extra.'
      }
    },
    compute({ text, L, I }) {
      const arr = lines(text);
      if (!arr.length) return { out: '', stat: L('请输入 EXPLAIN 输出', 'stat.empty'), cls: 'warn' };
      const header = arr[0].toLowerCase().split(/\s+/);
      if (header.indexOf('type') < 0 || arr.length < 2) return { out: L('未识别为表格。常见关注点：type 是否为 ALL / index，key 是否命中预期索引，rows 是否过大，Extra 是否出现 Using filesort 或 Using temporary。', 'r.generic'), stat: '已解读 0 行', cls: 'warn' };
      const idx = k => header.indexOf(k);
      const rows = arr.slice(1);
      const out = rows.map((line, i) => {
        const cells = line.split(/\s+/);
        const type = cells[idx('type')] || '-';
        const key = idx('key') >= 0 ? (cells[idx('key')] || 'NULL') : 'NULL';
        const rowNum = idx('rows') >= 0 ? (cells[idx('rows')] || '0') : '0';
        const extra = idx('extra') >= 0 ? cells.slice(idx('extra')).join(' ') : '';
        let risk = '';
        if (/^(ALL|index)$/i.test(type)) risk += L('（全表扫描风险）', 'r.risk.all');
        if (Number(rowNum) > 10000) risk += L('（扫描行数较多）', 'r.risk.rows');
        if (/filesort|temporary/i.test(extra)) risk += L('（出现 filesort / temporary）', 'r.risk.extra');
        return I('r.row', 'r.row', { n: i + 1, type, key, rows: rowNum, risk });
      }).join('\n');
      return { out, stat: I('已解读 {n} 行', 'stat.done', { n: rows.length }), cls: /ALL|index/i.test(out) ? 'warn' : 'ok' };
    }
  });

  reg({
    id: 'jvm-options-gen', icon: 'JV', category: 'backend', tags: ['jvm', 'java', 'gc', '容器', '参数'],
    i18n: {
      zh: {
        name: 'JVM 参数生成器', desc: '堆、GC、容器感知与 GC 日志启动参数', title: 'JVM 参数生成器',
        workDesc: '按内存与 GC 选择生成 Java 启动参数，提供 2g 容器常用模板。',
        ph: '可选：追加自定义 JVM 参数…', 'btn.run': '生成', 'stat.done': '已生成启动参数', 'stat.empty': '请确认参数选项',
        'opt.heap': '堆内存', 'opt.gc': 'GC 策略', 'opt.container': '容器感知', 'opt.gclog': 'GC 日志',
        'h.1g': '1g', 'h.2g': '2g', 'h.4g': '4g', 'h.8g': '8g',
        'g.g1': 'G1GC', 'g.parallel': 'Parallel GC', 'g.z': 'ZGC',
        'r.warn': '生产环境请把 GC 日志目录挂载到持久化卷。'
      },
      en: {
        name: 'JVM Options Generator', desc: 'Heap, GC, container-aware and GC logging flags', title: 'JVM Options Generator',
        workDesc: 'Builds Java launch flags with a 2g container-oriented default.',
        ph: 'Optional: extra JVM flags…', 'btn.run': 'Generate', 'stat.done': 'Launch flags generated', 'stat.empty': 'Confirm the options',
        'opt.heap': 'Heap', 'opt.gc': 'GC', 'opt.container': 'Container aware', 'opt.gclog': 'GC log',
        'h.1g': '1g', 'h.2g': '2g', 'h.4g': '4g', 'h.8g': '8g',
        'g.g1': 'G1GC', 'g.parallel': 'Parallel GC', 'g.z': 'ZGC',
        'r.warn': 'Mount the GC log directory on a persistent volume in production.'
      }
    },
    options: [
      { id: 'heap', type: 'select', default: '2g', labelZh: '堆内存', labelEn: 'Heap', values: [
        ['1g', '1g', '1g'], ['2g', '2g', '2g'], ['4g', '4g', '4g'], ['8g', '8g', '8g']
      ] },
      { id: 'gc', type: 'select', default: 'g1', labelZh: 'GC 策略', labelEn: 'GC', values: [
        ['g1', 'G1GC', 'G1GC'], ['parallel', 'Parallel GC', 'Parallel GC'], ['z', 'ZGC', 'ZGC']
      ] },
      { id: 'container', type: 'check', default: true, labelZh: '容器感知', labelEn: 'Container aware' },
      { id: 'gclog', type: 'check', default: true, labelZh: 'GC 日志', labelEn: 'GC log' }
    ],
    compute({ text, opt, L }) {
      const heap = String(opt.heap || '2g').trim();
      const parts = ['-Xms' + heap, '-Xmx' + heap];
      if (opt.gc === 'z') parts.push('-XX:+UseZGC');
      else if (opt.gc === 'parallel') parts.push('-XX:+UseParallelGC');
      else parts.push('-XX:+UseG1GC', '-XX:MaxGCPauseMillis=200');
      if (opt.container) parts.push('-XX:+UseContainerSupport', '-XX:MaxRAMPercentage=70');
      if (opt.gclog) parts.push('-Xlog:gc*:file=logs/gc.log:time,uptime:filecount=5,filesize=50m');
      const extra = String(text || '').trim();
      if (extra) parts.push(extra);
      return { out: parts.join(' ') + '\n\n# ' + L('生产环境请把 GC 日志目录挂载到持久化卷。', 'r.warn'), stat: L('已生成启动参数', 'stat.done'), cls: 'ok' };
    }
  });

  reg({
    id: 'nacos-config-gen', icon: 'NC', category: 'backend', tags: ['nacos', '配置', 'data-id', 'yaml', 'json'],
    i18n: {
      zh: {
        name: 'Nacos 配置片段', desc: '生成 Nacos 配置导入 JSON / YAML 片段', title: 'Nacos 配置片段',
        workDesc: '按 data-id / group / namespace 组装导入载荷，本地校验命名格式。',
        ph: '粘贴配置内容…', 'btn.run': '生成', 'stat.done': '已生成导入载荷', 'stat.empty': '请输入配置内容',
        'opt.dataId': 'data-id', 'opt.group': 'group', 'opt.ns': 'namespace', 'opt.format': '配置格式',
        'f.yaml': 'YAML', 'f.json': 'JSON', 'f.properties': 'Properties',
        'r.badid': 'data-id 仅允许字母、数字、点、短横线与下划线。'
      },
      en: {
        name: 'Nacos Config Snippet', desc: 'Generate Nacos import payloads for JSON / YAML', title: 'Nacos Config Snippet',
        workDesc: 'Builds an import payload from data-id / group / namespace with local name validation.',
        ph: 'Paste configuration content…', 'btn.run': 'Generate', 'stat.done': 'Import payload generated', 'stat.empty': 'Enter configuration content',
        'opt.dataId': 'data-id', 'opt.group': 'group', 'opt.ns': 'namespace', 'opt.format': 'Format',
        'f.yaml': 'YAML', 'f.json': 'JSON', 'f.properties': 'Properties',
        'r.badid': 'data-id allows only letters, digits, dot, dash and underscore.'
      }
    },
    options: [
      { id: 'dataId', type: 'text', default: 'qjbg-mac', labelZh: 'data-id', labelEn: 'data-id' },
      { id: 'group', type: 'text', default: 'DEFAULT_GROUP', labelZh: 'group', labelEn: 'group' },
      { id: 'ns', type: 'text', default: '', labelZh: 'namespace', labelEn: 'namespace' },
      { id: 'format', type: 'select', default: 'yaml', labelZh: '配置格式', labelEn: 'Format', values: [
        ['yaml', 'YAML', 'YAML'], ['json', 'JSON', 'JSON'], ['properties', 'Properties', 'Properties']
      ] }
    ],
    compute({ text, opt, L }) {
      if (!String(text || '').trim()) return { out: '', stat: L('请输入配置内容', 'stat.empty'), cls: 'warn' };
      const dataId = String(opt.dataId || '').trim();
      if (!/^[A-Za-z0-9._-]+$/.test(dataId)) return { out: '', stat: L('data-id 仅允许字母、数字、点、短横线与下划线。', 'r.badid'), cls: 'err' };
      const payload = {
        dataId, group: String(opt.group || 'DEFAULT_GROUP').trim(),
        content: String(text), type: String(opt.format || 'yaml').toUpperCase()
      };
      if (String(opt.ns || '').trim()) payload.namespaceId = String(opt.ns).trim();
      return { out: JSON.stringify(payload, null, 2), stat: L('已生成导入载荷', 'stat.done'), cls: 'ok' };
    }
  });

  reg({
    id: 'http-curl-gen', icon: 'CU', category: 'backend', tags: ['curl', 'http', 'api', '命令', 'shell'],
    i18n: {
      zh: {
        name: 'curl 命令生成器', desc: '方法 / 头 / 认证 / 请求体 → 转义后的 curl 命令', title: 'curl 命令生成器',
        workDesc: '在本地拼装 curl 命令，参数做 shell 转义；不发送请求，不保存口令。',
        ph: '请求体或附加 header 文本…', 'btn.run': '生成', 'stat.done': '已生成 curl 命令', 'stat.empty': '请填写 URL',
        'opt.method': '方法', 'opt.url': 'URL', 'opt.auth': '认证', 'opt.bodyType': '请求体类型',
        'm.GET': 'GET', 'm.POST': 'POST', 'm.PUT': 'PUT', 'm.DELETE': 'DELETE',
        'a.none': '无', 'a.bearer': 'Bearer Token', 'a.basic': 'Basic Auth',
        'b.json': 'JSON', 'b.form': 'Form', 'b.none': '无请求体',
        'r.warn': '仅用于你已授权的接口。请把 <token> / user:password 替换为运行时凭据，勿写入命令行历史。'
      },
      en: {
        name: 'curl Command Generator', desc: 'Method / headers / auth / body → shell-escaped curl command', title: 'curl Command Generator',
        workDesc: 'Builds a curl command locally with shell escaping. No request is sent and no secret is stored.',
        ph: 'Request body or extra header text…', 'btn.run': 'Generate', 'stat.done': 'curl command generated', 'stat.empty': 'Enter a URL',
        'opt.method': 'Method', 'opt.url': 'URL', 'opt.auth': 'Auth', 'opt.bodyType': 'Body type',
        'm.GET': 'GET', 'm.POST': 'POST', 'm.PUT': 'PUT', 'm.DELETE': 'DELETE',
        'a.none': 'None', 'a.bearer': 'Bearer Token', 'a.basic': 'Basic Auth',
        'b.json': 'JSON', 'b.form': 'Form', 'b.none': 'No body',
        'r.warn': 'For authorized endpoints only. Replace <token> / user:password at runtime; do not store secrets in shell history.'
      }
    },
    options: [
      { id: 'method', type: 'select', default: 'GET', labelZh: '方法', labelEn: 'Method', values: [
        ['GET', 'GET', 'GET'], ['POST', 'POST', 'POST'], ['PUT', 'PUT', 'PUT'], ['DELETE', 'DELETE', 'DELETE']
      ] },
      { id: 'url', type: 'text', default: 'http://127.0.0.1:8080/api/v1/users', labelZh: 'URL', labelEn: 'URL' },
      { id: 'auth', type: 'select', default: 'none', labelZh: '认证', labelEn: 'Auth', values: [
        ['none', '无', 'None'], ['bearer', 'Bearer Token', 'Bearer Token'], ['basic', 'Basic Auth', 'Basic Auth']
      ] },
      { id: 'bodyType', type: 'select', default: 'none', labelZh: '请求体类型', labelEn: 'Body type', values: [
        ['none', '无请求体', 'No body'], ['json', 'JSON', 'JSON'], ['form', 'Form', 'Form']
      ] }
    ],
    compute({ text, opt, L, shq }) {
      const url = String(opt.url || '').trim();
      if (!url) return { out: '', stat: L('请填写 URL', 'stat.empty'), cls: 'warn' };
      const parts = ['curl', '-X', String(opt.method || 'GET'), shq(url)];
      if (opt.auth === 'bearer') parts.push('-H', shq('Authorization: Bearer <token>'));
      if (opt.auth === 'basic') parts.push('-u', shq('user:password'));
      const body = String(text || '').trim();
      if (opt.bodyType === 'json') {
        parts.push('-H', shq('Content-Type: application/json'));
        parts.push('--data', shq(body || '{}'));
      } else if (opt.bodyType === 'form') {
        parts.push('-H', shq('Content-Type: application/x-www-form-urlencoded'));
        parts.push('--data', shq(body || 'a=1&b=2'));
      }
      return {
        out: parts.join(' ') + '\n\n# ' + L('仅用于你已授权的接口。请把 <token> / user:password 替换为运行时凭据，勿写入命令行历史。', 'r.warn'),
        stat: L('已生成 curl 命令', 'stat.done'), cls: opt.auth === 'none' ? 'ok' : 'warn'
      };
    }
  });
})();
