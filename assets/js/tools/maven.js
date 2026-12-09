(function () {
  'use strict';
  const T = window.TywKit, P = window.TywKitP0, M = window.TywKitMirrors, U = T.ui;
  const {
    L, q, bind, setVal, setStat, setWarn, click, checked, val,
    field, select, check, warnBox, authorized, shq, bi
  } = P;

  const ZH = {
    'tool.maven-command.name': 'Maven 命令生成', 'tool.maven-command.desc': '生命周期与常用参数组合，生成可复制命令',
    'tool.maven-command.goal': '生命周期 / 目标',
    'tool.maven-command.goals': 'clean install|clean package|compile|test|package|install|deploy|validate',
    'tool.maven-command.skipTests': '跳过测试执行 (-DskipTests)', 'tool.maven-command.offline': '离线模式 (-o)',
    'tool.maven-command.refresh': '刷新依赖 (-U)', 'tool.maven-command.batch': '批处理模式 (-B)',
    'tool.maven-command.debug': '调试输出 (-X)', 'tool.maven-command.alsoMake': '同时构建依赖模块 (-am)',
    'tool.maven-command.profile': 'Profile (-P)', 'tool.maven-command.module': '模块 (-pl)',
    'tool.maven-command.stat.ready': '等待生成', 'tool.maven-command.stat.done': '已生成 Maven 命令',
    'tool.maven-command.warn.offline': '离线模式可能因本地仓库缺少依赖而失败。',
    'tool.maven-command.warn.skip': '跳过测试执行会降低验证强度，请确认场景。',
    'tool.maven-mirror.desc': '生成 settings.xml mirror 片段，内置多个国内镜像源',
    'tool.maven-mirror.preset': '镜像源', 'tool.maven-mirror.custom': '自定义 URL', 'tool.maven-mirror.url': '仓库 URL',
    'tool.maven-mirror.mirrorOf': 'mirrorOf', 'tool.maven-mirror.all': '*（代理所有仓库）',
    'tool.maven-mirror.central': 'central（仅中央仓库）', 'tool.maven-mirror.customRule': '自定义',
    'tool.maven-mirror.full': '生成完整 settings.xml', 'tool.maven-mirror.stat.done': '已生成 mirror 配置',
    'tool.maven-install-jar.name': '本地 JAR 安装', 'tool.maven-install-jar.desc': '生成 mvn install:install-file 命令',
    'tool.maven-install-jar.workDesc': '仅生成命令，不读取或执行本地文件。',
    'tool.maven-install-jar.file': 'JAR 路径', 'tool.maven-install-jar.group': 'groupId',
    'tool.maven-install-jar.artifact': 'artifactId', 'tool.maven-install-jar.version': 'version',
    'tool.maven-install-jar.packaging': 'packaging', 'tool.maven-install-jar.generatePom': '生成最小 pom (-DgeneratePom=true)',
    'tool.maven-install-jar.stat.done': '已生成本地 JAR 安装命令',
    'tool.maven-install-jar.stat.empty': 'JAR 路径 / groupId / artifactId / version 均为必填',
    'tool.maven-install-jar.warn': '仅安装你有权使用并符合公司制品管理要求的 jar。',
    'tool.maven-dependency-tree.name': '依赖树命令', 'tool.maven-dependency-tree.desc': '生成带过滤条件的 dependency:tree 排查命令',
    'tool.maven-dependency-tree.workDesc': '适合排查版本冲突与传递依赖；输出命令不含破坏性操作。',
    'tool.maven-dependency-tree.includes': '-Dincludes', 'tool.maven-dependency-tree.excludes': '-Dexcludes',
    'tool.maven-dependency-tree.verbose': '显示冲突与省略信息 (-Dverbose)', 'tool.maven-dependency-tree.output': '输出到文件 (-DoutputFile)',
    'tool.maven-dependency-tree.stat.done': '已生成依赖树命令',
    'tool.maven-toolkit.name': 'Maven 常用操作', 'tool.maven-toolkit.desc': '命令生成 / 镜像配置 / 依赖树 / 本地 JAR 安装',
    'tool.maven-toolkit.title': 'Maven 常用操作',
    'tool.maven-toolkit.workDesc': '四类高频操作合并为一个工具：切换场景后即时生成命令或 settings.xml 片段，全部只生成不执行。',
    'tool.maven-toolkit.sceneCommand': '命令生成', 'tool.maven-toolkit.sceneMirror': '镜像配置',
    'tool.maven-toolkit.sceneJar': '本地 JAR', 'tool.maven-toolkit.sceneTree': '依赖树',
    'tool.maven-toolkit.sceneTabs': 'Maven 场景', 'tool.maven-toolkit.mirrorDesc': '镜像地址来自国内公开镜像站，建议使用 central 以保留私服仓库。'
  };
  const EN = {
    'tool.maven-command.name': 'Maven Command Builder', 'tool.maven-command.desc': 'Combine lifecycle goals and common flags into a copyable command',
    'tool.maven-command.goal': 'Lifecycle / goal',
    'tool.maven-command.goals': 'clean install|clean package|compile|test|package|install|deploy|validate',
    'tool.maven-command.skipTests': 'Skip test execution (-DskipTests)', 'tool.maven-command.offline': 'Offline mode (-o)',
    'tool.maven-command.refresh': 'Refresh dependencies (-U)', 'tool.maven-command.batch': 'Batch mode (-B)',
    'tool.maven-command.debug': 'Debug output (-X)', 'tool.maven-command.alsoMake': 'Also build required modules (-am)',
    'tool.maven-command.profile': 'Profile (-P)', 'tool.maven-command.module': 'Module (-pl)',
    'tool.maven-command.stat.ready': 'Waiting to generate', 'tool.maven-command.stat.done': 'Maven command generated',
    'tool.maven-command.warn.offline': 'Offline mode may fail when dependencies are missing locally.',
    'tool.maven-command.warn.skip': 'Skipping tests reduces verification coverage. Confirm the scenario.',
    'tool.maven-mirror.desc': 'Generate settings.xml mirror snippets with several domestic mirrors',
    'tool.maven-mirror.preset': 'Mirror source', 'tool.maven-mirror.custom': 'Custom URL', 'tool.maven-mirror.url': 'Repository URL',
    'tool.maven-mirror.mirrorOf': 'mirrorOf', 'tool.maven-mirror.all': '* (all repositories)',
    'tool.maven-mirror.central': 'central (Maven Central only)', 'tool.maven-mirror.customRule': 'Custom',
    'tool.maven-mirror.full': 'Generate full settings.xml', 'tool.maven-mirror.stat.done': 'Mirror config generated',
    'tool.maven-install-jar.name': 'Install Local JAR', 'tool.maven-install-jar.desc': 'Generate mvn install:install-file command',
    'tool.maven-install-jar.workDesc': 'Generates the command only. It never reads or executes a local file.',
    'tool.maven-install-jar.file': 'JAR path', 'tool.maven-install-jar.group': 'groupId',
    'tool.maven-install-jar.artifact': 'artifactId', 'tool.maven-install-jar.version': 'version',
    'tool.maven-install-jar.packaging': 'packaging', 'tool.maven-install-jar.generatePom': 'Generate minimal pom (-DgeneratePom=true)',
    'tool.maven-install-jar.stat.done': 'Local JAR install command generated',
    'tool.maven-install-jar.stat.empty': 'JAR path, groupId, artifactId and version are required',
    'tool.maven-install-jar.warn': 'Install only jars you are entitled to use and that comply with your artifact policy.',
    'tool.maven-dependency-tree.name': 'Dependency Tree Command', 'tool.maven-dependency-tree.desc': 'Generate a filtered dependency:tree troubleshooting command',
    'tool.maven-dependency-tree.workDesc': 'Useful for version conflicts and transitive dependencies. No destructive operations.',
    'tool.maven-dependency-tree.includes': '-Dincludes', 'tool.maven-dependency-tree.excludes': '-Dexcludes',
    'tool.maven-dependency-tree.verbose': 'Show conflicts and omissions (-Dverbose)', 'tool.maven-dependency-tree.output': 'Write to file (-DoutputFile)',
    'tool.maven-dependency-tree.stat.done': 'Dependency tree command generated',
    'tool.maven-toolkit.name': 'Maven Toolkit', 'tool.maven-toolkit.desc': 'Commands / mirrors / dependency tree / local JAR install',
    'tool.maven-toolkit.title': 'Maven Toolkit',
    'tool.maven-toolkit.workDesc': 'Four high-frequency flows in one tool. Switch scenes to generate commands or settings.xml snippets locally; nothing is executed.',
    'tool.maven-toolkit.sceneCommand': 'Commands', 'tool.maven-toolkit.sceneMirror': 'Mirrors',
    'tool.maven-toolkit.sceneJar': 'Local JAR', 'tool.maven-toolkit.sceneTree': 'Dependency tree',
    'tool.maven-toolkit.sceneTabs': 'Maven scenes', 'tool.maven-toolkit.mirrorDesc': 'Mirrors are public domestic repositories. Prefer central to keep private repos intact.'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const badge = L('本地运行 · 不执行命令', 'tool.p0.badge');
  const SCENES = ['command', 'mirror', 'jar', 'tree'];
  const authLine = () => '<div class="p0-authorized">' + authorized() + '</div>';
  const presetOptions = () => {
    const opts = M.list('maven').map(m => [m.id, bi(m.nameZh, m.nameEn)]);
    opts.push(['custom', L('自定义 URL', 'tool.maven-mirror.custom')]);
    return opts;
  };

  T.register({
    id: 'maven-toolkit',
    name: L('Maven 常用操作', 'tool.maven-toolkit.name'),
    desc: L('命令生成 / 镜像配置 / 依赖树 / 本地 JAR 安装', 'tool.maven-toolkit.desc'),
    icon: 'MV',
    tags: ['maven', 'mvn', '命令', '镜像', '加速', 'settings.xml', '依赖树', 'install-file', 'build'],
    category: 'backend',
    html: U.work({
      title: L('Maven 常用操作', 'tool.maven-toolkit.title'),
      desc: L('四类高频操作合并为一个工具：切换场景后即时生成命令或 settings.xml 片段，全部只生成不执行。', 'tool.maven-toolkit.workDesc'),
      badge,
      bar: '<div class="scene-tabs" role="tablist" aria-label="' + L('Maven 场景', 'tool.maven-toolkit.sceneTabs') + '">' +
        '<button type="button" class="tab on" role="tab" aria-selected="true" data-a="scene-command" data-scene="command">' + L('命令生成', 'tool.maven-toolkit.sceneCommand') + '</button>' +
        '<button type="button" class="tab" role="tab" aria-selected="false" data-a="scene-mirror" data-scene="mirror">' + L('镜像配置', 'tool.maven-toolkit.sceneMirror') + '</button>' +
        '<button type="button" class="tab" role="tab" aria-selected="false" data-a="scene-jar" data-scene="jar">' + L('本地 JAR', 'tool.maven-toolkit.sceneJar') + '</button>' +
        '<button type="button" class="tab" role="tab" aria-selected="false" data-a="scene-tree" data-scene="tree">' + L('依赖树', 'tool.maven-toolkit.sceneTree') + '</button>' +
        '</div><span class="bar-spacer"></span>' +
        '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          '<div class="scene-box" data-scene="command">' +
            select(L('生命周期 / 目标', 'tool.maven-command.goal'), '#goal',
              L('clean install|clean package|compile|test|package|install|deploy|validate', 'tool.maven-command.goals').split('|'), 'clean install') +
            field(L('Profile (-P)', 'tool.maven-command.profile'), '#profile', '', 'text', 'prod') +
            field(L('模块 (-pl)', 'tool.maven-command.module'), '#module', '', 'text', 'app-core') +
            check(L('跳过测试执行 (-DskipTests)', 'tool.maven-command.skipTests'), '#skip') +
            check(L('离线模式 (-o)', 'tool.maven-command.offline'), '#offline') +
            check(L('刷新依赖 (-U)', 'tool.maven-command.refresh'), '#refresh') +
            check(L('批处理模式 (-B)', 'tool.maven-command.batch'), '#batch') +
            check(L('调试输出 (-X)', 'tool.maven-command.debug'), '#debug') +
            check(L('同时构建依赖模块 (-am)', 'tool.maven-command.alsoMake'), '#am') +
          '</div>' +
          '<div class="scene-box" data-scene="mirror" hidden>' +
            '<p class="scene-hint">' + L('镜像地址来自国内公开镜像站，建议使用 central 以保留私服仓库。', 'tool.maven-toolkit.mirrorDesc') + '</p>' +
            select(L('镜像源', 'tool.maven-mirror.preset'), '#preset', presetOptions(), 'aliyunmaven') +
            field(L('仓库 URL', 'tool.maven-mirror.url'), '#url', M.list('maven')[0].url, 'text', M.list('maven')[0].url) +
            select(L('mirrorOf', 'tool.maven-mirror.mirrorOf'), '#mirrorOf', [
              ['central', L('central（仅中央仓库）', 'tool.maven-mirror.central')],
              ['*', L('*（代理所有仓库）', 'tool.maven-mirror.all')],
              ['custom', L('自定义', 'tool.maven-mirror.customRule')]
            ], 'central') +
            field(L('自定义', 'tool.maven-mirror.customRule'), '#customRule', '', 'text', '*,!company-repo') +
            check(L('生成完整 settings.xml', 'tool.maven-mirror.full'), '#full') +
          '</div>' +
          '<div class="scene-box" data-scene="jar" hidden>' +
            field(L('JAR 路径', 'tool.maven-install-jar.file'), '#file', '/path/to/your.jar', 'text', '/path/to/your.jar') +
            field(L('groupId', 'tool.maven-install-jar.group'), '#group', 'com.example', 'text', 'com.example') +
            field(L('artifactId', 'tool.maven-install-jar.artifact'), '#artifact', 'your-artifact', 'text', 'your-artifact') +
            field(L('version', 'tool.maven-install-jar.version'), '#version', '1.0.0', 'text', '1.0.0') +
            field(L('packaging', 'tool.maven-install-jar.packaging'), '#packaging', 'jar', 'text', 'jar') +
            check(L('生成最小 pom (-DgeneratePom=true)', 'tool.maven-install-jar.generatePom'), '#pom') +
          '</div>' +
          '<div class="scene-box" data-scene="tree" hidden>' +
            field(L('-Dincludes', 'tool.maven-dependency-tree.includes'), '#includes', 'org.springframework:*', 'text', 'group:artifact') +
            field(L('-Dexcludes', 'tool.maven-dependency-tree.excludes'), '#excludes', '', 'text', 'group:artifact') +
            field(L('输出到文件 (-DoutputFile)', 'tool.maven-dependency-tree.output'), '#output', '', 'text', 'dependency-tree.txt') +
            check(L('显示冲突与省略信息 (-Dverbose)', 'tool.maven-dependency-tree.verbose'), '#verbose') +
          '</div>' +
        '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' + warnBox() + '</div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root, requestedScene) {
      let scene = SCENES.indexOf(requestedScene) >= 0 ? requestedScene : 'command';

      const setScene = next => {
        scene = SCENES.indexOf(next) >= 0 ? next : 'command';
        SCENES.forEach(name => {
          const tab = q(root, '.scene-tabs [data-scene="' + name + '"]');
          const box = q(root, '.scene-box[data-scene="' + name + '"]');
          if (tab) {
            tab.classList.toggle('on', name === scene);
            tab.setAttribute('aria-selected', name === scene ? 'true' : 'false');
          }
          if (box) box.hidden = name !== scene;
        });
        run();
      };

      const run = () => {
        const warns = [];
        let out = '';
        let stat = L('等待生成', 'tool.maven-command.stat.ready');
        if (scene === 'command') {
          const flags = [];
          if (checked(root, '#batch')) flags.push('-B');
          if (checked(root, '#refresh')) flags.push('-U');
          if (checked(root, '#offline')) flags.push('-o');
          if (checked(root, '#debug')) flags.push('-X');
          out = 'mvn ' + (flags.length ? flags.join(' ') + ' ' : '') + val(root, '#goal', 'clean install');
          if (checked(root, '#skip')) out += ' -DskipTests';
          const p = val(root, '#profile').trim(), m = val(root, '#module').trim();
          if (p) out += ' -P' + p;
          if (m) out += ' -pl ' + m;
          if (checked(root, '#am')) out += ' -am';
          stat = L('已生成 Maven 命令', 'tool.maven-command.stat.done');
          if (checked(root, '#offline')) warns.push(L('离线模式可能因本地仓库缺少依赖而失败。', 'tool.maven-command.warn.offline'));
          if (checked(root, '#skip')) warns.push(L('跳过测试执行会降低验证强度，请确认场景。', 'tool.maven-command.warn.skip'));
        } else if (scene === 'mirror') {
          const preset = val(root, '#preset', 'aliyunmaven');
          const url = val(root, '#url').trim();
          if (!url) {
            setVal(q(root, '#out'), '');
            setWarn(root, '');
            setStat(root, L('请输入仓库 URL', 'tool.maven-mirror.warn.empty'), 'warn');
            return;
          }
          const mirrorOf = val(root, '#mirrorOf') === 'custom' ? val(root, '#customRule').trim() : val(root, '#mirrorOf', 'central');
          const generated = M.generate('maven', url, { mirrorOf: mirrorOf, full: checked(root, '#full') });
          out = generated.text;
          stat = L('已生成 mirror 配置', 'tool.maven-mirror.stat.done');
          generated.warnings.forEach(w => warns.push(bi(w.zh, w.en)));
          if (preset === 'custom') warns.push(L('镜像 URL 必须来自镜像站官方说明，请勿使用未知来源。', 'tool.maven-mirror.warn.url'));
        } else if (scene === 'jar') {
          const f = val(root, '#file').trim(), g = val(root, '#group').trim();
          const a = val(root, '#artifact').trim(), v = val(root, '#version').trim();
          if (!f || !g || !a || !v) {
            setVal(q(root, '#out'), '');
            setWarn(root, '');
            setStat(root, L('JAR 路径 / groupId / artifactId / version 均为必填', 'tool.maven-install-jar.stat.empty'), 'warn');
            return;
          }
          const lines = [
            'mvn install:install-file \\',
            '  -Dfile=' + shq(f) + ' \\',
            '  -DgroupId=' + shq(g) + ' \\',
            '  -DartifactId=' + shq(a) + ' \\',
            '  -Dversion=' + shq(v) + ' \\',
            '  -Dpackaging=' + shq(val(root, '#packaging').trim() || 'jar')
          ];
          if (checked(root, '#pom')) lines[lines.length - 1] += ' \\\n  -DgeneratePom=true';
          out = lines.join('\n');
          stat = L('已生成本地 JAR 安装命令', 'tool.maven-install-jar.stat.done');
          warns.push(L('仅安装你有权使用并符合公司制品管理要求的 jar。', 'tool.maven-install-jar.warn'));
        } else {
          out = 'mvn dependency:tree';
          const inc = val(root, '#includes').trim(), exc = val(root, '#excludes').trim(), fileOut = val(root, '#output').trim();
          if (inc) out += ' -Dincludes=' + shq(inc);
          if (exc) out += ' -Dexcludes=' + shq(exc);
          if (checked(root, '#verbose')) out += ' -Dverbose';
          if (fileOut) out += ' -DoutputFile=' + shq(fileOut);
          stat = L('已生成依赖树命令', 'tool.maven-dependency-tree.stat.done');
        }
        setVal(q(root, '#out'), out);
        setStat(root, stat, 'ok');
        setWarn(root, warns.length ? L('风险提示：', 'tool.p0.risk') + warns.join(' ') : '');
      };

      SCENES.forEach(name => click(q(root, '[data-a="scene-' + name + '"]'), () => setScene(name)));
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => {
        setVal(q(root, '#out'), '');
        setWarn(root, '');
        setStat(root, L('等待生成', 'tool.maven-command.stat.ready'));
      });
      const preset = q(root, '#preset');
      if (preset) {
        bind(preset, 'change', () => {
          const m = M.find('maven', preset.value);
          if (m) setVal(q(root, '#url'), m.url);
          run();
        });
      }
      [q(root, '#mirrorOf'), q(root, '#full')].forEach(el => { if (el) bind(el, 'change', run); });
      setScene(scene);
    }
  });
})();
