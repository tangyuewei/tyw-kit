import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.cwd());

// happy-dom 未实现 requestAnimationFrame；既有 token-budget 工具的计数动画依赖它。
if (typeof globalThis.requestAnimationFrame !== 'function') {
  globalThis.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 0);
}

function mountTool(id) {
  const tool = window.TywKit.get(id);
  expect(tool, `tool ${id} should be registered`).toBeTruthy();
  const host = document.createElement('div');
  host.innerHTML = tool.html;
  document.body.appendChild(host);
  host.querySelectorAll('select').forEach(sel => {
    const picked = Array.from(sel.options).find(o => o.hasAttribute('selected'));
    if (picked) sel.value = picked.value;
  });
  if (typeof tool.init === 'function') tool.init(host);
  const fire = (node, type) => node.dispatchEvent(new window.Event(type, { bubbles: true }));
  return {
    host,
    el: sel => host.querySelector(sel),
    click: action => {
      const btn = host.querySelector(`[data-a="${action}"]`);
      expect(btn, `[data-a=${action}] should exist`).toBeTruthy();
      btn.click();
    },
    set: (sel, value) => {
      const node = host.querySelector(sel);
      expect(node, `${sel} should exist`).toBeTruthy();
      node.value = String(value);
      fire(node, 'input');
      fire(node, 'change');
    },
    check: (sel, value) => {
      const node = host.querySelector(sel);
      expect(node, `${sel} should exist`).toBeTruthy();
      node.checked = !!value;
      fire(node, 'change');
    }
  };
}

const NEW_IDS = [
  'prompt-lint', 'acceptance-builder', 'test-matrix-gen', 'pr-description',
  'changelog-from-commits', 'context-lint', 'mcp-config-gen', 'skill-validator',
  'cron-builder', 'mybatis-xml-gen', 'explain-interpreter', 'jvm-options-gen',
  'nacos-config-gen', 'http-curl-gen', 'ipv4-subnet', 'docker-run-to-compose',
  'systemd-unit-gen', 'log-pattern-extractor', 'jsonpath-tester', 'json-diff',
  'csv-to-sql', 'i18n-key-diff', 'markdown-toc', 'conventional-commit-lint',
  'gitignore-gen', 'color-contrast'
];

