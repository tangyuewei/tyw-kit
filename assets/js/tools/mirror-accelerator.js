(function () {
  'use strict';
  const T = window.TywKit, P = window.TywKitP0, M = window.TywKitMirrors, U = T.ui;
  const {
    L, q, qa, bind, setVal, setStat, setWarn, click, checked, val,
    field, select, check, warnBox, authorized, bi, mount
  } = P;

  const KINDS = ['maven', 'npm', 'nodejs', 'docker', 'pip', 'go', 'gradle'];
  const ZH = {
    'tool.mirror-accel.name': '国内镜像加速配置',
    'tool.mirror-accel.desc': 'Maven / npm / Node.js / Docker / pip / Go / Gradle 换源配置',
    'tool.mirror-accel.title': '国内镜像加速配置',
    'tool.mirror-accel.workDesc': '选择生态与镜像源，生成可直接复制的配置命令或片段；每类内置 5 个以上国内地址，全部只生成不执行。',
    'tool.mirror-accel.kind': '生态 / 工具',
    'tool.mirror-accel.mirror': '国内镜像源',
    'tool.mirror-accel.extra': '附加加速源（逗号分隔，可选）',
    'tool.mirror-accel.mirrorOf': 'mirrorOf（仅 Maven）',
    'tool.mirror-accel.full': '生成完整 settings.xml',
    'tool.mirror-accel.stat.done': '已生成镜像加速配置',
    'tool.mirror-accel.list': '可用镜像速查表',
    'tool.mirror-accel.colName': '镜像源',
    'tool.mirror-accel.colUrl': '地址',
    'tool.mirror-accel.colNote': '说明'
  };
  const EN = {
    'tool.mirror-accel.name': 'Domestic Mirror Accelerator',
    'tool.mirror-accel.desc': 'Mirror setup for Maven / npm / Node.js / Docker / pip / Go / Gradle',
    'tool.mirror-accel.title': 'Domestic Mirror Accelerator',
    'tool.mirror-accel.workDesc': 'Pick an ecosystem and a mirror, then copy the generated config or commands. Five or more domestic URLs per ecosystem; nothing is executed.',
    'tool.mirror-accel.kind': 'Ecosystem / tool',
    'tool.mirror-accel.mirror': 'Domestic mirror',
    'tool.mirror-accel.extra': 'Extra mirrors (comma separated, optional)',
    'tool.mirror-accel.mirrorOf': 'mirrorOf (Maven only)',
    'tool.mirror-accel.full': 'Generate full settings.xml',
    'tool.mirror-accel.stat.done': 'Mirror configuration generated',
    'tool.mirror-accel.list': 'Available mirrors',
    'tool.mirror-accel.colName': 'Provider',
    'tool.mirror-accel.colUrl': 'URL',
    'tool.mirror-accel.colNote': 'Notes'
  };
  T.i18n.add('zh', ZH);
  T.i18n.add('en', EN);

  const badge = L('本地运行 · 不执行命令', 'tool.p0.badge');
  const kindOptions = () => KINDS.map(k => [k, bi(M.catalog[k].labelZh, M.catalog[k].labelEn)]);
  const authLine = () => '<div class="p0-authorized">' + authorized() + '</div>';

  T.register({
    id: 'mirror-accelerator',
    name: L('国内镜像加速配置', 'tool.mirror-accel.name'),
    desc: L('Maven / npm / Node.js / Docker / pip / Go / Gradle 换源配置', 'tool.mirror-accel.desc'),
    icon: 'MIR',
    tags: ['镜像', '加速', 'mirror', 'maven', 'npm', 'nodejs', 'docker', 'pip', 'go', 'gradle', '换源'],
    category: 'ops',
    html: U.work({
      title: L('国内镜像加速配置', 'tool.mirror-accel.title'),
      desc: L('选择生态与镜像源，生成可直接复制的配置命令或片段；每类内置 5 个以上国内地址，全部只生成不执行。', 'tool.mirror-accel.workDesc'),
      badge,
      bar: '<button class="btn pri" data-a="run">' + L('生成', 'tool.p0.generate') + '</button>' +
        '<button class="btn" data-a="copy">' + L('复制结果', 'tool.p0.copy') + '</button>' +
        '<button class="btn danger" data-a="clear">' + L('清空', 'tool.p0.clear') + '</button>',
      html: U.panes(
        { label: L('参数', 'tool.p0.params'), body: '<div class="pane-bd">' +
          select(L('生态 / 工具', 'tool.mirror-accel.kind'), '#kind', kindOptions(), 'npm') +
          select(L('国内镜像源', 'tool.mirror-accel.mirror'), '#mirror', [], '') +
          '<div class="accel-opt" data-for="maven" hidden>' +
            select(L('mirrorOf（仅 Maven）', 'tool.mirror-accel.mirrorOf'), '#mirrorOf', [
              ['central', L('central（仅中央仓库）', 'tool.maven-mirror.central')],
              ['*', L('*（代理所有仓库）', 'tool.maven-mirror.all')]
            ], 'central') +
            check(L('生成完整 settings.xml', 'tool.mirror-accel.full'), '#full') +
          '</div>' +
          '<div class="accel-opt" data-for="docker" hidden>' +
            field(L('附加加速源（逗号分隔，可选）', 'tool.mirror-accel.extra'), '#extra', '', 'text', 'https://docker.1ms.run, https://docker.m.daocloud.io') +
          '</div>' +
        '</div>' },
        { label: L('输出', 'tool.p0.output'), body: '<div class="pane-bd"><textarea class="ta short" id="out" spellcheck="false" readonly></textarea>' +
          warnBox() + '<div class="mirror-list" id="mirrorList"></div></div>' }
      ) + '<div class="stat" id="st">' + L('等待生成', 'tool.maven-command.stat.ready') + '</div>' + authLine()
    }),
    init(root) {
      const kindEl = q(root, '#kind'), mirrorEl = q(root, '#mirror');
      const renderMirrors = () => {
        const kind = kindEl ? kindEl.value : 'npm';
        const mirrors = M.list(kind);
        if (!mirrorEl) return;
        mirrorEl.replaceChildren();
        mirrors.forEach(m => {
          const opt = U.dom('option', '', bi(m.nameZh, m.nameEn) + ' — ' + m.url);
          opt.value = m.url;
          mirrorEl.appendChild(opt);
        });
        if (mirrors.length) mirrorEl.value = mirrors[0].url;
      };
      const renderList = () => {
        const kind = kindEl ? kindEl.value : 'npm';
        const rows = M.list(kind).map(m => [bi(m.nameZh, m.nameEn), m.url, bi(m.noteZh, m.noteEn)]);
        const wrap = U.dom('div', 'mirror-list-box');
        wrap.appendChild(U.dom('h3', 'mirror-list-h', L('可用镜像速查表', 'tool.mirror-accel.list')));
        wrap.appendChild(U.table([
          L('镜像源', 'tool.mirror-accel.colName'),
          L('地址', 'tool.mirror-accel.colUrl'),
          L('说明', 'tool.mirror-accel.colNote')
        ], rows));
        mount(q(root, '#mirrorList'), wrap);
      };
      const toggleOpts = () => {
        const kind = kindEl ? kindEl.value : 'npm';
        qa(root, '.accel-opt').forEach(el => { el.hidden = el.dataset.for !== kind; });
      };
      const run = () => {
        const kind = kindEl ? kindEl.value : 'npm';
        const url = mirrorEl ? mirrorEl.value : '';
        if (!url) {
          setVal(q(root, '#out'), '');
          setWarn(root, '');
          setStat(root, L('请输入仓库 URL', 'tool.maven-mirror.warn.empty'), 'warn');
          return;
        }
        const generated = M.generate(kind, url, {
          mirrorOf: val(root, '#mirrorOf', 'central'),
          full: checked(root, '#full'),
          extra: val(root, '#extra')
        });
        setVal(q(root, '#out'), generated.text);
        setStat(root, L('已生成镜像加速配置', 'tool.mirror-accel.stat.done'), 'ok');
        setWarn(root, generated.warnings.length
          ? L('风险提示：', 'tool.p0.risk') + generated.warnings.map(w => bi(w.zh, w.en)).join(' ')
          : '');
      };

      if (kindEl) bind(kindEl, 'change', () => { renderMirrors(); renderList(); toggleOpts(); run(); });
      if (mirrorEl) bind(mirrorEl, 'change', run);
      ['#extra', '#mirrorOf', '#full'].forEach(sel => {
        const el = q(root, sel);
        if (el) bind(el, 'change', run);
      });
      click(q(root, '[data-a="run"]'), run);
      click(q(root, '[data-a="copy"]'), () => U.copy(q(root, '#out').value));
      click(q(root, '[data-a="clear"]'), () => {
        setVal(q(root, '#out'), '');
        setWarn(root, '');
        setStat(root, L('等待生成', 'tool.maven-command.stat.ready'));
      });
      renderMirrors();
      renderList();
      toggleOpts();
      run();
    }
  });
})();
