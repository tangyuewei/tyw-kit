(function () {
  'use strict';
  const T = window.TywKit, P = window.TywKitP0, U = T.ui;
  const { L, q, setVal, setStat, setWarn, click, checked, val, field, select, check, warnBox, authorized, shq, validHost, validPort } = P;

  const ZH = {
    'tool.mysql-cli.name': 'MySQL 客户端命令', 'tool.mysql-cli.desc': '生成连接、库表查看、进程与导出命令',
    'tool.mysql-cli.title': 'MySQL 客户端命令', 'tool.mysql-cli.workDesc': '默认使用交互式口令提示；明文口令需显式勾选。',
    'tool.mysql-cli.host': '主机', 'tool.mysql-cli.port': '端口', 'tool.mysql-cli.user': '用户',
    'tool.mysql-cli.database': '数据库（可选）', 'tool.mysql-cli.databasePh': 'app',
    'tool.mysql-cli.action': '操作', 'tool.mysql-cli.actConnect': '连接',
    'tool.mysql-cli.actDbs': '查看数据库', 'tool.mysql-cli.actTables': '查看表',
    'tool.mysql-cli.actDesc': '查看表结构', 'tool.mysql-cli.table': '表名',
    'tool.mysql-cli.actQuery': '查询样例', 'tool.mysql-cli.actProcess': '查看进程',
    'tool.mysql-cli.actVars': '查看版本变量', 'tool.mysql-cli.actDump': '安全导出',
    'tool.mysql-cli.password': '使用明文口令（高级）', 'tool.mysql-cli.passwordPh': 'YOUR_PASSWORD',
    'tool.mysql-cli.stat.done': '已生成 MySQL 命令', 'tool.mysql-cli.stat.empty': '主机、端口、用户均为必填',
    'tool.mysql-cli.stat.invalid': '主机或端口不合法',
    'tool.mysql-cli.warn.password': '明文口令会进入 shell history，请谨慎使用。',
    'tool.mysql-cli.warn.dump': '导出文件包含数据，请按公司数据合规要求存储与传输。',
    'tool.redis-cli.name': 'Redis 客户端命令', 'tool.redis-cli.desc': '生成连接、探活、信息、键值与扫描命令',
    'tool.redis-cli.title': 'Redis 客户端命令', 'tool.redis-cli.workDesc': '默认不生成明文口令；KEYS 全扫需二次确认。',
    'tool.redis-cli.host': '主机', 'tool.redis-cli.port': '端口', 'tool.redis-cli.db': '数据库编号',
    'tool.redis-cli.action': '操作', 'tool.redis-cli.actConnect': '连接',
    'tool.redis-cli.actPing': 'PING 探活', 'tool.redis-cli.actInfo': 'INFO server',
    'tool.redis-cli.actDbsize': 'DBSIZE', 'tool.redis-cli.actGet': 'GET',
    'tool.redis-cli.actSet': 'SET + EX', 'tool.redis-cli.actTtl': 'TTL',
    'tool.redis-cli.actSlowlog': 'SLOWLOG GET 10', 'tool.redis-cli.actScan': 'SCAN 推荐写法',
    'tool.redis-cli.actKeys': 'KEYS *（危险）', 'tool.redis-cli.key': 'Key',
    'tool.redis-cli.value': 'Value', 'tool.redis-cli.expire': '过期秒数',
    'tool.redis-cli.forceKeys': '我确认在线上谨慎执行 KEYS *',
    'tool.redis-cli.password': '使用明文口令 -a（高级）', 'tool.redis-cli.passwordPh': 'YOUR_PASSWORD',
    'tool.redis-cli.stat.done': '已生成 Redis 命令', 'tool.redis-cli.stat.empty': '主机、端口与 Key 均为必填',
    'tool.redis-cli.stat.invalid': '主机或端口不合法',
    'tool.redis-cli.warn.password': '明文口令会进入 shell history；优先使用 REDISCLI_AUTH 环境变量。',
    'tool.redis-cli.warn.keys': 'KEYS * 会阻塞 Redis 主线程，请优先使用 SCAN。'
  };
  const EN = {
    'tool.mysql-cli.name': 'MySQL CLI Builder', 'tool.mysql-cli.desc': 'Generate connect, schema, process and dump commands',
    'tool.mysql-cli.title': 'MySQL CLI Builder', 'tool.mysql-cli.workDesc': 'Interactive password by default; plaintext password requires explicit confirmation.',
    'tool.mysql-cli.host': 'Host', 'tool.mysql-cli.port': 'Port', 'tool.mysql-cli.user': 'User',
    'tool.mysql-cli.database': 'Database (optional)', 'tool.mysql-cli.databasePh': 'app',
    'tool.mysql-cli.action': 'Action', 'tool.mysql-cli.actConnect': 'Connect',
    'tool.mysql-cli.actDbs': 'Show databases', 'tool.mysql-cli.actTables': 'Show tables',
    'tool.mysql-cli.actDesc': 'Describe table', 'tool.mysql-cli.table': 'Table',
    'tool.mysql-cli.actQuery': 'Sample query', 'tool.mysql-cli.actProcess': 'Show processlist',
    'tool.mysql-cli.actVars': 'Show version variables', 'tool.mysql-cli.actDump': 'Safe dump',
    'tool.mysql-cli.password': 'Use plaintext password (advanced)', 'tool.mysql-cli.passwordPh': 'YOUR_PASSWORD',
    'tool.mysql-cli.stat.done': 'MySQL command generated', 'tool.mysql-cli.stat.empty': 'Host, port and user are required',
    'tool.mysql-cli.stat.invalid': 'Invalid host or port',
    'tool.mysql-cli.warn.password': 'A plaintext password will be stored in shell history. Use with care.',
    'tool.mysql-cli.warn.dump': 'Dump files contain data. Store and transfer them according to your data policy.',
    'tool.redis-cli.name': 'Redis CLI Builder', 'tool.redis-cli.desc': 'Generate connect, ping, info, key and scan commands',
    'tool.redis-cli.title': 'Redis CLI Builder', 'tool.redis-cli.workDesc': 'No plaintext password by default; KEYS requires confirmation.',
    'tool.redis-cli.host': 'Host', 'tool.redis-cli.port': 'Port', 'tool.redis-cli.db': 'DB index',
    'tool.redis-cli.action': 'Action', 'tool.redis-cli.actConnect': 'Connect',
    'tool.redis-cli.actPing': 'PING', 'tool.redis-cli.actInfo': 'INFO server',
    'tool.redis-cli.actDbsize': 'DBSIZE', 'tool.redis-cli.actGet': 'GET',
    'tool.redis-cli.actSet': 'SET with EX', 'tool.redis-cli.actTtl': 'TTL',
    'tool.redis-cli.actSlowlog': 'SLOWLOG GET 10', 'tool.redis-cli.actScan': 'SCAN recommended',
    'tool.redis-cli.actKeys': 'KEYS * (dangerous)', 'tool.redis-cli.key': 'Key',
    'tool.redis-cli.value': 'Value', 'tool.redis-cli.expire': 'Expire seconds',
    'tool.redis-cli.forceKeys': 'I understand KEYS * may block Redis',
    'tool.redis-cli.password': 'Use plaintext -a password (advanced)', 'tool.redis-cli.passwordPh': 'YOUR_PASSWORD',
    'tool.redis-cli.stat.done': 'Redis command generated', 'tool.redis-cli.stat.empty': 'Host, port and key are required',
    'tool.redis-cli.stat.invalid': 'Invalid host or port',
    'tool.redis-cli.warn.password': 'A plaintext password will be stored in shell history. Prefer REDISCLI_AUTH.',
    'tool.redis-cli.warn.keys': 'KEYS * blocks the Redis main thread. Prefer SCAN.'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const badge = L('本地运行 · 不执行命令', 'tool.p0.badge');
  const authLine = () => '<div class="p0-authorized">' + authorized() + '</div>';

  T.register({
    id: 'mysql-cli-builder',
    name: L('MySQL 客户端命令', 'tool.mysql-cli.name'),
    desc: L('生成连接、库表查看、进程与导出命令', 'tool.mysql-cli.desc'),
    icon: 'SQL', tags: ['mysql', 'sql', '客户端', 'mysqldump'], category: 'ops',
    html: U.work({
      title: L('MySQL 客户端命令', 'tool.mysql-cli.title'),
      desc: L('默认使用交互式口令提示；明文口令需显式勾选。', 'tool.mysql-cli.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          field(L('主机', 'tool.mysql-cli.host'), '#host', '127.0.0.1', 'text', '127.0.0.1') +
          field(L('端口', 'tool.mysql-cli.port'), '#port', '3306', 'text', '3306') +
          field(L('用户', 'tool.mysql-cli.user'), '#user', 'root', 'text', 'root') +
          field(L('数据库（可选）', 'tool.mysql-cli.database'), '#db', 'app', 'text', 'app') +
          field(L('表名', 'tool.mysql-cli.table'), '#table', 'user', 'text', 'user') +
          select(L('操作', 'tool.mysql-cli.action'), '#action', [
            ['connect', L('连接', 'tool.mysql-cli.actConnect')],
            ['dbs', L('查看数据库', 'tool.mysql-cli.actDbs')],
            ['tables', L('查看表', 'tool.mysql-cli.actTables')],
            ['desc', L('查看表结构', 'tool.mysql-cli.actDesc')],
            ['query', L('查询样例', 'tool.mysql-cli.actQuery')],
            ['process', L('查看进程', 'tool.mysql-cli.actProcess')],
            ['vars', L('查看版本变量', 'tool.mysql-cli.actVars')],
            ['dump', L('安全导出', 'tool.mysql-cli.actDump')]
          ], 'connect') +
          check(L('使用明文口令（高级）', 'tool.mysql-cli.password'), '#usePass') +
          field(L('密码', 'tool.mysql-cli.password'), '#pass', 'YOUR_PASSWORD', 'password', 'YOUR_PASSWORD') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const host = val(root, '#host').trim(), port = val(root, '#port').trim(), user = val(root, '#user').trim(), db = val(root, '#db').trim(), table = val(root, '#table').trim();
        if (!host || !port || !user) { setStat(root, L('主机、端口、用户均为必填', 'tool.mysql-cli.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        if (!validHost(host) || !validPort(port)) { setStat(root, L('主机或端口不合法', 'tool.mysql-cli.stat.invalid'), 'err'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        const pass = checked(root, '#usePass') ? shq(val(root, '#pass') || 'YOUR_PASSWORD') : '-p';
        const base = 'mysql -h ' + host + ' -P ' + port + ' -u ' + user + ' ' + pass + (db ? ' ' + db : '');
        const action = val(root, '#action');
        let out = base, sql = '';
        if (action === 'dbs') sql = 'SHOW DATABASES;';
        if (action === 'tables') sql = 'SHOW TABLES;';
        if (action === 'desc') sql = 'DESC ' + (table || 'user') + ';';
        if (action === 'query') sql = 'SELECT * FROM ' + (table || 'user') + ' LIMIT 100;';
        if (action === 'process') sql = 'SHOW PROCESSLIST;';
        if (action === 'vars') sql = "SHOW VARIABLES LIKE 'version%';";
        if (action === 'dump') out = 'mysqldump -h ' + host + ' -P ' + port + ' -u ' + user + ' ' + pass + ' --single-transaction --quick ' + (db || 'app') + ' > ' + (db || 'app') + '.sql';
        else if (sql) out = base + ' -e ' + shq(sql);
        setVal(q(root, '#out'), out);
        setStat(root, L('已生成 MySQL 命令', 'tool.mysql-cli.stat.done'), 'ok');
        const warns = [];
        if (checked(root, '#usePass')) warns.push(L('明文口令会进入 shell history，请谨慎使用。', 'tool.mysql-cli.warn.password'));
        if (action === 'dump') warns.push(L('导出文件包含数据，请按公司数据合规要求存储与传输。', 'tool.mysql-cli.warn.dump'));
        setWarn(root, warns.length ? L('风险提示：', 'tool.p0.risk') + warns.join(' ') : '');
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setWarn(root, ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });

  T.register({
    id: 'redis-cli-builder',
    name: L('Redis 客户端命令', 'tool.redis-cli.name'),
    desc: L('生成连接、探活、信息、键值与扫描命令', 'tool.redis-cli.desc'),
    icon: 'RDS', tags: ['redis', 'redis-cli', '客户端', 'scan'], category: 'ops',
    html: U.work({
      title: L('Redis 客户端命令', 'tool.redis-cli.title'),
      desc: L('默认不生成明文口令；KEYS 全扫需二次确认。', 'tool.redis-cli.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          field(L('主机', 'tool.redis-cli.host'), '#host', '127.0.0.1', 'text', '127.0.0.1') +
          field(L('端口', 'tool.redis-cli.port'), '#port', '6379', 'text', '6379') +
          field(L('数据库编号', 'tool.redis-cli.db'), '#db', '0', 'text', '0') +
          field(L('Key', 'tool.redis-cli.key'), '#key', 'user:1', 'text', 'user:1') +
          field(L('Value', 'tool.redis-cli.value'), '#value', '{"name":"tyw"}', 'text', 'value') +
          field(L('过期秒数', 'tool.redis-cli.expire'), '#expire', '3600', 'text', '3600') +
          select(L('操作', 'tool.mysql-cli.action'), '#action', [
            ['connect', L('连接', 'tool.redis-cli.actConnect')],
            ['ping', 'PING'], ['info', 'INFO server'], ['dbsize', 'DBSIZE'],
            ['get', 'GET'], ['set', 'SET + EX'], ['ttl', 'TTL'],
            ['slowlog', 'SLOWLOG GET 10'], ['scan', 'SCAN'],
            ['keys', L('KEYS *（危险）', 'tool.redis-cli.actKeys')]
          ], 'connect') +
          check(L('使用明文口令 -a（高级）', 'tool.redis-cli.password'), '#usePass') +
          field(L('密码', 'tool.redis-cli.password'), '#pass', 'YOUR_PASSWORD', 'password', 'YOUR_PASSWORD') +
          check(L('我确认在线上谨慎执行 KEYS *', 'tool.redis-cli.forceKeys'), '#forceKeys') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const host = val(root, '#host').trim(), port = val(root, '#port').trim(), db = val(root, '#db').trim();
        if (!host || !port) { setStat(root, L('主机、端口与 Key 均为必填', 'tool.redis-cli.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        if (!validHost(host) || !validPort(port)) { setStat(root, L('主机或端口不合法', 'tool.redis-cli.stat.invalid'), 'err'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        const action = val(root, '#action');
        if (action === 'keys' && !checked(root, '#forceKeys')) {
          setStat(root, L('主机、端口与 Key 均为必填', 'tool.redis-cli.stat.empty'), 'warn');
          setWarn(root, L('风险提示：', 'tool.p0.risk') + L('KEYS * 会阻塞 Redis 主线程，请优先使用 SCAN。', 'tool.redis-cli.warn.keys'));
          setVal(q(root, '#out'), '');
          return;
        }
        const flags = '-h ' + host + ' -p ' + port + (db ? ' -n ' + db : '') +
          (checked(root, '#usePass') ? ' -a ' + shq(val(root, '#pass') || 'YOUR_PASSWORD') : '');
        const key = val(root, '#key').trim() || 'user:1';
        const cmds = {
          connect: '', ping: 'PING', info: 'INFO server', dbsize: 'DBSIZE',
          get: 'GET ' + key,
          set: 'SET ' + key + ' ' + shq(val(root, '#value') || 'value') + ' EX ' + (val(root, '#expire').trim() || '3600'),
          ttl: 'TTL ' + key, slowlog: 'SLOWLOG GET 10',
          scan: "SCAN 0 MATCH 'user:*' COUNT 100", keys: 'KEYS *'
        };
        const out = 'redis-cli ' + flags + (cmds[action] ? ' ' + cmds[action] : '');
        setVal(q(root, '#out'), out);
        setStat(root, L('已生成 Redis 命令', 'tool.redis-cli.stat.done'), 'ok');
        const warns = [];
        if (checked(root, '#usePass')) warns.push(L('明文口令会进入 shell history；优先使用 REDISCLI_AUTH 环境变量。', 'tool.redis-cli.warn.password'));
        if (action === 'keys') warns.push(L('KEYS * 会阻塞 Redis 主线程，请优先使用 SCAN。', 'tool.redis-cli.warn.keys'));
        setWarn(root, warns.length ? L('风险提示：', 'tool.p0.risk') + warns.join(' ') : '');
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setWarn(root, ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });
})();