describe('扩展工具接入', () => {
  it('26 个新工具全部注册且总数达到 98', () => {
    const ids = window.TywKit.tools.map(t => t.id);
    NEW_IDS.forEach(id => expect(ids, `${id} should be registered`).toContain(id));
    expect(ids.length).toBe(98);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('首页与测试加载链包含全部新脚本', () => {
    const html = readFileSync(resolve(root, 'index.html'), 'utf8');
    const setup = readFileSync(resolve(root, 'tests/setup.js'), 'utf8');
    ['roadmap-common', 'ai-workflow', 'backend-extra', 'ops-extra', 'data-extra', 'text-extra', 'frontend-extra'].forEach(name => {
      const path = `assets/js/tools/${name}.js`;
      expect(html).toContain(path);
      expect(setup).toContain(path);
    });
  });

  it('新增工具的中英词条键一一对应', () => {
    const zh = window.TywKit.i18n.dict.zh, en = window.TywKit.i18n.dict.en;
    NEW_IDS.forEach(id => {
      const zk = Object.keys(zh).filter(k => k.startsWith(`tool.${id}.`)).sort();
      const ek = Object.keys(en).filter(k => k.startsWith(`tool.${id}.`)).sort();
      expect(zk.length, `${id} zh keys`).toBeGreaterThan(0);
      expect(ek).toEqual(zk);
      zk.forEach(k => expect(String(en[k]).length, `${k} en value`).toBeGreaterThan(0));
    });
  });

  it('98 个工具均可渲染并初始化', () => {
    window.TywKit.tools.forEach(tool => {
      const t = mountTool(tool.id);
      expect(t.host.querySelector('.tw'), `${tool.id} should render .tw`).toBeTruthy();
      const min = NEW_IDS.indexOf(tool.id) >= 0 ? 3 : 1;
      expect(t.host.querySelectorAll('[data-a]').length, `${tool.id} actions`).toBeGreaterThanOrEqual(min);
    });
  });

  it('26 个新工具在默认输入与清空输入两轮中按钮均不抛异常', () => {
    NEW_IDS.forEach(id => {
      const t = mountTool(id);
      const actions = Array.from(t.host.querySelectorAll('[data-a]')).map(b => b.dataset.a);
      [false, true].forEach(empty => {
        if (empty) {
          t.set('#in', '');
          if (t.el('#in2')) t.set('#in2', '');
        }
        actions.forEach(action => expect(() => t.click(action)).not.toThrow());
      });
    });
  });
});

const CASES = [
  ['prompt-lint', '角色：你是一名工程师\n目标：完成任务\n上下文：项目背景\n约束：不得改写\n输入：需求\n输出要求：JSON\n验收标准：字段齐全', null, null, { out: '结构评分：7/7' }],
  ['prompt-lint', '请优化 {{project}}，尽量快一些。', null, null, { out: '未填变量：{{project}}' }],
  ['prompt-lint', '', null, null, { stat: '请输入 Prompt 文本' }],

  ['acceptance-builder', '支持手机号登录\n密码错误返回 401', null, null, { out: 'AC-2' }],
  ['acceptance-builder', '导出 CSV', null, null, { out: '非目标' }],
  ['acceptance-builder', '', null, null, { stat: '请输入需求描述' }],

  ['test-matrix-gen', 'public User getUser(Long id) { }', null, null, { out: 'getUser_shouldWork_whenNormal' }],
  ['test-matrix-gen', 'findAll()', null, { '#framework': 'pytest' }, { out: 'def test_findAll_whenBoundary' }],
  ['test-matrix-gen', '', null, null, { stat: '请输入方法签名或需求' }],

  ['pr-description', '+ const a = 1;\n- const b = 2;\n340110a feat: demo', null, null, { out: '新增：1 行' }],
  ['pr-description', 'feat: a\nfix: b', null, null, { out: '提交：2 条' }],
  ['pr-description', '', null, null, { stat: '请输入 diff 或提交记录' }],

  ['changelog-from-commits', 'feat: 新增工具\nfix: 修复异常', null, null, { out: '修复异常' }],
  ['changelog-from-commits', 'random subject', null, null, { out: '### 其他' }],
  ['changelog-from-commits', '', null, null, { stat: '请输入提交记录' }],

  ['context-lint', '<context><file path="a.js">x</file><file path="a.js">y</file></context>', null, null, { out: '重复路径：a.js' }],
  ['context-lint', 'token: sk-abcdefgh1234', null, null, { out: '访问令牌' }],
  ['context-lint', '', null, null, { stat: '请输入上下文内容' }],

  ['mcp-config-gen', '', null, null, { out: '"command": "npx"' }],
  ['mcp-config-gen', '', null, { '#type': 'http', '#url': 'http://localhost:3000/mcp' }, { out: '"url": "http://localhost:3000/mcp"' }],
  ['mcp-config-gen', '', null, { '#name': '' }, { stat: '请填写服务名称与命令或地址' }],

  ['skill-validator', '---\nname: demo\ndescription: demo skill\n---\n## 何时使用\n测试\n## 工作流程\n步骤\n## 示例\n示例内容', null, null, { stat: '5 项通过' }],
  ['skill-validator', '---\nname: demo\ndescription: demo skill\n---\n# Demo', null, null, { out: '[缺失] 何时使用章节' }],
  ['skill-validator', '', null, null, { stat: '请输入 SKILL.md 内容' }],

  ['cron-builder', '', null, null, { out: '0 0 2 * * ?' }],
  ['cron-builder', '', null, { '#segments': '5', '#preset': 'weekday' }, { out: '0 9 * * 1-5' }],
  ['cron-builder', '0 0 2', null, { '#preset': 'custom' }, { stat: '段数不匹配' }],

  ['mybatis-xml-gen', '', null, null, { out: 'SELECT id, name, created_at FROM demo_table WHERE id = #{id}' }],
  ['mybatis-xml-gen', '', null, { '#type': 'insert', '#fields': 'id,user_name' }, { out: 'INSERT INTO demo_table (id, user_name) VALUES (#{id}, #{userName})' }],
  ['mybatis-xml-gen', '', null, { '#table': '' }, { stat: '请填写表名与字段列表' }],

  ['explain-interpreter', 'id select_type table type possible_keys key key_len ref rows Extra\n1 SIMPLE t ALL NULL NULL NULL NULL 20000 Using filesort', null, null, { out: '全表扫描风险' }],
  ['explain-interpreter', 'id type rows\n1 ref 10', null, null, { out: 'type=ref' }],
  ['explain-interpreter', '', null, null, { stat: '请输入 EXPLAIN 输出' }],

  ['jvm-options-gen', '', null, null, { out: '-Xms2g -Xmx2g' }],
  ['jvm-options-gen', '', null, { '#gc': 'z', '#heap': '4g' }, { out: '-XX:+UseZGC' }],
  ['jvm-options-gen', '-Dfile.encoding=UTF-8', null, null, { out: '-Dfile.encoding=UTF-8' }],

  ['nacos-config-gen', 'qjbg:\n  datasource: jydb', null, null, { out: '"dataId": "qjbg-mac"' }],
  ['nacos-config-gen', 'a: 1', null, { '#dataId': 'bad id!' }, { stat: 'data-id 仅允许' }],
  ['nacos-config-gen', '', null, null, { stat: '请输入配置内容' }],

  ['http-curl-gen', '', null, null, { out: "curl -X GET 'http://127.0.0.1:8080/api/v1/users'" }],
  ['http-curl-gen', '{"a":1}', null, { '#method': 'POST', '#auth': 'bearer', '#bodyType': 'json' }, { out: 'Authorization: Bearer <token>' }],
  ['http-curl-gen', '', null, { '#url': '' }, { stat: '请填写 URL' }],

  ['ipv4-subnet', '192.168.1.10/24', null, null, { out: '网络号：192.168.1.0' }],
  ['ipv4-subnet', '10.0.0.1/8', null, null, { out: '可用主机数：16777214' }],
  ['ipv4-subnet', '999.1.1.1/24', null, null, { stat: '地址或掩码不合法' }],

  ['docker-run-to-compose', 'docker run -d --name app -p 8080:8080 -e ENV=prod -v /data:/data nginx:latest', null, null, { out: 'image: nginx:latest' }],
  ['docker-run-to-compose', 'docker run -d -p 9090:80 redis:7', null, null, { out: '"9090:80"' }],
  ['docker-run-to-compose', '', null, null, { stat: '请输入 docker run 命令' }],

  ['systemd-unit-gen', '', null, null, { out: 'ExecStart=/usr/bin/java -jar /opt/app/app.jar --server.port=8080' }],
  ['systemd-unit-gen', '', null, { '#name': 'qjbg', '#port': '8081' }, { out: 'Description=qjbg service' }],
  ['systemd-unit-gen', '', null, { '#name': '' }, { stat: '请填写应用名称' }],

  ['log-pattern-extractor', 'ERROR 123 failed\nERROR 456 failed\nuser 13800138000', null, null, { out: '2 × ERROR <N> failed' }],
  ['log-pattern-extractor', 'timeout after 30ms', null, null, { out: 'timeout after <N>ms' }],
  ['log-pattern-extractor', '', null, null, { stat: '请输入日志内容' }],

  ['jsonpath-tester', '{"items":[{"id":1},{"id":2}]}', null, null, { out: '1' }],
  ['jsonpath-tester', '{"items":[{"id":1},{"id":2}]}', null, { '#expr': '$.items[0].id' }, { out: '1' }],
  ['jsonpath-tester', '', null, null, { stat: '请输入 JSON' }],

  ['json-diff', '{"a":1}', '{"a":2,"b":3}', null, { out: '~ $.a: 1 → 2' }],
  ['json-diff', '{"x":1}', '{"x":1}', null, { out: '无差异' }],
  ['json-diff', '', '', null, { stat: '请输入两份 JSON' }],

  ['csv-to-sql', "id,name\n1,O'Brien", null, null, { out: "O''Brien" }],
  ['csv-to-sql', 'id\tname\n1\tAlice', null, { '#table': 'users', '#delim': 'tab' }, { out: 'INSERT INTO users' }],
  ['csv-to-sql', '', null, null, { stat: '请输入 CSV 数据' }],

  ['i18n-key-diff', '{"a":"x","b":"{n}"}', '{"a":"y","b":"{m}"}', null, { out: '占位符不一致：b' }],
  ['i18n-key-diff', '{"a":"x"}', '{"a":"x","b":"y"}', null, { out: '中文缺失：b' }],
  ['i18n-key-diff', '', '', null, { stat: '请输入两份词条 JSON' }],

  ['markdown-toc', '# 标题\n## 小节\n# 标题', null, null, { out: '标题-1' }],
  ['markdown-toc', 'plain text', null, null, { stat: '未发现标题。' }],
  ['markdown-toc', '', null, null, { stat: '未发现标题。' }],

  ['conventional-commit-lint', 'feat(api): 新增接口', null, null, { stat: '校验通过' }],
  ['conventional-commit-lint', 'bad message', null, null, { stat: '校验未通过' }],
  ['conventional-commit-lint', '', null, null, { stat: '请输入提交标题' }],

  ['gitignore-gen', '', null, null, { out: 'target/' }],
  ['gitignore-gen', '', null, { '#java': false, '#node': true, '#ide': false, '#os': false, '#logs': false }, { out: 'node_modules/' }],
  ['gitignore-gen', '', null, { '#java': false, '#ide': false, '#os': false, '#logs': false }, { stat: '请至少勾选一项' }],

  ['color-contrast', '', null, null, { out: '对比度：12.63:1' }],
  ['color-contrast', '', null, { '#fg': '#ffffff', '#bg': '#ffffff' }, { out: '不通过' }],
  ['color-contrast', '', null, { '#fg': 'red' }, { stat: '颜色格式应为 #RGB 或 #RRGGBB。' }]
];

describe('扩展工具行为（每工具 3 项：成功 / 边界 / 错误）', () => {
  it.each(CASES)('%s', (id, input, second, opts, expected) => {
    const t = mountTool(id);
    if (input !== null) t.set('#in', input);
    if (second !== null) t.set('#in2', second);
    Object.keys(opts || {}).forEach(sel => {
      const value = opts[sel];
      if (typeof value === 'boolean') t.check(sel, value);
      else t.set(sel, value);
    });
    expect(() => t.click('run')).not.toThrow();
    if (expected.out) expect(t.el('#out').value).toContain(expected.out);
    if (expected.stat) expect(t.el('#st').textContent).toContain(expected.stat);
  });
});
