(function () {
  'use strict';
  const T = window.TywKit, P = window.TywKitP0, U = T.ui;
  const { L, I, q, setVal, setStat, setWarn, click, checked, val, field, select, check, outArea, warnBox, authorized, shq, validHost, validPort } = P;

  const ZH = {
    'tool.ssh-command.name': 'SSH 命令生成', 'tool.ssh-command.desc': '按端口 / 私钥 / 远程命令生成 SSH 连接命令',
    'tool.ssh-command.title': 'SSH 命令生成', 'tool.ssh-command.workDesc': '只生成可复制命令，不尝试连接远程机器。',
    'tool.ssh-command.example': '示例模板', 'tool.ssh-command.ex.port': '端口连接示例',
    'tool.ssh-command.ex.key': '私钥连接示例', 'tool.ssh-command.ex.keycmd': '私钥 + 命令示例',
    'tool.ssh-command.ex.custom': '自定义', 'tool.ssh-command.user': '用户', 'tool.ssh-command.host': '主机',
    'tool.ssh-command.port': '端口', 'tool.ssh-command.key': '私钥路径', 'tool.ssh-command.keyPh': 'ai-kf-key.pem',
    'tool.ssh-command.cmd': '远程命令（可选）', 'tool.ssh-command.cmdPh': 'systemctl status app',
    'tool.ssh-command.password': '使用密码（sshpass，高级）', 'tool.ssh-command.passwordPh': 'YOUR_PASSWORD',
    'tool.ssh-command.skipCheck': '跳过主机密钥检查（仅测试环境）',
    'tool.ssh-command.stat.done': '已生成 SSH 命令', 'tool.ssh-command.stat.empty': '用户与主机不能为空',
    'tool.ssh-command.stat.invalid': '主机或端口不合法',
    'tool.ssh-command.warn.password': '明文口令会进入 shell history，请谨慎使用。',
    'tool.ssh-command.warn.skip': '跳过主机密钥检查会削弱中间人攻击防护，仅限测试环境。',
    'tool.ssh-file.name': '文件上传 / 下载', 'tool.ssh-file.desc': '生成 scp / rsync 上行与下行命令',
    'tool.ssh-file.title': '文件上传 / 下载', 'tool.ssh-file.workDesc': '默认不生成 --delete；镜像删除需二次确认。',
    'tool.ssh-file.direction': '方向', 'tool.ssh-file.upload': '上传', 'tool.ssh-file.download': '下载',
    'tool.ssh-file.tool': '工具', 'tool.ssh-file.local': '本地路径', 'tool.ssh-file.remote': '远程路径',
    'tool.ssh-file.recursive': '递归 (-r)', 'tool.ssh-file.delete': '镜像删除 (--delete)',
    'tool.ssh-file.confirmDelete': '我确认要镜像删除目标目录',
    'tool.ssh-file.stat.done': '已生成传输命令', 'tool.ssh-file.stat.empty': '本地路径与远程路径不能为空',
    'tool.ssh-file.warn.delete': '--delete 会删除目标端多余文件，请先确认路径。',
    'tool.ssh-config.name': 'SSH Config 生成', 'tool.ssh-config.desc': '生成 ~/.ssh/config 的 Host 片段',
    'tool.ssh-config.title': 'SSH Config 生成', 'tool.ssh-config.workDesc': '生成最小可用 Host 配置；不包含密码或敏感信息。',
    'tool.ssh-config.alias': 'Host 别名', 'tool.ssh-config.identity': 'IdentityFile 路径',
    'tool.ssh-config.keepalive': 'ServerAliveInterval', 'tool.ssh-config.compression': '启用压缩',
    'tool.ssh-config.stat.done': '已生成 SSH Config 片段', 'tool.ssh-config.stat.empty': '别名与主机不能为空'
  };
  const EN = {
    'tool.ssh-command.name': 'SSH Command Builder', 'tool.ssh-command.desc': 'Generate ssh commands by port, key and remote command',
    'tool.ssh-command.title': 'SSH Command Builder', 'tool.ssh-command.workDesc': 'Generates copyable commands only. It never connects to a remote host.',
    'tool.ssh-command.example': 'Example template', 'tool.ssh-command.ex.port': 'Port example',
    'tool.ssh-command.ex.key': 'Key example', 'tool.ssh-command.ex.keycmd': 'Key + command example',
    'tool.ssh-command.ex.custom': 'Custom', 'tool.ssh-command.user': 'User', 'tool.ssh-command.host': 'Host',
    'tool.ssh-command.port': 'Port', 'tool.ssh-command.key': 'Private key path', 'tool.ssh-command.keyPh': 'ai-kf-key.pem',
    'tool.ssh-command.cmd': 'Remote command (optional)', 'tool.ssh-command.cmdPh': 'systemctl status app',
    'tool.ssh-command.password': 'Use password (sshpass, advanced)', 'tool.ssh-command.passwordPh': 'YOUR_PASSWORD',
    'tool.ssh-command.skipCheck': 'Skip host key check (test only)',
    'tool.ssh-command.stat.done': 'SSH command generated', 'tool.ssh-command.stat.empty': 'User and host are required',
    'tool.ssh-command.stat.invalid': 'Invalid host or port',
    'tool.ssh-command.warn.password': 'A plaintext password will be stored in shell history. Use with care.',
    'tool.ssh-command.warn.skip': 'Skipping host key checks weakens MITM protection. Test environments only.',
    'tool.ssh-file.name': 'File Transfer', 'tool.ssh-file.desc': 'Generate scp / rsync upload and download commands',
    'tool.ssh-file.title': 'File Transfer', 'tool.ssh-file.workDesc': '--delete is off by default and requires confirmation.',
    'tool.ssh-file.direction': 'Direction', 'tool.ssh-file.upload': 'Upload', 'tool.ssh-file.download': 'Download',
    'tool.ssh-file.tool': 'Tool', 'tool.ssh-file.local': 'Local path', 'tool.ssh-file.remote': 'Remote path',
    'tool.ssh-file.recursive': 'Recursive (-r)', 'tool.ssh-file.delete': 'Mirror delete (--delete)',
    'tool.ssh-file.confirmDelete': 'I confirm mirror deletion on the target',
    'tool.ssh-file.stat.done': 'Transfer command generated', 'tool.ssh-file.stat.empty': 'Local and remote paths are required',
    'tool.ssh-file.warn.delete': '--delete removes extra files on the target. Verify the path first.',
    'tool.ssh-config.name': 'SSH Config Generator', 'tool.ssh-config.desc': 'Generate a Host block for ~/.ssh/config',
    'tool.ssh-config.title': 'SSH Config Generator', 'tool.ssh-config.workDesc': 'Generates a minimal Host block with no passwords or secrets.',
    'tool.ssh-config.alias': 'Host alias', 'tool.ssh-config.identity': 'IdentityFile path',
    'tool.ssh-config.keepalive': 'ServerAliveInterval', 'tool.ssh-config.compression': 'Enable compression',
    'tool.ssh-config.stat.done': 'SSH Config generated', 'tool.ssh-config.stat.empty': 'Alias and host are required'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const badge = L('本地运行 · 不执行命令', 'tool.p0.badge');
  const authLine = () => '<div class="p0-authorized">' + authorized() + '</div>';
  const safeToken = s => {
    const v = String(s == null ? '' : s);
    return /^[\w./:@+=-]+$/.test(v) ? v : shq(v);
  };
  const sshFlags = root => {
    const flags = [], key = val(root, '#key').trim();
    if (key) flags.push('-i ' + safeToken(key));
    if (checked(root, '#skipCheck')) flags.push('-o StrictHostKeyChecking=no');
    return flags;
  };

  T.register({
    id: 'ssh-command-builder',
    name: L('SSH 命令生成', 'tool.ssh-command.name'),
    desc: L('按端口 / 私钥 / 远程命令生成 SSH 连接命令', 'tool.ssh-command.desc'),
    icon: 'SSH', tags: ['ssh', '连接', '远程', 'pem', 'root'], category: 'ops',
    html: U.work({
      title: L('SSH 命令生成', 'tool.ssh-command.title'),
      desc: L('只生成可复制命令，不尝试连接远程机器。', 'tool.ssh-command.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          select(L('示例模板', 'tool.ssh-command.example'), '#example', [
            ['port', L('端口连接示例', 'tool.ssh-command.ex.port')],
            ['key', L('私钥连接示例', 'tool.ssh-command.ex.key')],
            ['keycmd', L('私钥 + 命令示例', 'tool.ssh-command.ex.keycmd')],
            ['custom', L('自定义', 'tool.ssh-command.ex.custom')]
          ], 'keycmd') +
          field(L('用户', 'tool.ssh-command.user'), '#user', 'root', 'text', 'root') +
          field(L('主机', 'tool.ssh-command.host'), '#host', '127.0.0.1', 'text', '127.0.0.1') +
          field(L('端口', 'tool.ssh-command.port'), '#port', '22', 'text', '22') +
          field(L('私钥路径', 'tool.ssh-command.key'), '#key', 'ai-kf-key.pem', 'text', 'ai-kf-key.pem') +
          field(L('远程命令（可选）', 'tool.ssh-command.cmd'), '#cmd', 'systemctl status app', 'text', 'systemctl status app') +
          check(L('使用密码（sshpass，高级）', 'tool.ssh-command.password'), '#usePass') +
          field(L('密码', 'tool.ssh-command.password'), '#pass', 'YOUR_PASSWORD', 'password', 'YOUR_PASSWORD') +
          check(L('跳过主机密钥检查（仅测试环境）', 'tool.ssh-command.skipCheck'), '#skipCheck') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const preset = () => {
        const mode = val(root, '#example');
        if (mode === 'port') { setVal(q(root, '#key'), ''); setVal(q(root, '#cmd'), ''); }
        if (mode === 'key') { setVal(q(root, '#key'), 'ai-kf-key.pem'); setVal(q(root, '#cmd'), ''); }
        if (mode === 'keycmd') { setVal(q(root, '#key'), 'ai-kf-key.pem'); setVal(q(root, '#cmd'), 'systemctl status app'); }
      };
      const run = () => {
        const user = val(root, '#user').trim(), host = val(root, '#host').trim(), port = val(root, '#port').trim(), cmd = val(root, '#cmd').trim();
        if (!user || !host) { setStat(root, L('用户与主机不能为空', 'tool.ssh-command.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        if (!validHost(host) || !validPort(port)) { setStat(root, L('主机或端口不合法', 'tool.ssh-command.stat.invalid'), 'err'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        const flags = sshFlags(root);
        flags.push('-p ' + port);
        let cmdLine = 'ssh ' + flags.join(' ') + ' ' + safeToken(user + '@' + host);
        if (cmd) cmdLine += ' ' + shq(cmd);
        if (checked(root, '#usePass')) cmdLine = "sshpass -p " + shq(val(root, '#pass') || 'YOUR_PASSWORD') + ' ' + cmdLine;
        setVal(q(root, '#out'), cmdLine);
        setStat(root, L('已生成 SSH 命令', 'tool.ssh-command.stat.done'), 'ok');
        const warns = [];
        if (checked(root, '#usePass')) warns.push(L('明文口令会进入 shell history，请谨慎使用。', 'tool.ssh-command.warn.password'));
        if (checked(root, '#skipCheck')) warns.push(L('跳过主机密钥检查会削弱中间人攻击防护，仅限测试环境。', 'tool.ssh-command.warn.skip'));
        setWarn(root, warns.length ? L('风险提示：', 'tool.p0.risk') + warns.join(' ') : '');
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { ['#user','#host','#port','#key','#cmd','#pass'].forEach(s => setVal(q(root, s), '')); setWarn(root, ''); setVal(q(root, '#out'), ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      P.bind(q(root, '#example'), 'change', () => { preset(); run(); });
      run();
    }
  });

  T.register({
    id: 'ssh-file-transfer',
    name: L('文件上传 / 下载', 'tool.ssh-file.name'),
    desc: L('生成 scp / rsync 上行与下行命令', 'tool.ssh-file.desc'),
    icon: 'SCP', tags: ['scp', 'rsync', '上传', '下载', 'ssh'], category: 'ops',
    html: U.work({
      title: L('文件上传 / 下载', 'tool.ssh-file.title'),
      desc: L('默认不生成 --delete；镜像删除需二次确认。', 'tool.ssh-file.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          select(L('方向', 'tool.ssh-file.direction'), '#direction', [
            ['up', L('上传', 'tool.ssh-file.upload')], ['down', L('下载', 'tool.ssh-file.download')]
          ], 'up') +
          select(L('工具', 'tool.ssh-file.tool'), '#tool', [['scp', 'scp'], ['rsync', 'rsync']], 'scp') +
          field(L('用户', 'tool.ssh-command.user'), '#user', 'root', 'text', 'root') +
          field(L('主机', 'tool.ssh-command.host'), '#host', '127.0.0.1', 'text', '127.0.0.1') +
          field(L('端口', 'tool.ssh-command.port'), '#port', '22', 'text', '22') +
          field(L('私钥路径', 'tool.ssh-command.key'), '#key', 'ai-kf-key.pem', 'text', 'ai-kf-key.pem') +
          field(L('本地路径', 'tool.ssh-file.local'), '#local', './dist', 'text', './dist') +
          field(L('远程路径', 'tool.ssh-file.remote'), '#remote', '/opt/app/', 'text', '/opt/app/') +
          check(L('递归 (-r)', 'tool.ssh-file.recursive'), '#recursive', true) +
          check(L('镜像删除 (--delete)', 'tool.ssh-file.delete'), '#delete') +
          check(L('我确认要镜像删除目标目录', 'tool.ssh-file.confirmDelete'), '#confirmDelete') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const user = val(root, '#user').trim(), host = val(root, '#host').trim(), port = val(root, '#port').trim();
        const local = val(root, '#local').trim(), remote = val(root, '#remote').trim(), tool = val(root, '#tool');
        if (!user || !host || !local || !remote) { setStat(root, L('本地路径与远程路径不能为空', 'tool.ssh-file.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        if (!validHost(host) || !validPort(port)) { setStat(root, L('主机或端口不合法', 'tool.ssh-command.stat.invalid'), 'err'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        const target = safeToken(user + '@' + host), key = val(root, '#key').trim();
        const dest = val(root, '#direction') === 'up' ? [local, target + ':' + remote] : [target + ':' + remote, local];
        let cmd;
        if (tool === 'scp') {
          cmd = 'scp';
          if (checked(root, '#recursive')) cmd += ' -r';
          if (key) cmd += ' -i ' + safeToken(key);
          cmd += ' -P ' + port + ' ' + dest.join(' ');
        } else {
          const ssh = 'ssh -p ' + port + (key ? ' -i ' + safeToken(key) : '');
          cmd = 'rsync -avz';
          if (checked(root, '#delete') && checked(root, '#confirmDelete')) cmd += ' --delete';
          cmd += ' -e ' + shq(ssh) + ' ' + dest.join(' ');
        }
        setVal(q(root, '#out'), cmd);
        setStat(root, L('已生成传输命令', 'tool.ssh-file.stat.done'), 'ok');
        setWarn(root, checked(root, '#delete') && !checked(root, '#confirmDelete')
          ? L('风险提示：', 'tool.p0.risk') + L('--delete 会删除目标端多余文件，请先确认路径。', 'tool.ssh-file.warn.delete') : '');
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setWarn(root, ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });

  T.register({
    id: 'ssh-config-generator',
    name: L('SSH Config 生成', 'tool.ssh-config.name'),
    desc: L('生成 ~/.ssh/config 的 Host 片段', 'tool.ssh-config.desc'),
    icon: 'CFG', tags: ['ssh', 'config', 'Host', 'IdentityFile'], category: 'ops',
    html: U.work({
      title: L('SSH Config 生成', 'tool.ssh-config.title'),
      desc: L('生成最小可用 Host 配置；不包含密码或敏感信息。', 'tool.ssh-config.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          field(L('Host 别名', 'tool.ssh-config.alias'), '#alias', 'ai-kf', 'text', 'ai-kf') +
          field(L('用户', 'tool.ssh-command.user'), '#user', 'root', 'text', 'root') +
          field(L('主机', 'tool.ssh-command.host'), '#host', '127.0.0.1', 'text', '127.0.0.1') +
          field(L('端口', 'tool.ssh-command.port'), '#port', '22', 'text', '22') +
          field(L('IdentityFile 路径', 'tool.ssh-config.identity'), '#identity', '~/.ssh/ai-kf-key.pem', 'text', '~/.ssh/id_ed25519') +
          field(L('ServerAliveInterval', 'tool.ssh-config.keepalive'), '#keepalive', '60', 'text', '60') +
          check(L('启用压缩', 'tool.ssh-config.compression'), '#compression') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea></div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const alias = val(root, '#alias').trim(), host = val(root, '#host').trim();
        if (!alias || !host) { setStat(root, L('别名与主机不能为空', 'tool.ssh-config.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); return; }
        if (!validHost(host) || !validPort(val(root, '#port'))) { setStat(root, L('主机或端口不合法', 'tool.ssh-command.stat.invalid'), 'err'); setVal(q(root, '#out'), ''); return; }
        const lines = [
          'Host ' + alias,
          '  HostName ' + host,
          '  User ' + val(root, '#user').trim(),
          '  Port ' + val(root, '#port').trim(),
          '  IdentityFile ' + val(root, '#identity').trim(),
          '  IdentitiesOnly yes'
        ];
        if (val(root, '#keepalive').trim()) lines.push('  ServerAliveInterval ' + val(root, '#keepalive').trim());
        if (checked(root, '#compression')) lines.push('  Compression yes');
        setVal(q(root, '#out'), lines.join('\n'));
        setStat(root, L('已生成 SSH Config 片段', 'tool.ssh-config.stat.done'), 'ok');
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });
})();
