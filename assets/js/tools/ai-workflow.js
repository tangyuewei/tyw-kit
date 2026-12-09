(function () {
  'use strict';

  const R = window.TywKitRoadmap, reg = R.reg;
  const lines = s => String(s || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const count = (s, re) => (String(s).match(re) || []).length;

  reg({
    id: 'prompt-lint', icon: 'PL', category: 'ai', tags: ['prompt', '检查', 'lint', '上下文', 'ai'],
    i18n: {
      zh: {
        name: 'Prompt 结构检查', desc: '七段式完整度、未填变量与模糊词检测', title: 'Prompt 结构检查',
        workDesc: '检查 Prompt 是否覆盖角色 / 目标 / 上下文 / 约束 / 输入 / 输出要求 / 验收标准。',
        ph: '在此粘贴 Prompt 文本…', 'btn.run': '检查', 'stat.done': '检查完成', 'stat.empty': '请输入 Prompt 文本',
        'report.score': '结构评分：{n}/7', 'report.missing': '缺失段落：{m}', 'report.full': '缺失段落：无',
        'report.vars': '未填变量：{m}', 'report.novar': '未填变量：无', 'report.vague': '模糊表述：{m}',
        'report.novague': '模糊表述：无', 'report.tip': '建议：补齐上述项后再交给 Agent。'
      },
      en: {
        name: 'Prompt Lint', desc: 'Check the seven-part structure, placeholders and vague wording', title: 'Prompt Lint',
        workDesc: 'Checks role / goal / context / constraints / input / output / acceptance coverage.',
        ph: 'Paste a prompt…', 'btn.run': 'Lint', 'stat.done': 'Lint complete', 'stat.empty': 'Enter prompt text',
        'report.score': 'Structure score: {n}/7', 'report.missing': 'Missing sections: {m}', 'report.full': 'Missing sections: none',
        'report.vars': 'Unfilled variables: {m}', 'report.novar': 'Unfilled variables: none', 'report.vague': 'Vague wording: {m}',
        'report.novague': 'Vague wording: none', 'report.tip': 'Tip: fill the gaps before handing this to an agent.'
      }
    },
    compute({ text, L, I }) {
      const t = String(text || '').trim();
      if (!t) return { out: '', stat: L('请输入 Prompt 文本', 'stat.empty'), cls: 'warn' };
      const sections = [
        ['角色', /角色|你是|role|as a/i], ['目标', /目标|任务|goal|objective/i],
        ['上下文', /上下文|背景|context|background/i], ['约束', /约束|限制|不得|constraint|must not/i],
        ['输入', /输入|给定|input|given/i], ['输出要求', /输出|格式|output|format/i],
        ['验收标准', /验收|标准|acceptance|done when/i]
      ];
      const missing = sections.filter(s => !s[1].test(t)).map(s => s[0]);
      const vars = (t.match(/\{\{[^}\n]+\}\}|\$\{[^}\n]+\}/g) || []);
      const vague = ['一些', '适当', '尽量', '可能', '大约', '等等', '优化一下', 'some', 'maybe', 'as needed', 'etc.']
        .filter(w => t.toLowerCase().includes(w.toLowerCase()));
      const out = [
        I('结构评分：{n}/7', 'report.score', { n: sections.length - missing.length }),
        missing.length ? I('缺失段落：{m}', 'report.missing', { m: missing.join('、') }) : L('缺失段落：无', 'report.full'),
        vars.length ? I('未填变量：{m}', 'report.vars', { m: vars.join('、') }) : L('未填变量：无', 'report.novar'),
        vague.length ? I('模糊表述：{m}', 'report.vague', { m: vague.join('、') }) : L('模糊表述：无', 'report.novague'),
        L('建议：补齐上述项后再交给 Agent。', 'report.tip')
      ].join('\n');
      return { out, stat: L('检查完成', 'stat.done'), cls: 'ok' };
    }
  });

  reg({
    id: 'acceptance-builder', icon: 'AB', category: 'ai', tags: ['验收', 'acceptance', '需求', 'agent', 'ai'],
    i18n: {
      zh: {
        name: '验收标准生成器', desc: '需求描述 → Given/When/Then 验收清单', title: '验收标准生成器',
        workDesc: '逐条需求转换为可验证的验收项，并显式列出非目标。', ph: '每行一条需求…',
        'btn.run': '生成', 'stat.done': '已生成 {n} 条验收项', 'stat.empty': '请输入需求描述',
        'ac.item': '- [ ] AC-{n}：给定「{req}」语境，当 执行对应行为，则 应产出可验证的预期结果',
        'ac.negative': '非目标：未在本需求中明确描述的功能不在本次验收范围内。'
      },
      en: {
        name: 'Acceptance Builder', desc: 'Requirement text → Given/When/Then acceptance list', title: 'Acceptance Builder',
        workDesc: 'Turns each requirement into a verifiable acceptance item and lists non-goals.', ph: 'One requirement per line…',
        'btn.run': 'Generate', 'stat.done': 'Generated {n} acceptance items', 'stat.empty': 'Enter requirements',
        'ac.item': '- [ ] AC-{n}: Given "{req}", when the action runs, then a verifiable result is produced',
        'ac.negative': 'Non-goals: features not explicitly described here are out of scope.'
      }
    },
    compute({ text, L, I }) {
      const reqs = lines(text);
      if (!reqs.length) return { out: '', stat: L('请输入需求描述', 'stat.empty'), cls: 'warn' };
      const out = reqs.map((r, i) => I('ac.item', 'ac.item', { n: i + 1, req: r.slice(0, 80) })).join('\n') +
        '\n\n' + L('非目标：未在本需求中明确描述的功能不在本次验收范围内。', 'ac.negative');
      return { out, stat: I('已生成 {n} 条验收项', 'stat.done', { n: reqs.length }), cls: 'ok' };
    }
  });

  reg({
    id: 'test-matrix-gen', icon: 'TM', category: 'ai', tags: ['测试', 'junit', 'agent', '矩阵', 'ai'],
    i18n: {
      zh: {
        name: '测试矩阵生成器', desc: '接口签名 → 正常 / 边界 / 异常 / 权限测试骨架', title: '测试矩阵生成器',
        workDesc: '从方法签名或需求生成四类测试骨架，遵循 Given-When-Then 结构。',
        ph: '粘贴方法签名，例如：public User getUser(Long id) { ... }', 'btn.run': '生成',
        'stat.done': '已生成 4 类测试骨架', 'stat.empty': '请输入方法签名或需求',
        'opt.framework': '测试框架',
        'case.normal': '正常流程', 'case.boundary': '边界条件', 'case.exception': '异常分支', 'case.permission': '权限校验'
      },
      en: {
        name: 'Test Matrix Generator', desc: 'Signature → normal / boundary / exception / permission skeletons', title: 'Test Matrix Generator',
        workDesc: 'Generates four test skeletons using Given-When-Then from a method signature or requirement.',
        ph: 'Paste a signature, e.g. public User getUser(Long id) { ... }', 'btn.run': 'Generate',
        'stat.done': 'Generated 4 test skeletons', 'stat.empty': 'Enter a signature or requirement',
        'opt.framework': 'Framework',
        'case.normal': 'Normal path', 'case.boundary': 'Boundary', 'case.exception': 'Exception', 'case.permission': 'Permission'
      }
    },
    options: [{
      id: 'framework', type: 'select', default: 'junit5', labelZh: '测试框架', labelEn: 'Framework',
      values: [['junit5', 'JUnit 5', 'JUnit 5'], ['junit4', 'JUnit 4', 'JUnit 4'], ['pytest', 'pytest', 'pytest']]
    }],
    compute({ text, opt, L }) {
      if (!String(text || '').trim()) return { out: '', stat: L('请输入方法签名或需求', 'stat.empty'), cls: 'warn' };
      const m = String(text).match(/([A-Za-z_$][\w$]*)\s*\([^)]*\)/);
      const name = m ? m[1] : 'sampleMethod';
      const cases = [['normal', 'whenNormal'], ['boundary', 'whenBoundary'], ['exception', 'whenException'], ['permission', 'whenPermission']];
      let out;
      if (opt.framework === 'pytest') {
        out = cases.map(([k, suffix]) => 'def test_' + name + '_' + suffix + '():\n    # Given\n    # When\n    # Then\n    pass').join('\n\n');
      } else {
        out = cases.map(([k, suffix]) => '@Test\nvoid ' + name + '_shouldWork_' + suffix + '() {\n    // Given\n    // When\n    // Then\n}').join('\n\n');
      }
      return { out: '// ' + L('正常流程', 'case.normal') + ' / ' + L('边界条件', 'case.boundary') + '\n\n' + out, stat: L('已生成 4 类测试骨架', 'stat.done'), cls: 'ok' };
    }
  });

  reg({
    id: 'pr-description', icon: 'PR', category: 'ai', tags: ['pr', 'git', 'diff', '交接', 'ai'],
    i18n: {
      zh: {
        name: 'PR 描述生成器', desc: 'git diff / commit → 四段式 PR 描述', title: 'PR 描述生成器',
        workDesc: '把 diff 或提交列表整理为变更、影响、验证、回滚四段，不自动提交。',
        ph: '粘贴 git diff 或 git log --oneline 输出…', 'btn.run': '生成', 'stat.done': '已生成 PR 描述', 'stat.empty': '请输入 diff 或提交记录',
        'sec.change': '## 变更内容', 'sec.impact': '## 影响范围', 'sec.verify': '## 验证方式', 'sec.rollback': '## 回滚方案',
        'item.added': '新增：{n} 行', 'item.removed': '删除：{n} 行', 'item.commit': '提交：{n} 条',
        'text.impact': '- 需复核相关调用方与配置项。', 'text.verify': '- [ ] 本地单测通过\n- [ ] 关键路径手工验证',
        'text.rollback': '- 回滚到上一个稳定版本并复核数据兼容性。'
      },
      en: {
        name: 'PR Description Builder', desc: 'git diff / commits → four-section PR description', title: 'PR Description Builder',
        workDesc: 'Turns a diff or commit list into changes, impact, verification and rollback sections.',
        ph: 'Paste git diff or git log --oneline…', 'btn.run': 'Generate', 'stat.done': 'PR description generated', 'stat.empty': 'Enter a diff or commit list',
        'sec.change': '## Changes', 'sec.impact': '## Impact', 'sec.verify': '## Verification', 'sec.rollback': '## Rollback',
        'item.added': 'Added: {n} lines', 'item.removed': 'Removed: {n} lines', 'item.commit': 'Commits: {n}',
        'text.impact': '- Review callers and configuration changes.', 'text.verify': '- [ ] Unit tests pass\n- [ ] Critical path checked manually',
        'text.rollback': '- Roll back to the last stable version and recheck data compatibility.'
      }
    },
    compute({ text, L, I }) {
      const arr = lines(text);
      if (!arr.length) return { out: '', stat: L('请输入 diff 或提交记录', 'stat.empty'), cls: 'warn' };
      const added = arr.filter(x => /^\+/.test(x) && !/^\+\+\+/.test(x));
      const removed = arr.filter(x => /^-/.test(x) && !/^---/.test(x));
      const commits = arr.filter(x => /^[0-9a-f]{6,}\s|^([a-z]+)(\([^)]+\))?(!)?:/i.test(x));
      const out = [
        L('## 变更内容', 'sec.change'),
        I('item.added', 'item.added', { n: added.length }),
        I('item.removed', 'item.removed', { n: removed.length }),
        I('item.commit', 'item.commit', { n: commits.length }),
        '', L('## 影响范围', 'sec.impact'), L('需复核相关调用方与配置项。', 'text.impact'),
        '', L('## 验证方式', 'sec.verify'), L('本地单测通过\n关键路径手工验证', 'text.verify'),
        '', L('## 回滚方案', 'sec.rollback'), L('回滚到上一个稳定版本并复核数据兼容性。', 'text.rollback')
      ].join('\n');
      return { out, stat: L('已生成 PR 描述', 'stat.done'), cls: 'ok' };
    }
  });

  reg({
    id: 'changelog-from-commits', icon: 'CL', category: 'ai', tags: ['changelog', 'commit', 'conventional', 'ai'],
    i18n: {
      zh: {
        name: 'CHANGELOG 生成器', desc: 'Conventional Commits → 分组版本条目', title: 'CHANGELOG 生成器',
        workDesc: '按 type 分组提交标题，输出可直接粘贴的 Markdown 变更日志。',
        ph: 'feat: 新增工具\nfix: 修复空输入异常\nrefactor: 抽取公共工厂', 'btn.run': '生成',
        'stat.done': '已整理 {n} 条提交', 'stat.empty': '请输入提交记录',
        'type.feat': '新增', 'type.fix': '修复', 'type.refactor': '重构', 'type.docs': '文档',
        'type.test': '测试', 'type.chore': '杂项', 'type.perf': '性能', 'type.ci': '构建', 'type.other': '其他'
      },
      en: {
        name: 'CHANGELOG Generator', desc: 'Conventional Commits → grouped release notes', title: 'CHANGELOG Generator',
        workDesc: 'Groups commit subjects by type and emits paste-ready Markdown.',
        ph: 'feat: add tool\nfix: handle empty input\nrefactor: extract factory', 'btn.run': 'Generate',
        'stat.done': 'Grouped {n} commits', 'stat.empty': 'Enter commit subjects',
        'type.feat': 'Features', 'type.fix': 'Fixes', 'type.refactor': 'Refactors', 'type.docs': 'Docs',
        'type.test': 'Tests', 'type.chore': 'Chores', 'type.perf': 'Performance', 'type.ci': 'CI', 'type.other': 'Other'
      }
    },
    compute({ text, L, I }) {
      const arr = lines(text);
      if (!arr.length) return { out: '', stat: L('请输入提交记录', 'stat.empty'), cls: 'warn' };
      const groups = {};
      let total = 0;
      arr.forEach(line => {
        const m = line.match(/^([a-z]+)(\([^)]+\))?(!)?:\s*(.+)$/i);
        const type = m ? m[1].toLowerCase() : 'other';
        const subject = m ? m[4] : line;
        (groups[type] = groups[type] || []).push(subject);
        total += 1;
      });
      const order = ['feat', 'fix', 'refactor', 'perf', 'docs', 'test', 'chore', 'ci', 'other'];
      const out = order.filter(k => groups[k] && groups[k].length).map(k =>
        '### ' + L('type.' + k, 'type.' + k) + '\n' +
        groups[k].map(s => '- ' + s).join('\n')
      ).join('\n\n');
      return { out, stat: I('已整理 {n} 条提交', 'stat.done', { n: total }), cls: 'ok' };
    }
  });

  reg({
    id: 'context-lint', icon: 'CX', category: 'ai', tags: ['context', '上下文', '敏感信息', 'token', 'ai'],
    i18n: {
      zh: {
        name: '上下文包体检', desc: '检查上下文中的敏感信息、重复文件与 Token 预算', title: '上下文包体检',
        workDesc: '本地扫描 XML / Markdown 上下文包，提示敏感信息、重复路径与估算 token。',
        ph: '粘贴 <context> 或 Markdown 上下文包…', 'btn.run': '体检', 'stat.done': '体检完成 · 文件 {n} 个', 'stat.empty': '请输入上下文内容',
        'r.files': '文件数：{n}', 'r.dup': '重复路径：{m}', 'r.nodup': '重复路径：无',
        'r.sensitive': '敏感信息：{m}', 'r.nosensitive': '敏感信息：未发现明显风险',
        'r.tokens': '估算 Token：约 {n}', 'r.tip': '提示：本地启发式检测不能替代人工复核。'
      },
      en: {
        name: 'Context Lint', desc: 'Scan context packs for secrets, duplicate paths and token budget', title: 'Context Lint',
        workDesc: 'Locally scans XML / Markdown context packs for secrets, duplicate paths and estimated tokens.',
        ph: 'Paste a <context> pack or Markdown context…', 'btn.run': 'Lint', 'stat.done': 'Lint complete · {n} files', 'stat.empty': 'Enter context content',
        'r.files': 'Files: {n}', 'r.dup': 'Duplicate paths: {m}', 'r.nodup': 'Duplicate paths: none',
        'r.sensitive': 'Sensitive data: {m}', 'r.nosensitive': 'Sensitive data: no obvious risk found',
        'r.tokens': 'Estimated tokens: ~{n}', 'r.tip': 'Tip: local heuristics do not replace manual review.'
      }
    },
    compute({ text, L, I }) {
      const t = String(text || '');
      if (!t.trim()) return { out: '', stat: L('请输入上下文内容', 'stat.empty'), cls: 'warn' };
      const paths = (t.match(/<file\s+path="([^"]+)"/g) || []).map(x => x.match(/path="([^"]+)"/)[1]);
      const seen = {}, dup = [];
      paths.forEach(p => { seen[p] = (seen[p] || 0) + 1; if (seen[p] === 2) dup.push(p); });
      const checks = [
        ['手机号', /1[3-9]\d{9}/g], ['身份证', /\d{17}[\dXx]/g],
        ['访问令牌', /(sk-|ghp_|AKIA)[A-Za-z0-9]{8,}/g],
        ['明文口令', /(password|passwd|secret|token)\s*[:=]\s*[^\s]+/gi]
      ];
      const checks2 = checks.map(c => [c[0], new RegExp(c[1].source, c[1].flags)]);
      const sensitive = checks2.filter(c => c[1].test(t)).map(c => c[0]);
      const tokens = Math.ceil(t.replace(/\s/g, '').length / 2);
      const out = [
        I('文件数：{n}', 'r.files', { n: paths.length }),
        dup.length ? I('重复路径：{m}', 'r.dup', { m: dup.join('、') }) : L('重复路径：无', 'r.nodup'),
        sensitive.length ? I('敏感信息：{m}', 'r.sensitive', { m: sensitive.join('、') }) : L('敏感信息：未发现明显风险', 'r.nosensitive'),
        I('估算 Token：约 {n}', 'r.tokens', { n: tokens }),
        L('提示：本地启发式检测不能替代人工复核。', 'r.tip')
      ].join('\n');
      return { out, stat: I('体检完成 · 文件 {n} 个', 'stat.done', { n: paths.length }), cls: sensitive.length ? 'warn' : 'ok' };
    }
  });

  reg({
    id: 'mcp-config-gen', icon: 'MC', category: 'ai', tags: ['mcp', '配置', 'agent', 'json', 'ai'],
    i18n: {
      zh: {
        name: 'MCP 配置生成器', desc: '生成 stdio / http 两类 mcpServers 配置片段', title: 'MCP 配置生成器',
        workDesc: '本地拼装 mcp.json 片段；不保存口令，不连接服务。', ph: '可选：补充注释或命令行参数说明…',
        'btn.run': '生成', 'stat.done': '已生成 MCP 配置', 'stat.empty': '请填写服务名称与命令或地址',
        'opt.name': '服务名称', 'opt.type': '传输类型', 'opt.command': '命令', 'opt.args': '参数（JSON 数组）', 'opt.url': 'HTTP 地址',
        'opt.type.stdio': 'stdio', 'opt.type.http': 'http', 'warn.secret': '请勿在配置中填写真实口令或令牌。',
        'stat.badargs': '参数不是合法 JSON，已按空格拆分。'
      },
      en: {
        name: 'MCP Config Generator', desc: 'Generate stdio / http mcpServers snippets', title: 'MCP Config Generator',
        workDesc: 'Builds mcp.json snippets locally. No secrets stored, no connection made.',
        ph: 'Optional: notes about arguments…', 'btn.run': 'Generate', 'stat.done': 'MCP config generated', 'stat.empty': 'Enter a server name and command or URL',
        'opt.name': 'Server name', 'opt.type': 'Transport', 'opt.command': 'Command', 'opt.args': 'Args (JSON array)', 'opt.url': 'HTTP URL',
        'opt.type.stdio': 'stdio', 'opt.type.http': 'http', 'warn.secret': 'Do not put real passwords or tokens in the config.',
        'stat.badargs': 'Args are not valid JSON; split by spaces instead.'
      }
    },
    options: [
      { id: 'name', type: 'text', default: 'my-server', labelZh: '服务名称', labelEn: 'Server name' },
      { id: 'type', type: 'select', default: 'stdio', labelZh: '传输类型', labelEn: 'Transport', values: [['stdio', 'stdio', 'stdio'], ['http', 'http', 'http']] },
      { id: 'command', type: 'text', default: 'npx', labelZh: '命令', labelEn: 'Command' },
      { id: 'args', type: 'text', default: '["-y", "@modelcontextprotocol/server-filesystem", "/tmp"]', labelZh: '参数（JSON 数组）', labelEn: 'Args (JSON array)' },
      { id: 'url', type: 'text', default: 'http://127.0.0.1:3000/mcp', labelZh: 'HTTP 地址', labelEn: 'HTTP URL' }
    ],
    compute({ opt, L }) {
      const name = String(opt.name || '').trim();
      if (!name) return { out: '', stat: L('请填写服务名称与命令或地址', 'stat.empty'), cls: 'warn' };
      let args, note = '';
      try { args = JSON.parse(opt.args || '[]'); if (!Array.isArray(args)) throw new Error('not array'); }
      catch (e) { args = String(opt.args || '').trim().split(/\s+/).filter(Boolean); note = L('参数不是合法 JSON，已按空格拆分。', 'stat.badargs'); }
      const server = opt.type === 'http'
        ? { url: String(opt.url || '').trim() }
        : { command: String(opt.command || '').trim(), args };
      if (opt.type !== 'http' && !server.command) return { out: '', stat: L('请填写服务名称与命令或地址', 'stat.empty'), cls: 'warn' };
      if (opt.type === 'http' && !server.url) return { out: '', stat: L('请填写服务名称与命令或地址', 'stat.empty'), cls: 'warn' };
      const out = JSON.stringify({ mcpServers: { [name]: server } }, null, 2) +
        '\n\n# ' + L('请勿在配置中填写真实口令或令牌。', 'warn.secret');
      return { out, stat: note || L('已生成 MCP 配置', 'stat.done'), cls: note ? 'warn' : 'ok' };
    }
  });

  reg({
    id: 'skill-validator', icon: 'SV', category: 'ai', tags: ['skill', 'markdown', '校验', 'agent', 'ai'],
    i18n: {
      zh: {
        name: 'SKILL.md 校验器', desc: '检查 frontmatter、章节、示例数与长行', title: 'SKILL.md 校验器',
        workDesc: '按 Agent Skill 约定检查必备字段与章节，输出可执行的修复清单。',
        ph: '在此粘贴 SKILL.md 全文…', 'btn.run': '校验', 'stat.done': '校验完成 · {n} 项通过', 'stat.empty': '请输入 SKILL.md 内容',
        'r.ok': '[通过] {m}', 'r.miss': '[缺失] {m}', 'r.name': 'frontmatter name', 'r.desc': 'frontmatter description',
        'r.when': '何时使用章节', 'r.flow': '工作流程章节', 'r.example': '示例章节', 'r.long': '超过 120 字符的行：{n} 行',
        'r.fence': '代码块：{n} 处'
      },
      en: {
        name: 'SKILL.md Validator', desc: 'Check frontmatter, sections, examples and long lines', title: 'SKILL.md Validator',
        workDesc: 'Checks required fields and sections against the Agent Skill convention.',
        ph: 'Paste the full SKILL.md…', 'btn.run': 'Validate', 'stat.done': 'Validation complete · {n} passed', 'stat.empty': 'Enter SKILL.md content',
        'r.ok': '[OK] {m}', 'r.miss': '[MISSING] {m}', 'r.name': 'frontmatter name', 'r.desc': 'frontmatter description',
        'r.when': 'When to use section', 'r.flow': 'Workflow section', 'r.example': 'Examples section', 'r.long': 'Lines over 120 chars: {n}',
        'r.fence': 'Code blocks: {n}'
      }
    },
    compute({ text, L, I }) {
      const t = String(text || '');
      if (!t.trim()) return { out: '', stat: L('请输入 SKILL.md 内容', 'stat.empty'), cls: 'warn' };
      const fm = t.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      const checks = [
        [!!fm && /^name:\s*\S+/m.test(fm[1]), 'r.name'],
        [!!fm && /^description:\s*\S+/m.test(fm[1]), 'r.desc'],
        [/##\s*(何时使用|when to use|使用场景)/i.test(t), 'r.when'],
        [/##\s*(工作流程|workflow|步骤)/i.test(t), 'r.flow'],
        [/##\s*(示例|examples?)/i.test(t), 'r.example']
      ];
      const out = checks.map(c => I(c[0] ? 'r.ok' : 'r.miss', c[0] ? 'r.ok' : 'r.miss', { m: L(c[1], c[1]) })).join('\n');
      const long = t.split(/\r?\n/).filter(x => x.length > 120).length;
      const fence = count(t, /^```/gm);
      const passed = checks.filter(c => c[0]).length;
      return {
        out: out + '\n' + I('r.fence', 'r.fence', { n: fence }) + '\n' + I('r.long', 'r.long', { n: long }),
        stat: I('校验完成 · {n} 项通过', 'stat.done', { n: passed }), cls: passed === checks.length ? 'ok' : 'warn'
      };
    }
  });
})();
