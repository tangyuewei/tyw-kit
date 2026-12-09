(function () {
  'use strict';
  const T = window.TywKit, P = window.TywKitP0, U = T.ui;
  const { L, I, q, setVal, setStat, setWarn, click, checked, val, field, select, check, outArea, warnBox, authorized } = P;

  const ZH = {
    'tool.maven-command.name': 'Maven 命令生成', 'tool.maven-command.desc': '生命周期与常用参数组合，生成可复制命令',
    'tool.maven-command.title': 'Maven 命令生成', 'tool.maven-command.workDesc': '勾选参数即时生成命令；不做隐藏行为，所有参数都显示在输出中。',
    'tool.maven-command.goal': '生命周期 / 目标',
    'tool.maven-command.goals': 'clean install|clean package|compile|test|package|install|deploy|validate',
    'tool.maven-command.skipTests': '跳过测试执行 (-DskipTests)', 'tool.maven-command.offline': '离线模式 (-o)',
    'tool.maven-command.refresh': '刷新依赖 (-U)', 'tool.maven-command.batch': '批处理模式 (-B)',
    'tool.maven-command.debug': '调试输出 (-X)', 'tool.maven-command.alsoMake': '同时构建依赖模块 (-am)',
    'tool.maven-command.profile': 'Profile (-P)', 'tool.maven-command.module': '模块 (-pl)',
    'tool.maven-command.stat.ready': '等待生成', 'tool.maven-command.stat.done': '已生成 Maven 命令',
    'tool.maven-command.warn.offline': '离线模式可能因本地仓库缺少依赖而失败。',
    'tool.maven-command.warn.skip': '跳过测试执行会降低验证强度，请确认场景。',
    'tool.maven-mirror.name': 'Maven 镜像配置', 'tool.maven-mirror.desc': '生成 settings.xml mirror 片段，内置阿里云官方源',
    'tool.maven-mirror.title': 'Maven 镜像配置', 'tool.maven-mirror.workDesc': '只内置已核验的阿里云官方公开仓库；其他镜像请自行填写官方 URL。',
    'tool.maven-mirror.preset': '镜像源', 'tool.maven-mirror.aliyun': '阿里云公共仓库（已核验）',
    'tool.maven-mirror.custom': '自定义 URL', 'tool.maven-mirror.url': '仓库 URL', 'tool.maven-mirror.mirrorOf': 'mirrorOf',
    'tool.maven-mirror.all': '*（代理所有仓库）', 'tool.maven-mirror.central': 'central（仅中央仓库）',
    'tool.maven-mirror.customRule': '自定义', 'tool.maven-mirror.customRulePh': '例如：*,!company-repo',
    'tool.maven-mirror.full': '生成完整 settings.xml', 'tool.maven-mirror.stat.done': '已生成 mirror 配置',
    'tool.maven-mirror.warn.all': 'mirrorOf=* 会代理所有仓库；使用私服时请改用 central 或排除规则。',
    'tool.maven-mirror.warn.url': '自定义 URL 必须来自镜像站官方说明，请勿使用未知来源。',
    'tool.maven-mirror.warn.empty': '请输入仓库 URL',
    'tool.maven-install-jar.name': '本地 JAR 安装', 'tool.maven-install-jar.desc': '生成 mvn install:install-file 命令',
    'tool.maven-install-jar.title': '本地 JAR 安装', 'tool.maven-install-jar.workDesc': '仅生成命令，不读取或执行本地文件。',
    'tool.maven-install-jar.file': 'JAR 路径', 'tool.maven-install-jar.group': 'groupId',
    'tool.maven-install-jar.artifact': 'artifactId', 'tool.maven-install-jar.version': 'version',
    'tool.maven-install-jar.packaging': 'packaging', 'tool.maven-install-jar.generatePom': '生成最小 pom (-DgeneratePom=true)',
    'tool.maven-install-jar.stat.done': '已生成本地 JAR 安装命令',
    'tool.maven-install-jar.stat.empty': 'JAR 路径 / groupId / artifactId / version 均为必填',
    'tool.maven-install-jar.warn': '仅安装你有权使用并符合公司制品管理要求的 jar。',
    'tool.maven-dependency-tree.name': '依赖树命令', 'tool.maven-dependency-tree.desc': '生成带过滤条件的 dependency:tree 排查命令',
    'tool.maven-dependency-tree.title': '依赖树命令', 'tool.maven-dependency-tree.workDesc': '适合排查版本冲突与传递依赖；输出命令不含破坏性操作。',
    'tool.maven-dependency-tree.includes': '-Dincludes', 'tool.maven-dependency-tree.excludes': '-Dexcludes',
    'tool.maven-dependency-tree.verbose': '显示冲突与省略信息 (-Dverbose)', 'tool.maven-dependency-tree.output': '输出到文件 (-DoutputFile)',
    'tool.maven-dependency-tree.stat.done': '已生成依赖树命令'
  };
  const EN = {
    'tool.maven-command.name': 'Maven Command Builder', 'tool.maven-command.desc': 'Combine lifecycle goals and common flags into a copyable command',
    'tool.maven-command.title': 'Maven Command Builder', 'tool.maven-command.workDesc': 'Every selected flag is shown in the output. No hidden behavior.',
    'tool.maven-command.goal': 'Lifecycle / goal',
    'tool.maven-command.goals': 'clean install|clean package|compile|test|package|install|deploy|validate',
    'tool.maven-command.skipTests': 'Skip test execution (-DskipTests)', 'tool.maven-command.offline': 'Offline mode (-o)',
    'tool.maven-command.refresh': 'Refresh dependencies (-U)', 'tool.maven-command.batch': 'Batch mode (-B)',
    'tool.maven-command.debug': 'Debug output (-X)', 'tool.maven-command.alsoMake': 'Also build required modules (-am)',
    'tool.maven-command.profile': 'Profile (-P)', 'tool.maven-command.module': 'Module (-pl)',
    'tool.maven-command.stat.ready': 'Waiting to generate', 'tool.maven-command.stat.done': 'Maven command generated',
    'tool.maven-command.warn.offline': 'Offline mode may fail when dependencies are missing locally.',
    'tool.maven-command.warn.skip': 'Skipping tests reduces verification coverage. Confirm the scenario.',
    'tool.maven-mirror.name': 'Maven Mirror Config', 'tool.maven-mirror.desc': 'Generate settings.xml mirror snippet with a verified Aliyun source',
    'tool.maven-mirror.title': 'Maven Mirror Config', 'tool.maven-mirror.workDesc': 'Only the verified Aliyun public repository is built in. Use official URLs for other mirrors.',
    'tool.maven-mirror.preset': 'Mirror source', 'tool.maven-mirror.aliyun': 'Aliyun public repository (verified)',
    'tool.maven-mirror.custom': 'Custom URL', 'tool.maven-mirror.url': 'Repository URL', 'tool.maven-mirror.mirrorOf': 'mirrorOf',
    'tool.maven-mirror.all': '* (all repositories)', 'tool.maven-mirror.central': 'central (Maven Central only)',
    'tool.maven-mirror.customRule': 'Custom', 'tool.maven-mirror.customRulePh': 'e.g. *,!company-repo',
    'tool.maven-mirror.full': 'Generate full settings.xml', 'tool.maven-mirror.stat.done': 'Mirror config generated',
    'tool.maven-mirror.warn.all': 'mirrorOf=* proxies all repositories. Use central or an exclusion rule with private repos.',
    'tool.maven-mirror.warn.url': 'Use a URL only from the mirror site official documentation.',
    'tool.maven-mirror.warn.empty': 'Enter the repository URL',
    'tool.maven-install-jar.name': 'Install Local JAR', 'tool.maven-install-jar.desc': 'Generate mvn install:install-file command',
    'tool.maven-install-jar.title': 'Install Local JAR', 'tool.maven-install-jar.workDesc': 'Generates the command only. It never reads or executes a local file.',
    'tool.maven-install-jar.file': 'JAR path', 'tool.maven-install-jar.group': 'groupId',
    'tool.maven-install-jar.artifact': 'artifactId', 'tool.maven-install-jar.version': 'version',
    'tool.maven-install-jar.packaging': 'packaging', 'tool.maven-install-jar.generatePom': 'Generate minimal pom (-DgeneratePom=true)',
    'tool.maven-install-jar.stat.done': 'Local JAR install command generated',
    'tool.maven-install-jar.stat.empty': 'JAR path, groupId, artifactId and version are required',
    'tool.maven-install-jar.warn': 'Install only jars you are entitled to use and that comply with your artifact policy.',
    'tool.maven-dependency-tree.name': 'Dependency Tree Command', 'tool.maven-dependency-tree.desc': 'Generate a filtered dependency:tree troubleshooting command',
    'tool.maven-dependency-tree.title': 'Dependency Tree Command', 'tool.maven-dependency-tree.workDesc': 'Useful for version conflicts and transitive dependencies. No destructive operations.',
    'tool.maven-dependency-tree.includes': '-Dincludes', 'tool.maven-dependency-tree.excludes': '-Dexcludes',
    'tool.maven-dependency-tree.verbose': 'Show conflicts and omissions (-Dverbose)', 'tool.maven-dependency-tree.output': 'Write to file (-DoutputFile)',
    'tool.maven-dependency-tree.stat.done': 'Dependency tree command generated'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const badge = L('本地运行 · 不执行命令', 'tool.p0.badge');
  const ALIYUN = 'https://maven.aliyun.com/repository/public';
  const escXml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const qv = s => "'" + String(s).replace(/'/g, "'\\''") + "'";
  const authLine = () => '<div class="p0-authorized">' + authorized() + '</div>';

  T.register({
    id: 'maven-command-builder',
    name: L('Maven 命令生成', 'tool.maven-command.name'),
    desc: L('生命周期与常用参数组合，生成可复制命令', 'tool.maven-command.desc'),
    icon: 'MV', tags: ['maven', 'mvn', '命令', 'build'], category: 'backend',
    html: U.work({
      title: L('Maven 命令生成', 'tool.maven-command.title'),
      desc: L('勾选参数即时生成命令；不做隐藏行为，所有参数都显示在输出中。', 'tool.maven-command.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          select(L('生命周期 / 目标', 'tool.maven-command.goal'), '#goal', L('clean install|clean package|compile|test|package|install|deploy|validate', 'tool.maven-command.goals').split('|'), 'clean install') +
          field(L('Profile (-P)', 'tool.maven-command.profile'), '#profile', '', 'text', 'prod') +
          field(L('模块 (-pl)', 'tool.maven-command.module'), '#module', '', 'text', 'app-core') +
          check(L('跳过测试执行 (-DskipTests)', 'tool.maven-command.skipTests'), '#skip') +
          check(L('离线模式 (-o)', 'tool.maven-command.offline'), '#offline') +
          check(L('刷新依赖 (-U)', 'tool.maven-command.refresh'), '#refresh') +
          check(L('批处理模式 (-B)', 'tool.maven-command.batch'), '#batch') +
          check(L('调试输出 (-X)', 'tool.maven-command.debug'), '#debug') +
          check(L('同时构建依赖模块 (-am)', 'tool.maven-command.alsoMake'), '#am') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const flags = [];
        if (checked(root, '#batch')) flags.push('-B');
        if (checked(root, '#refresh')) flags.push('-U');
        if (checked(root, '#offline')) flags.push('-o');
        if (checked(root, '#debug')) flags.push('-X');
        let cmd = 'mvn ' + (flags.length ? flags.join(' ') + ' ' : '') + val(root, '#goal', 'clean install');
        if (checked(root, '#skip')) cmd += ' -DskipTests';
        const p = val(root, '#profile').trim(), m = val(root, '#module').trim();
        if (p) cmd += ' -P' + p;
        if (m) cmd += ' -pl ' + m;
        if (checked(root, '#am')) cmd += ' -am';
        setVal(q(root, '#out'), cmd);
        setStat(root, L('已生成 Maven 命令', 'tool.maven-command.stat.done'), 'ok');
        const warns = [];
        if (checked(root, '#offline')) warns.push(L('离线模式可能因本地仓库缺少依赖而失败。', 'tool.maven-command.warn.offline'));
        if (checked(root, '#skip')) warns.push(L('跳过测试执行会降低验证强度，请确认场景。', 'tool.maven-command.warn.skip'));
        setWarn(root, warns.length ? L('风险提示：', 'tool.p0.risk') + warns.join(' ') : '');
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setWarn(root, ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });

  T.register({
    id: 'maven-mirror-config',
    name: L('Maven 镜像配置', 'tool.maven-mirror.name'),
    desc: L('生成 settings.xml mirror 片段，内置阿里云官方源', 'tool.maven-mirror.desc'),
    icon: 'MIR', tags: ['maven', 'mirror', 'settings.xml', 'aliyun', '加速'], category: 'backend',
    html: U.work({
      title: L('Maven 镜像配置', 'tool.maven-mirror.title'),
      desc: L('只内置已核验的阿里云官方公开仓库；其他镜像请自行填写官方 URL。', 'tool.maven-mirror.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          select(L('镜像源', 'tool.maven-mirror.preset'), '#preset', [
            ['aliyun', L('阿里云公共仓库（已核验）', 'tool.maven-mirror.aliyun')],
            ['custom', L('自定义 URL', 'tool.maven-mirror.custom')]
          ], 'aliyun') +
          field(L('仓库 URL', 'tool.maven-mirror.url'), '#url', ALIYUN, 'text', ALIYUN) +
          select(L('mirrorOf', 'tool.maven-mirror.mirrorOf'), '#mirrorOf', [
            ['*', L('*（代理所有仓库）', 'tool.maven-mirror.all')],
            ['central', L('central（仅中央仓库）', 'tool.maven-mirror.central')],
            ['custom', L('自定义', 'tool.maven-mirror.customRule')]
          ], '*') +
          field(L('自定义', 'tool.maven-mirror.customRule'), '#customRule', '', 'text', '*,!company-repo') +
          check(L('生成完整 settings.xml', 'tool.maven-mirror.full'), '#full') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const preset = val(root, '#preset'), url = val(root, '#url').trim();
        if (!url) { setStat(root, L('请输入仓库 URL', 'tool.maven-mirror.warn.empty'), 'warn'); setVal(q(root, '#out'), ''); return; }
        const mo = val(root, '#mirrorOf') === 'custom' ? val(root, '#customRule').trim() : val(root, '#mirrorOf');
        const id = preset === 'aliyun' ? 'aliyunmaven' : 'custom-mirror';
        const name = preset === 'aliyun' ? 'Aliyun Public Repository' : 'Custom Mirror';
        const mirror = '<mirror>\n  <id>' + id + '</id>\n  <mirrorOf>' + escXml(mo || '*') + '</mirrorOf>\n  <name>' + name + '</name>\n  <url>' + escXml(url) + '</url>\n</mirror>';
        const out = checked(root, '#full')
          ? '<settings xmlns="http://maven.apache.org/SETTINGS/1.0.0">\n  <mirrors>\n' + mirror.split('\n').map(l => '    ' + l).join('\n') + '\n  </mirrors>\n</settings>'
          : mirror;
        setVal(q(root, '#out'), out);
        setStat(root, L('已生成 mirror 配置', 'tool.maven-mirror.stat.done'), 'ok');
        const warns = [];
        if (mo === '*') warns.push(L('mirrorOf=* 会代理所有仓库；使用私服时请改用 central 或排除规则。', 'tool.maven-mirror.warn.all'));
        if (preset === 'custom') warns.push(L('自定义 URL 必须来自镜像站官方说明，请勿使用未知来源。', 'tool.maven-mirror.warn.url'));
        setWarn(root, warns.length ? L('风险提示：', 'tool.p0.risk') + warns.join(' ') : '');
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setWarn(root, ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });

  T.register({
    id: 'maven-install-jar',
    name: L('本地 JAR 安装', 'tool.maven-install-jar.name'),
    desc: L('生成 mvn install:install-file 命令', 'tool.maven-install-jar.desc'),
    icon: 'JAR', tags: ['maven', 'jar', 'install-file', '本地依赖'], category: 'backend',
    html: U.work({
      title: L('本地 JAR 安装', 'tool.maven-install-jar.title'),
      desc: L('仅生成命令，不读取或执行本地文件。', 'tool.maven-install-jar.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          field(L('JAR 路径', 'tool.maven-install-jar.file'), '#file', '/path/to/your.jar', 'text', '/path/to/your.jar') +
          field(L('groupId', 'tool.maven-install-jar.group'), '#group', 'com.example', 'text', 'com.example') +
          field(L('artifactId', 'tool.maven-install-jar.artifact'), '#artifact', 'your-artifact', 'text', 'your-artifact') +
          field(L('version', 'tool.maven-install-jar.version'), '#version', '1.0.0', 'text', '1.0.0') +
          field(L('packaging', 'tool.maven-install-jar.packaging'), '#packaging', 'jar', 'text', 'jar') +
          check(L('生成最小 pom (-DgeneratePom=true)', 'tool.maven-install-jar.generatePom'), '#pom') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        const f = val(root, '#file').trim(), g = val(root, '#group').trim(), a = val(root, '#artifact').trim(), v = val(root, '#version').trim();
        if (!f || !g || !a || !v) {
          setStat(root, L('JAR 路径 / groupId / artifactId / version 均为必填', 'tool.maven-install-jar.stat.empty'), 'warn');
          setVal(q(root, '#out'), ''); setWarn(root, ''); return;
        }
        const lines = [
          'mvn install:install-file \\',
          '  -Dfile=' + qv(f) + ' \\',
          '  -DgroupId=' + qv(g) + ' \\',
          '  -DartifactId=' + qv(a) + ' \\',
          '  -Dversion=' + qv(v) + ' \\',
          '  -Dpackaging=' + qv(val(root, '#packaging').trim() || 'jar')
        ];
        if (checked(root, '#pom')) lines[lines.length - 1] += ' \\\n  -DgeneratePom=true';
        setVal(q(root, '#out'), lines.join('\n'));
        setStat(root, L('已生成本地 JAR 安装命令', 'tool.maven-install-jar.stat.done'), 'ok');
        setWarn(root, L('风险提示：', 'tool.p0.risk') + L('仅安装你有权使用并符合公司制品管理要求的 jar。', 'tool.maven-install-jar.warn'));
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setWarn(root, ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });

  T.register({
    id: 'maven-dependency-tree',
    name: L('依赖树命令', 'tool.maven-dependency-tree.name'),
    desc: L('生成带过滤条件的 dependency:tree 排查命令', 'tool.maven-dependency-tree.desc'),
    icon: 'TREE', tags: ['maven', 'dependency', 'tree', '依赖冲突'], category: 'backend',
    html: U.work({
      title: L('依赖树命令', 'tool.maven-dependency-tree.title'),
      desc: L('适合排查版本冲突与传递依赖；输出命令不含破坏性操作。', 'tool.maven-dependency-tree.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          field(L('-Dincludes', 'tool.maven-dependency-tree.includes'), '#includes', 'org.springframework:*', 'text', 'group:artifact') +
          field(L('-Dexcludes', 'tool.maven-dependency-tree.excludes'), '#excludes', '', 'text', 'group:artifact') +
          field(L('输出到文件 (-DoutputFile)', 'tool.maven-dependency-tree.output'), '#output', '', 'text', 'dependency-tree.txt') +
          check(L('显示冲突与省略信息 (-Dverbose)', 'tool.maven-dependency-tree.verbose'), '#verbose') + '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea></div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const run = () => {
        let cmd = 'mvn dependency:tree';
        const inc = val(root, '#includes').trim(), exc = val(root, '#excludes').trim(), out = val(root, '#output').trim();
        if (inc) cmd += ' -Dincludes=' + qv(inc);
        if (exc) cmd += ' -Dexcludes=' + qv(exc);
        if (checked(root, '#verbose')) cmd += ' -Dverbose';
        if (out) cmd += ' -DoutputFile=' + qv(out);
        setVal(q(root, '#out'), cmd);
        setStat(root, L('已生成依赖树命令', 'tool.maven-dependency-tree.stat.done'), 'ok');
      };
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => { setVal(q(root, '#out'), ''); setStat(root, L('等待生成', 'tool.maven-command.stat.ready')); });
      run();
    }
  });
})();
