(function () {
  'use strict';

  const reg = window.TywKitRoadmap.reg;
  const lines = s => String(s || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const toInt = a => a.reduce((n, x) => (n * 256 + Number(x)) >>> 0, 0);
  const toIp = n => [24, 16, 8, 0].map(shift => ((n >>> shift) & 255)).join('.');

  reg({
    id: 'ipv4-subnet', icon: 'IP', category: 'ops', tags: ['ip', 'cidr', '子网', '掩码', '网络'],
    i18n: {
      zh: {
        name: 'IPv4 子网计算器', desc: '地址 / CIDR → 网络号、广播地址与可用 IP', title: 'IPv4 子网计算器',
        workDesc: '本地计算 IPv4 子网信息，支持无 CIDR 时默认 /24。',
        ph: '例如：192.168.1.10/24', 'btn.run': '计算', 'stat.done': '计算完成 · /{n}', 'stat.empty': '请输入 IPv4 地址',
        'r.ip': '地址：{v}', 'r.mask': '掩码：{v}', 'r.network': '网络号：{v}',
        'r.broadcast': '广播地址：{v}', 'r.range': '可用 IP：{a} ~ {b}', 'r.hosts': '可用主机数：{n}',
        'r.invalid': '地址或掩码不合法，CIDR 需在 0-32 之间。'
      },
      en: {
        name: 'IPv4 Subnet Calculator', desc: 'Address / CIDR → network, broadcast and usable IPs', title: 'IPv4 Subnet Calculator',
        workDesc: 'Calculates IPv4 subnet details locally; defaults to /24 when CIDR is omitted.',
        ph: 'e.g. 192.168.1.10/24', 'btn.run': 'Calculate', 'stat.done': 'Calculated · /{n}', 'stat.empty': 'Enter an IPv4 address',
        'r.ip': 'Address: {v}', 'r.mask': 'Mask: {v}', 'r.network': 'Network: {v}',
        'r.broadcast': 'Broadcast: {v}', 'r.range': 'Usable IPs: {a} ~ {b}', 'r.hosts': 'Usable hosts: {n}',
        'r.invalid': 'Invalid address or mask; CIDR must be 0-32.'
      }
    },
    compute({ text, L, I }) {
      const raw = String(text || '').trim();
      if (!raw) return { out: '', stat: L('请输入 IPv4 地址', 'stat.empty'), cls: 'warn' };
      const m = raw.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?:\/(\d{1,2}))?$/);
      if (!m || m.slice(1, 5).some(x => Number(x) > 255)) return { out: '', stat: L('地址或掩码不合法，CIDR 需在 0-32 之间。', 'r.invalid'), cls: 'err' };
      const prefix = m[5] == null ? 24 : Number(m[5]);
      if (prefix < 0 || prefix > 32) return { out: '', stat: L('地址或掩码不合法，CIDR 需在 0-32 之间。', 'r.invalid'), cls: 'err' };
      const ip = toInt(m.slice(1, 5).map(Number));
      const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
      const network = (ip & mask) >>> 0;
      const broadcast = (network | (~mask >>> 0)) >>> 0;
      const hosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.pow(2, 32 - prefix) - 2;
      const first = prefix === 32 ? network : (network + 1) >>> 0;
      const last = prefix === 32 ? network : (broadcast - 1) >>> 0;
      const out = [
        I('地址：{v}', 'r.ip', { v: toIp(ip) }),
        I('掩码：{v}', 'r.mask', { v: toIp(mask) }),
        I('网络号：{v}', 'r.network', { v: toIp(network) }),
        I('广播地址：{v}', 'r.broadcast', { v: toIp(broadcast) }),
        I('可用 IP：{a} ~ {b}', 'r.range', { a: toIp(first), b: toIp(last) }),
        I('可用主机数：{n}', 'r.hosts', { n: hosts })
      ].join('\n');
      return { out, stat: I('计算完成 · /{n}', 'stat.done', { n: prefix }), cls: 'ok' };
    }
  });

  reg({
    id: 'docker-run-to-compose', icon: 'DK', category: 'ops', tags: ['docker', 'compose', '容器', '命令', 'yaml'],
    i18n: {
      zh: {
        name: 'docker run → Compose', desc: 'docker run 参数转换为 compose YAML 片段', title: 'docker run → Compose',
        workDesc: '解析常用 docker run 参数并输出 compose services 片段；不执行命令。',
        ph: 'docker run -d --name app -p 8080:8080 -e ENV=prod -v /data:/data nginx:latest', 'btn.run': '转换',
        'stat.done': '已生成 Compose 片段', 'stat.empty': '请输入 docker run 命令',
        'r.services': 'services:', 'r.image': 'image: {v}', 'r.name': 'container_name: {v}',
        'r.ports': '- "{v}"', 'r.env': '{k}: "{v}"', 'r.volumes': '- {v}', 'r.restart': 'restart: unless-stopped',
        'r.noimage': '未识别到镜像名。'
      },
      en: {
        name: 'docker run → Compose', desc: 'Convert docker run arguments into a compose YAML snippet', title: 'docker run → Compose',
        workDesc: 'Parses common docker run flags into a compose services snippet. No command is executed.',
        ph: 'docker run -d --name app -p 8080:8080 -e ENV=prod -v /data:/data nginx:latest', 'btn.run': 'Convert',
        'stat.done': 'Compose snippet generated', 'stat.empty': 'Enter a docker run command',
        'r.services': 'services:', 'r.image': 'image: {v}', 'r.name': 'container_name: {v}',
        'r.ports': '- "{v}"', 'r.env': '{k}: "{v}"', 'r.volumes': '- {v}', 'r.restart': 'restart: unless-stopped',
        'r.noimage': 'No image name found.'
      }
    },
    compute({ text, L, I }) {
      const raw = String(text || '').trim();
      if (!raw) return { out: '', stat: L('请输入 docker run 命令', 'stat.empty'), cls: 'warn' };
      const tokens = raw.match(/"[^"]*"|'[^']*'|\S+/g) || [];
      const unq = s => String(s).replace(/^['"]|['"]$/g, '');
      const env = [], ports = [], volumes = [];
      let name = '', image = '', detach = false;
      for (let i = 0; i < tokens.length; i++) {
        const tk = tokens[i];
        if (tk === '-d' || tk === '--detach') { detach = true; continue; }
        if (tk === '--name') { name = unq(tokens[++i] || ''); continue; }
        if (tk === '-p' || tk === '--publish') { ports.push(unq(tokens[++i] || '')); continue; }
        if (tk === '-e' || tk === '--env') {
          const pair = unq(tokens[++i] || ''), pos = pair.indexOf('=');
          env.push(pos >= 0 ? [pair.slice(0, pos), pair.slice(pos + 1)] : [pair, '']);
          continue;
        }
        if (tk === '-v' || tk === '--volume') { volumes.push(unq(tokens[++i] || '')); continue; }
        if (tk === 'docker' || tk === 'run' || /^-/.test(tk)) continue;
        image = unq(tk);
      }
      if (!image) return { out: '', stat: L('未识别到镜像名。', 'r.noimage'), cls: 'warn' };
      const out = [
        L('services:', 'r.services'),
        '  app:',
        '    ' + I('r.image', 'r.image', { v: image }),
        name ? '    ' + I('r.name', 'r.name', { v: name }) : '',
        '    ' + L('restart: unless-stopped', 'r.restart'),
        ports.length ? '    ports:\n' + ports.map(p => '      ' + I('r.ports', 'r.ports', { v: p })).join('\n') : '',
        env.length ? '    environment:\n' + env.map(([k, v]) => '      ' + I('r.env', 'r.env', { k, v })).join('\n') : '',
        volumes.length ? '    volumes:\n' + volumes.map(v => '      ' + I('r.volumes', 'r.volumes', { v })).join('\n') : ''
      ].filter(x => x !== '').join('\n');
      return { out, stat: L('已生成 Compose 片段', 'stat.done'), cls: 'ok' };
    }
  });

  reg({
    id: 'systemd-unit-gen', icon: 'SD', category: 'ops', tags: ['systemd', 'linux', 'service', 'java', '部署'],
    i18n: {
      zh: {
        name: 'systemd unit 生成器', desc: '应用参数 → service unit 片段', title: 'systemd unit 生成器',
        workDesc: '生成 Java 应用的 systemd service 片段，默认优雅停止与失败重启。',
        ph: '可选：追加 ExecStart 参数…', 'btn.run': '生成', 'stat.done': '已生成 unit 文件', 'stat.empty': '请填写应用名称',
        'opt.name': '服务名', 'opt.user': '运行用户', 'opt.java': 'Java 路径', 'opt.jar': 'JAR 路径',
        'opt.port': '端口', 'opt.workdir': '工作目录',
        'r.unit': '[Unit]', 'r.desc': 'Description={v} service', 'r.after': 'After=network.target',
        'r.service': '[Service]', 'r.user': 'User={v}', 'r.workdir': 'WorkingDirectory={v}',
        'r.exec': 'ExecStart={java} -jar {jar} --server.port={port}',
        'r.stop': 'ExecStop=/bin/kill -TERM $MAINPID', 'r.restart': 'Restart=on-failure',
        'r.install': '[Install]', 'r.wanted': 'WantedBy=multi-user.target',
        'r.warn': '请用 systemctl daemon-reload 后启用；路径与用户需在实际机器上确认。'
      },
      en: {
        name: 'systemd unit generator', desc: 'App parameters → service unit snippet', title: 'systemd unit generator',
        workDesc: 'Generates a systemd service unit for a Java app with graceful stop and restart on failure.',
        ph: 'Optional: extra ExecStart arguments…', 'btn.run': 'Generate', 'stat.done': 'Unit file generated', 'stat.empty': 'Enter a service name',
        'opt.name': 'Service name', 'opt.user': 'User', 'opt.java': 'Java path', 'opt.jar': 'JAR path',
        'opt.port': 'Port', 'opt.workdir': 'Working directory',
        'r.unit': '[Unit]', 'r.desc': 'Description={v} service', 'r.after': 'After=network.target',
        'r.service': '[Service]', 'r.user': 'User={v}', 'r.workdir': 'WorkingDirectory={v}',
        'r.exec': 'ExecStart={java} -jar {jar} --server.port={port}',
        'r.stop': 'ExecStop=/bin/kill -TERM $MAINPID', 'r.restart': 'Restart=on-failure',
        'r.install': '[Install]', 'r.wanted': 'WantedBy=multi-user.target',
        'r.warn': 'Run systemctl daemon-reload before enabling. Confirm paths and user on the target host.'
      }
    },
    options: [
      { id: 'name', type: 'text', default: 'app', labelZh: '服务名', labelEn: 'Service name' },
      { id: 'user', type: 'text', default: 'app', labelZh: '运行用户', labelEn: 'User' },
      { id: 'java', type: 'text', default: '/usr/bin/java', labelZh: 'Java 路径', labelEn: 'Java path' },
      { id: 'jar', type: 'text', default: '/opt/app/app.jar', labelZh: 'JAR 路径', labelEn: 'JAR path' },
      { id: 'port', type: 'text', default: '8080', labelZh: '端口', labelEn: 'Port' },
      { id: 'workdir', type: 'text', default: '/opt/app', labelZh: '工作目录', labelEn: 'Working directory' }
    ],
    compute({ text, opt, L, I }) {
      const name = String(opt.name || '').trim();
      if (!name) return { out: '', stat: L('请填写应用名称', 'stat.empty'), cls: 'warn' };
      const extra = String(text || '').trim();
      const exec = I('r.exec', 'r.exec', {
        java: String(opt.java || '/usr/bin/java').trim(), jar: String(opt.jar || '').trim(),
        port: String(opt.port || '8080').trim()
      }) + (extra ? ' ' + extra : '');
      const out = [
        L('[Unit]', 'r.unit'), I('Description={v} service', 'r.desc', { v: name }), L('After=network.target', 'r.after'), '',
        L('[Service]', 'r.service'), I('User={v}', 'r.user', { v: String(opt.user || 'app').trim() }),
        I('WorkingDirectory={v}', 'r.workdir', { v: String(opt.workdir || '').trim() }), exec,
        L('ExecStop=/bin/kill -TERM $MAINPID', 'r.stop'), L('Restart=on-failure', 'r.restart'), '',
        L('[Install]', 'r.install'), L('WantedBy=multi-user.target', 'r.wanted'), '',
        '# ' + L('请用 systemctl daemon-reload 后启用；路径与用户需在实际机器上确认。', 'r.warn')
      ].join('\n');
      return { out, stat: L('已生成 unit 文件', 'stat.done'), cls: 'ok' };
    }
  });

  reg({
    id: 'log-pattern-extractor', icon: 'LP', category: 'ops', tags: ['日志', '正则', '脱敏', '排障', '运维'],
    i18n: {
      zh: {
        name: '日志模式提取与脱敏', desc: '从日志中归纳高频模式并预览脱敏结果', title: '日志模式提取与脱敏',
        workDesc: '把数字、IP、UUID 归一化为占位符后统计频次；对手机号、令牌做本地脱敏预览。',
        ph: '粘贴日志片段，每行一条…', 'btn.run': '提取', 'stat.done': '已分析 {n} 行日志', 'stat.empty': '请输入日志内容',
        'r.pattern': '{n} × {p}', 'r.mask': '脱敏预览：{v}', 'r.tip': '仅做本地预览，不能替代专业 DLP。'
      },
      en: {
        name: 'Log Pattern Extractor', desc: 'Group frequent log patterns and preview redaction', title: 'Log Pattern Extractor',
        workDesc: 'Normalizes numbers, IPs and UUIDs into placeholders, counts frequency and previews redaction.',
        ph: 'Paste log lines, one per line…', 'btn.run': 'Extract', 'stat.done': 'Analyzed {n} log lines', 'stat.empty': 'Enter log content',
        'r.pattern': '{n} × {p}', 'r.mask': 'Redaction preview: {v}', 'r.tip': 'Local preview only; not a replacement for professional DLP.'
      }
    },
    compute({ text, L, I }) {
      const arr = lines(text);
      if (!arr.length) return { out: '', stat: L('请输入日志内容', 'stat.empty'), cls: 'warn' };
      const norm = s => String(s)
        .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '<UUID>')
        .replace(/\b\d{1,3}(\.\d{1,3}){3}\b/g, '<IP>')
        .replace(/0x[0-9a-f]+/gi, '<HEX>')
        .replace(/\b\d{2,}/g, '<N>')
        .replace(/\s+/g, ' ').trim().slice(0, 120);
      const counts = {};
      arr.forEach(line => { const k = norm(line); counts[k] = (counts[k] || 0) + 1; });
      const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 8)
        .map(k => I('r.pattern', 'r.pattern', { n: counts[k], p: k })).join('\n');
      const sample = arr.join(' ')
        .replace(/1[3-9]\d{9}/g, '1**********')
        .replace(/\b\d{17}[\dXx]\b/g, '******************')
        .replace(/(sk-|ghp_|AKIA)[A-Za-z0-9]{8,}/g, '<TOKEN>')
        .slice(0, 160);
      const out = top + '\n\n' + I('r.mask', 'r.mask', { v: sample }) + '\n' + L('仅做本地预览，不能替代专业 DLP。', 'r.tip');
      return { out, stat: I('已分析 {n} 行日志', 'stat.done', { n: arr.length }), cls: 'ok' };
    }
  });
})();
