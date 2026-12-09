import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.cwd());

function mountTool(id) {
  const tool = window.TywKit.get(id);
  expect(tool, `tool ${id} should be registered`).toBeTruthy();
  const host = document.createElement('div');
  host.innerHTML = tool.html;
  document.body.appendChild(host);
  host.querySelectorAll('select').forEach((sel) => {
    const selected = Array.from(sel.options).find((o) => o.hasAttribute('selected'));
    if (selected) sel.value = selected.value;
  });
  if (typeof tool.init === 'function') tool.init(host);
  const fire = (node, type) => node.dispatchEvent(new window.Event(type, { bubbles: true }));
  return {
    host,
    el: (sel) => host.querySelector(sel),
    click: (action) => {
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
    },
    out: () => host.querySelector('#out').value,
    warn: () => host.querySelector('#warn').textContent,
  };
}

const P0_IDS = [
  'spring-config-convert', 'spring-secret-mask',
  'ssh-command-builder', 'ssh-file-transfer', 'ssh-config-generator', 'firewall-rule-builder',
  'maven-toolkit',
  'mysql-cli-builder', 'redis-cli-builder', 'java-deploy-script',
];

describe('P0 工具注册与接入', () => {
  it('10 个 P0 工具全部注册且无重复', () => {
    const ids = window.TywKit.tools.map((t) => t.id);
    P0_IDS.forEach((id) => expect(ids, `${id} should be registered`).toContain(id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('每个 P0 工具均可渲染并初始化', () => {
    P0_IDS.forEach((id) => {
      const t = mountTool(id);
      expect(t.host.querySelector('.tw')).toBeTruthy();
      expect(t.host.querySelectorAll('[data-a]').length).toBeGreaterThanOrEqual(3);
    });
  });

  it('首页与测试加载链包含全部新脚本', () => {
    const html = readFileSync(resolve(root, 'index.html'), 'utf8');
    const setup = readFileSync(resolve(root, 'tests/setup.js'), 'utf8');
    ['p0-common', 'springboot', 'maven', 'remoteops', 'securityops', 'databaseops', 'deployops'].forEach((name) => {
      const path = `assets/js/tools/${name}.js`;
      expect(html).toContain(path);
      expect(setup).toContain(path);
    });
  });
});

describe('Spring Boot 配置工具', () => {
  it('YAML 转 Properties 展开嵌套 key', () => {
    const t = mountTool('spring-config-convert');
    t.set('#in', 'server:\n  port: 8080\nspring:\n  profiles:\n    active: prod');
    t.click('run');
    expect(t.out()).toBe('server.port=8080\nspring.profiles.active=prod');
    expect(t.el('#st').textContent).toContain('转换完成');
  });

  it('Properties 转 YAML 重建层级，逗号模式保留值', () => {
    const t = mountTool('spring-config-convert');
    t.set('#dir', 'p2y');
    t.set('#in', 'server.port=8080\nspring.profiles.active=prod');
    t.click('run');
    expect(t.out()).toContain('server:');
    expect(t.out()).toContain('port: "8080"');

    t.set('#list', 'comma');
    t.set('#in', 'app.urls[0]=https://a\napp.urls[1]=https://b');
    t.click('run');
    expect(t.out()).toContain('https://a,https://b');
    expect(t.el('#st').textContent).toContain('有损项');
  });

  it('配置脱敏识别 password 并保留注释', () => {
    const t = mountTool('spring-secret-mask');
    t.set('#in', 'spring.datasource.password: abc123 # prod');
    t.click('mask');
    expect(t.out()).toContain('******');
    expect(t.out()).toContain('# prod');
    expect(t.el('#st').textContent).toContain('已脱敏');
  });
});

describe('Maven 工具（四场景合并）', () => {
  it('命令生成包含勾选参数与风险提示', () => {
    const t = mountTool('maven-toolkit');
    expect(t.out()).toBe('mvn clean install');
    t.check('#skip', true);
    t.check('#offline', true);
    t.click('run');
    expect(t.out()).toBe('mvn -o clean install -DskipTests');
    expect(t.warn()).toContain('离线模式');
    expect(t.warn()).toContain('跳过测试');
  });

  it('镜像配置内置多个国内地址并提示 mirrorOf=* 影响', () => {
    const t = mountTool('maven-toolkit');
    t.click('scene-mirror');
    expect(t.out()).toContain('https://maven.aliyun.com/repository/public');
    expect(t.out()).toContain('<mirrorOf>central</mirrorOf>');
    expect(t.host.querySelectorAll('#preset option').length).toBeGreaterThanOrEqual(5);
    t.set('#mirrorOf', '*');
    expect(t.out()).toContain('<mirrorOf>*</mirrorOf>');
    expect(t.warn()).toContain('mirrorOf=*');
  });

  it('本地 JAR 命令包含必需坐标与 generatePom', () => {
    const t = mountTool('maven-toolkit');
    t.click('scene-jar');
    expect(t.out()).toContain('mvn install:install-file');
    expect(t.out()).toContain("-Dfile='/path/to/your.jar'");
    t.check('#pom', true);
    t.click('run');
    expect(t.out()).toContain('-DgeneratePom=true');
    expect(t.warn()).toContain('制品管理');
  });

  it('依赖树命令包含过滤与 verbose', () => {
    const t = mountTool('maven-toolkit');
    t.click('scene-tree');
    expect(t.out()).toContain("-Dincludes='org.springframework:*'");
    t.check('#verbose', true);
    t.click('run');
    expect(t.out()).toContain('-Dverbose');
  });
});

describe('SSH 与防火墙工具', () => {
  it('SSH 示例生成端口、私钥与远程命令模板', () => {
    const t = mountTool('ssh-command-builder');
    expect(t.out()).toBe("ssh -i ai-kf-key.pem -p 22 root@127.0.0.1 'systemctl status app'");
    t.set('#example', 'port');
    expect(t.out()).toBe('ssh -p 22 root@127.0.0.1');
    t.set('#example', 'key');
    expect(t.out()).toBe('ssh -i ai-kf-key.pem -p 22 root@127.0.0.1');
  });

  it('高级 SSH 选项生成命令并附带风险提示', () => {
    const t = mountTool('ssh-command-builder');
    t.check('#usePass', true);
    t.check('#skipCheck', true);
    t.click('run');
    expect(t.out()).toContain("sshpass -p 'YOUR_PASSWORD'");
    expect(t.out()).toContain('StrictHostKeyChecking=no');
    expect(t.warn()).toContain('shell history');
    expect(t.warn()).toContain('中间人攻击');
  });

  it('scp/rsync 默认安全，--delete 需确认', () => {
    const t = mountTool('ssh-file-transfer');
    expect(t.out()).toContain('scp -r -i ai-kf-key.pem -P 22 ./dist root@127.0.0.1:/opt/app/');
    t.set('#tool', 'rsync');
    t.check('#delete', true);
    t.click('run');
    expect(t.out()).not.toContain('--delete');
    expect(t.warn()).toContain('--delete');
    t.check('#confirmDelete', true);
    t.click('run');
    expect(t.out()).toContain('--delete');
  });

  it('SSH Config 片段包含 IdentityFile 与端口', () => {
    const t = mountTool('ssh-config-generator');
    expect(t.out()).toContain('Host ai-kf');
    expect(t.out()).toContain('  Port 22');
    expect(t.out()).toContain('  IdentityFile ~/.ssh/ai-kf-key.pem');
  });

  it('防火墙公网开放与精确删除均需确认', () => {
    const t = mountTool('firewall-rule-builder');
    expect(t.out()).toContain('sudo ufw allow from 10.0.0.0/8 to any port 8080 proto tcp');

    t.set('#cidr', '0.0.0.0/0');
    t.click('run');
    expect(t.out()).toBe('');
    expect(t.warn()).toContain('公网开放');
    t.check('#public', true);
    t.click('run');
    expect(t.out()).toContain('from 0.0.0.0/0');

    t.set('#action', 'close');
    t.click('run');
    expect(t.out()).toBe('');
    expect(t.warn()).toContain('精确匹配');
    t.check('#confirmRule', true);
    t.click('run');
    expect(t.out()).toContain('delete allow');
  });
});

describe('数据库与 Java 部署工具', () => {
  it('MySQL 默认交互式口令，导出命令带事务参数', () => {
    const t = mountTool('mysql-cli-builder');
    expect(t.out()).toBe('mysql -h 127.0.0.1 -P 3306 -u root -p app');
    t.set('#action', 'dump');
    t.click('run');
    expect(t.out()).toContain('mysqldump');
    expect(t.out()).toContain('--single-transaction --quick');
    expect(t.warn()).toContain('数据合规');
  });

  it('Redis 默认无明文口令，KEYS 需确认且提示 SCAN', () => {
    const t = mountTool('redis-cli-builder');
    expect(t.out()).not.toContain(' -a ');
    t.set('#action', 'keys');
    t.click('run');
    expect(t.out()).toBe('');
    expect(t.warn()).toContain('SCAN');
    t.check('#forceKeys', true);
    t.click('run');
    expect(t.out()).toContain('KEYS *');
    expect(t.warn()).toContain('阻塞 Redis');
  });

  it('Java 脚本默认优雅停止，kill -9 需二次确认', () => {
    const t = mountTool('java-deploy-script');
    expect(t.out()).toContain('kill -TERM');
    expect(t.out()).toContain('nohup java');
    expect(t.out()).not.toContain('rm -rf');

    t.check('#force', true);
    t.click('run');
    expect(t.out()).toBe('');
    expect(t.warn()).toContain('kill -9');
    t.check('#confirmForce', true);
    t.click('run');
    expect(t.out()).toContain('kill -9');

    t.set('#mode', 'systemd');
    t.set('#action', 'restart');
    t.click('run');
    expect(t.out()).toBe('sudo systemctl restart app');
  });
});

describe('双语与移动端约定', () => {
  it('新增文案在 zh/en 词条中均存在', () => {
    const dict = window.TywKit.i18n.dict;
    expect(dict.zh['tool.p0.generate']).toBe('生成');
    expect(dict.en['tool.p0.generate']).toBe('Generate');
    expect(dict.zh['tool.p0.authorized']).toContain('授权');
    expect(dict.en['tool.p0.authorized']).toContain('authorized');
    P0_IDS.forEach((id) => {
      const key = Object.keys(dict.zh).find((k) => k.startsWith(`tool.${id.replace(/-/g, '.')}.name`)) ||
        Object.keys(dict.zh).find((k) => k.includes(id.replace(/-/g, '.')) && k.endsWith('.name'));
      if (key) expect(dict.en[key]).toBeTruthy();
    });
  });

  it('工作区样式包含风险框、授权提示与移动端断点', () => {
    const css = readFileSync(resolve(root, 'assets/css/main.css'), 'utf8');
    expect(css).toContain('.p0-warn');
    expect(css).toContain('.p0-authorized');
    expect(css).toContain('.ta.short');
    expect(css).toContain('@media(max-width:820px)');
  });
});
