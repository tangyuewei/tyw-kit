(function () {
  'use strict';
  const T = window.TywKit, P = window.TywKitP0, U = T.ui;
  const { L, q, setVal, setStat, setWarn, click, checked, val, field, select, check, warnBox, authorized, shq, validPort } = P;

  const ZH = {
    'tool.firewall.name': '防火墙端口规则', 'tool.firewall.desc': '生成 ufw / firewalld / iptables 精确端口规则',
    'tool.firewall.title': '防火墙端口规则', 'tool.firewall.workDesc': '只生成精确规则命令，不生成关闭防火墙或清空规则集命令。',
    'tool.firewall.tool': '防火墙工具', 'tool.firewall.action': '动作',
    'tool.firewall.open': '开放端口', 'tool.firewall.close': '关闭端口',
    'tool.firewall.proto': '协议', 'tool.firewall.port': '端口',
    'tool.firewall.portPh': '8080 或 8000:8100',
    'tool.firewall.cidr': '来源 CIDR（必填）', 'tool.firewall.cidrPh': '10.0.0.0/8',
    'tool.firewall.comment': '备注', 'tool.firewall.commentPh': 'app-8080',
    'tool.firewall.public': '我确认对公网开放 (0.0.0.0/0)',
    'tool.firewall.confirmRule': '我已确认按完整规则精确删除',
    'tool.firewall.stat.done': '已生成防火墙规则命令', 'tool.firewall.stat.empty': '端口与来源 CIDR 均为必填',
    'tool.firewall.stat.invalid': '端口或 CIDR 不合法',
    'tool.firewall.warn.public': '公网开放会显著扩大攻击面，请确认必要性并限制来源。',
    'tool.firewall.warn.cloud': '云服务器还需同步检查安全组 / ACL；本机防火墙放行不等于公网可达。',
    'tool.firewall.warn.close': '删除操作必须按完整规则精确匹配，请勿手动改成模糊删除。'
  };
  const EN = {
    'tool.firewall.name': 'Firewall Rule Builder', 'tool.firewall.desc': 'Generate precise ufw / firewalld / iptables port rules',
    'tool.firewall.title': 'Firewall Rule Builder', 'tool.firewall.workDesc': 'Generates exact rules only. Never disables a firewall or flushes rule sets.',
    'tool.firewall.tool': 'Firewall tool', 'tool.firewall.action': 'Action',
    'tool.firewall.open': 'Open port', 'tool.firewall.close': 'Close port',
    'tool.firewall.proto': 'Protocol', 'tool.firewall.port': 'Port',
    'tool.firewall.portPh': '8080 or 8000:8100',
    'tool.firewall.cidr': 'Source CIDR (required)', 'tool.firewall.cidrPh': '10.0.0.0/8',
    'tool.firewall.comment': 'Comment', 'tool.firewall.commentPh': 'app-8080',
    'tool.firewall.public': 'I confirm public access (0.0.0.0/0)',
    'tool.firewall.confirmRule': 'I confirm exact deletion of the full rule',
    'tool.firewall.stat.done': 'Firewall rule command generated', 'tool.firewall.stat.empty': 'Port and source CIDR are required',
    'tool.firewall.stat.invalid': 'Invalid port or CIDR',
    'tool.firewall.warn.public': 'Public access significantly increases exposure. Confirm it is necessary.',
    'tool.firewall.warn.cloud': 'Also check cloud security groups / ACLs. Local firewall allow does not guarantee public reachability.',
    'tool.firewall.warn.close': 'Deletion must match the full rule exactly. Do not turn it into a fuzzy delete.'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const badge = L('本地运行 · 不执行命令', 'tool.p0.badge');
  const authLine = () => '<div class="p0-authorized">' + authorized() + '</div>';
  const validPortValue = v => {
    const s = String(v || '').trim();
    if (/^\d+$/.test(s)) return validPort(s);
    const m = s.match(/^(\d+):(\d+)$/);
    return !!(m && validPort(m[1]) && validPort(m[2]) && Number(m[1]) <= Number(m[2]));
  };
  const validCidr = v => {
    const s = String(v || '').trim();
    if (/^(0\.0\.0\.0|::)\/0$/.test(s)) return true;
    if (/^\d{1,3}(\.\d{1,3}){3}\/(3[0-2]|[12]?\d)$/.test(s)) {
      return s.split('/')[0].split('.').every(n => Number(n) >= 0 && Number(n) <= 255);
    }
    return /^[0-9a-fA-F:]+\/(\d{1,3})$/.test(s);
  };

  T.register({
    id: 'firewall-rule-builder',
    name: L('防火墙端口规则', 'tool.firewall.name'),
    desc: L('生成 ufw / firewalld / iptables 精确端口规则', 'tool.firewall.desc'),
    icon: 'FW', tags: ['firewall', 'ufw', 'firewalld', 'iptables', '端口', '防火墙'], category: 'ops',
    html: U.work({
      title: L('防火墙端口规则', 'tool.firewall.title'),
      desc: L('只生成精确规则命令，不生成关闭防火墙或清空规则集命令。', 'tool.firewall.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          select(L('防火墙工具', 'tool.firewall.tool'), '#tool', [
            ['ufw', 'ufw'], ['firewalld', 'firewalld'], ['iptables', 'iptables']
          ], 'ufw') +
          select(L('动作', 'tool.firewall.action'), '#action', [
            ['open', L('开放端口', 'tool.firewall.open')],
            ['close', L('关闭端口', 'tool.firewall.close')]
          ], 'open') +
          select(L('协议', 'tool.firewall.proto'), '#proto', [['tcp', 'tcp'], ['udp', 'udp']], 'tcp') +
          field(L('端口', 'tool.firewall.port'), '#port', '8080', 'text', '8080 或 8000:8100') +
          field(L('来源 CIDR（必填）', 'tool.firewall.cidr'), '#cidr', '10.0.0.0/8', 'text', '10.0.0.0/8') +
          field(L('备注', 'tool.firewall.comment'), '#comment', 'app-8080', 'text', 'app-8080') +
          check(L('我确认对公网开放 (0.0.0.0/0)', 'tool.firewall.public'), '#public') +
          check(L('我已确认按完整规则精确删除', 'tool.firewall.confirmRule'), '#confirmRule') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const tool = val(root, '#tool'), action = val(root, '#action'), proto = val(root, '#proto');
        const port = val(root, '#port').trim(), cidr = val(root, '#cidr').trim(), comment = val(root, '#comment').trim();
        if (!port || !cidr) { setStat(root, L('端口与来源 CIDR 均为必填', 'tool.firewall.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        if (!validPortValue(port) || !validCidr(cidr)) { setStat(root, L('端口或 CIDR 不合法', 'tool.firewall.stat.invalid'), 'err'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        if (/^(0\.0\.0\.0|::)\/0$/.test(cidr) && !checked(root, '#public')) {
          setStat(root, L('端口或 CIDR 不合法', 'tool.firewall.stat.invalid'), 'warn');
          setWarn(root, L('风险提示：', 'tool.p0.risk') + L('公网开放会显著扩大攻击面，请确认必要性并限制来源。', 'tool.firewall.warn.public'));
          setVal(q(root, '#out'), '');
          return;
        }
        if (action === 'close' && !checked(root, '#confirmRule')) {
          setStat(root, L('端口与来源 CIDR 均为必填', 'tool.firewall.stat.empty'), 'warn');
          setWarn(root, L('风险提示：', 'tool.p0.risk') + L('删除操作必须按完整规则精确匹配，请勿手动改成模糊删除。', 'tool.firewall.warn.close'));
          setVal(q(root, '#out'), '');
          return;
        }
        const verb = action === 'open' ? 'allow' : 'delete allow';
        let out = '';
        if (tool === 'ufw') {
          out = 'sudo ufw ' + verb + ' from ' + cidr + ' to any port ' + port + ' proto ' + proto +
            (comment && action === 'open' ? ' comment ' + shq(comment) : '');
        } else if (tool === 'firewalld') {
          const rule = 'rule family="ipv4" source address="' + cidr + '" port port="' + port + '" protocol="' + proto + '" accept';
          out = action === 'open'
            ? 'sudo firewall-cmd --permanent --add-rich-rule=' + shq(rule) + '\nsudo firewall-cmd --reload'
            : 'sudo firewall-cmd --permanent --remove-rich-rule=' + shq(rule) + '\nsudo firewall-cmd --reload';
        } else {
          const flag = action === 'open' ? '-A' : '-D';
          out = 'sudo iptables ' + flag + ' INPUT -p ' + proto + ' -s ' + cidr + ' --dport ' + port + ' -m conntrack --ctstate NEW -j ACCEPT';
        }
        setVal(q(root, '#out'), out);
        setStat(root, L('已生成防火墙规则命令', 'tool.firewall.stat.done'), 'ok');
        const warns = [L('云服务器还需同步检查安全组 / ACL；本机防火墙放行不等于公网可达。', 'tool.firewall.warn.cloud')];
        if (/^(0\.0\.0\.0|::)\/0$/.test(cidr)) warns.unshift(L('公网开放会显著扩大攻击面，请确认必要性并限制来源。', 'tool.firewall.warn.public'));
        setWarn(root, L('风险提示：', 'tool.p0.risk') + warns.join(' '));
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setWarn(root, ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });
})();
