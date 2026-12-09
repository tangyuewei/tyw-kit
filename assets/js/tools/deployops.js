(function () {
  'use strict';
  const T = window.TywKit, P = window.TywKitP0, U = T.ui;
  const { L, q, setVal, setStat, setWarn, click, checked, val, field, select, check, warnBox, authorized, shq } = P;

  const ZH = {
    'tool.java-deploy.name': 'Java 启停脚本',
    'tool.java-deploy.desc': '生成 nohup 单行启动、完整启停脚本与 systemd 常用命令',
    'tool.java-deploy.title': 'Java 启停脚本',
    'tool.java-deploy.workDesc': '默认使用 kill -TERM 优雅停止；kill -9 需显式确认。不生成 rm -rf，不执行任何命令。',
    'tool.java-deploy.jar': 'JAR 路径',
    'tool.java-deploy.pid': 'PID 文件',
    'tool.java-deploy.log': '日志文件',
    'tool.java-deploy.opts': 'JVM 参数',
    'tool.java-deploy.profile': 'Spring Profile',
    'tool.java-deploy.port': '服务端口',
    'tool.java-deploy.service': 'systemd 服务名',
    'tool.java-deploy.mode': '输出方式',
    'tool.java-deploy.modeCmd': 'nohup 单行启动',
    'tool.java-deploy.modeScript': '完整启停脚本',
    'tool.java-deploy.modeSystemd': 'systemd 常用命令',
    'tool.java-deploy.action': '脚本动作',
    'tool.java-deploy.force': '使用 kill -9（高级）',
    'tool.java-deploy.confirmForce': '我确认使用 kill -9 强制终止',
    'tool.java-deploy.stat.done': '已生成 Java 部署命令',
    'tool.java-deploy.stat.empty': 'JAR 路径 / PID 文件 / 日志文件均为必填',
    'tool.java-deploy.warn.force': 'kill -9 不会触发优雅停机，可能导致数据丢失或文件损坏，仅限你确认安全的场景。',
    'tool.java-deploy.warn.env': '生产环境建议优先使用 systemd / supervisor 托管；nohup 更适合临时或测试环境。',
    'tool.java-deploy.warn.service': '服务名必须与实际 systemd unit 一致，请执行前确认。'
  };
  const EN = {
    'tool.java-deploy.name': 'Java Deploy Script',
    'tool.java-deploy.desc': 'Generate nohup one-liners, full start/stop scripts and common systemd commands',
    'tool.java-deploy.title': 'Java Deploy Script',
    'tool.java-deploy.workDesc': 'Uses kill -TERM by default; kill -9 requires explicit confirmation. No rm -rf, no execution.',
    'tool.java-deploy.jar': 'JAR path',
    'tool.java-deploy.pid': 'PID file',
    'tool.java-deploy.log': 'Log file',
    'tool.java-deploy.opts': 'JVM options',
    'tool.java-deploy.profile': 'Spring profile',
    'tool.java-deploy.port': 'Server port',
    'tool.java-deploy.service': 'systemd service name',
    'tool.java-deploy.mode': 'Output mode',
    'tool.java-deploy.modeCmd': 'nohup one-liner',
    'tool.java-deploy.modeScript': 'Full start/stop script',
    'tool.java-deploy.modeSystemd': 'Common systemd commands',
    'tool.java-deploy.action': 'Script action',
    'tool.java-deploy.force': 'Use kill -9 (advanced)',
    'tool.java-deploy.confirmForce': 'I confirm forced termination with kill -9',
    'tool.java-deploy.stat.done': 'Java deployment command generated',
    'tool.java-deploy.stat.empty': 'JAR path, PID file and log file are required',
    'tool.java-deploy.warn.force': 'kill -9 skips graceful shutdown and may cause data loss or corruption. Use only when safe.',
    'tool.java-deploy.warn.env': 'Prefer systemd / supervisor for production. nohup is better for temporary or test environments.',
    'tool.java-deploy.warn.service': 'Verify that the service name matches the actual systemd unit before running.'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const badge = L('本地运行 · 不执行命令', 'tool.p0.badge');
  const authLine = () => '<div class="p0-authorized">' + authorized() + '</div>';
  const shellLine = (jar, opts, profile, port, log, pid) => {
    const javaOpts = [opts, profile ? '-Dspring.profiles.active=' + profile : ''].filter(Boolean).join(' ');
    const args = ['-jar ' + shq(jar), port ? '--server.port=' + port : ''].filter(Boolean).join(' ');
    return 'nohup java ' + javaOpts + ' ' + args + ' >> ' + shq(log) + ' 2>&1 & echo $! > ' + shq(pid);
  };
  const script = (jar, pid, log, opts, profile, port, force) => {
    const kill = force ? 'kill -9' : 'kill -TERM';
    const javaOpts = [opts, profile ? '-Dspring.profiles.active=' + profile : ''].filter(Boolean).join(' ');
    const args = ['-jar "$APP_JAR"', port ? '--server.port=' + port : ''].filter(Boolean).join(' ');
    return [
      '#!/usr/bin/env bash',
      'set -euo pipefail',
      '',
      'APP_JAR=' + shq(jar),
      'PID_FILE=' + shq(pid),
      'LOG_FILE=' + shq(log),
      'JAVA_OPTS=' + shq(javaOpts),
      '',
      'start() {',
      '  if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then',
      '    echo "already running: $(cat "$PID_FILE")"; return 1',
      '  fi',
      '  nohup java $JAVA_OPTS ' + args + ' >> "$LOG_FILE" 2>&1 &',
      '  echo $! > "$PID_FILE"',
      '  echo "started: $(cat "$PID_FILE")"',
      '}',
      '',
      'stop() {',
      '  [ -f "$PID_FILE" ] || { echo "no pid file"; return 1; }',
      '  ' + kill + ' "$(cat "$PID_FILE")"',
      '  rm -f "$PID_FILE"',
      '  echo "stopped"',
      '}',
      '',
      'status() {',
      '  [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null \\',
      '    && echo "running: $(cat "$PID_FILE")" || echo "stopped"',
      '}',
      '',
      'case "${1:-}" in',
      '  start) start ;;',
      '  stop) stop ;;',
      '  restart) stop || true; start ;;',
      '  status) status ;;',
      '  logs) tail -f "$LOG_FILE" ;;',
      '  *) echo "usage: $0 {start|stop|restart|status|logs}"; exit 1 ;;',
      'esac'
    ].join('\n');
  };
  const systemdCommands = (service, action, force) => {
    const map = {
      start: 'sudo systemctl start ' + service,
      stop: 'sudo systemctl stop ' + service,
      restart: 'sudo systemctl restart ' + service,
      status: 'systemctl status ' + service + ' --no-pager',
      logs: 'journalctl -u ' + service + ' -f',
    };
    const line = map[action] || map.status;
    return force && action === 'stop'
      ? '#  systemd 由 unit 的 KillMode / TimeoutStopSec 控制，不直接生成 kill -9\n' + line
      : line;
  };

  T.register({
    id: 'java-deploy-script',
    name: L('Java 启停脚本', 'tool.java-deploy.name'),
    desc: L('生成 nohup 单行启动、完整启停脚本与 systemd 常用命令', 'tool.java-deploy.desc'),
    icon: 'JAVA', tags: ['java', 'spring boot', 'nohup', 'systemd', '部署', '启停'], category: 'ops',
    html: U.work({
      title: L('Java 启停脚本', 'tool.java-deploy.title'),
      desc: L('默认使用 kill -TERM 优雅停止；kill -9 需显式确认。不生成 rm -rf，不执行任何命令。', 'tool.java-deploy.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          select(L('输出方式', 'tool.java-deploy.mode'), '#mode', [
            ['cmd', L('nohup 单行启动', 'tool.java-deploy.modeCmd')],
            ['script', L('完整启停脚本', 'tool.java-deploy.modeScript')],
            ['systemd', L('systemd 常用命令', 'tool.java-deploy.modeSystemd')]
          ], 'script') +
          field(L('JAR 路径', 'tool.java-deploy.jar'), '#jar', '/opt/app/app.jar', 'text', '/opt/app/app.jar') +
          field(L('PID 文件', 'tool.java-deploy.pid'), '#pid', '/opt/app/app.pid', 'text', '/opt/app/app.pid') +
          field(L('日志文件', 'tool.java-deploy.log'), '#log', '/opt/app/app.log', 'text', '/opt/app/app.log') +
          field(L('JVM 参数', 'tool.java-deploy.opts'), '#opts', '-Xms512m -Xmx1g', 'text', '-Xms512m -Xmx1g') +
          field(L('Spring Profile', 'tool.java-deploy.profile'), '#profile', 'prod', 'text', 'prod') +
          field(L('服务端口', 'tool.java-deploy.port'), '#port', '8080', 'text', '8080') +
          field(L('systemd 服务名', 'tool.java-deploy.service'), '#service', 'app', 'text', 'app') +
          select(L('脚本动作', 'tool.java-deploy.action'), '#action', [
            ['start', 'start'], ['stop', 'stop'], ['restart', 'restart'], ['status', 'status'], ['logs', 'logs']
          ], 'restart') +
          check(L('使用 kill -9（高级）', 'tool.java-deploy.force'), '#force') +
          check(L('我确认使用 kill -9 强制终止', 'tool.java-deploy.confirmForce'), '#confirmForce') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const jar = val(root, '#jar').trim(), pid = val(root, '#pid').trim(), log = val(root, '#log').trim();
        if (!jar || !pid || !log) { setStat(root, L('JAR 路径 / PID 文件 / 日志文件均为必填', 'tool.java-deploy.stat.empty'), 'warn'); setVal(q(root, '#out'), ''); setWarn(root, ''); return; }
        const mode = val(root, '#mode'), action = val(root, '#action');
        const opts = val(root, '#opts').trim(), profile = val(root, '#profile').trim(), port = val(root, '#port').trim();
        const forceMode = checked(root, '#force');
        if (forceMode && !checked(root, '#confirmForce')) {
          setStat(root, L('JAR 路径 / PID 文件 / 日志文件均为必填', 'tool.java-deploy.stat.empty'), 'warn');
          setWarn(root, L('风险提示：', 'tool.p0.risk') + L('kill -9 不会触发优雅停机，可能导致数据丢失或文件损坏，仅限你确认安全的场景。', 'tool.java-deploy.warn.force'));
          setVal(q(root, '#out'), '');
          return;
        }
        const force = forceMode && checked(root, '#confirmForce');
        let out;
        if (mode === 'cmd') out = shellLine(jar, opts, profile, port, log, pid);
        else if (mode === 'script') out = script(jar, pid, log, opts, profile, port, force);
        else out = systemdCommands(val(root, '#service').trim() || 'app', action, force);
        setVal(q(root, '#out'), out);
        setStat(root, L('已生成 Java 部署命令', 'tool.java-deploy.stat.done'), 'ok');
        const warns = [L('生产环境建议优先使用 systemd / supervisor 托管；nohup 更适合临时或测试环境。', 'tool.java-deploy.warn.env')];
        if (force && mode !== 'systemd') warns.unshift(L('kill -9 不会触发优雅停机，可能导致数据丢失或文件损坏，仅限你确认安全的场景。', 'tool.java-deploy.warn.force'));
        if (mode === 'systemd') warns.push(L('服务名必须与实际 systemd unit 一致，请执行前确认。', 'tool.java-deploy.warn.service'));
        setWarn(root, L('风险提示：', 'tool.p0.risk') + warns.join(' '));
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setWarn(root, ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });
})();
