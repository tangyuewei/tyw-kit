import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.cwd());
const KINDS = ['maven', 'npm', 'nodejs', 'docker', 'pip', 'go', 'gradle'];
const OLD_MAVEN_IDS = [
  'maven-command-builder', 'maven-mirror-config', 'maven-install-jar', 'maven-dependency-tree'
];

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
    out: () => host.querySelector('#out').value,
    warn: () => host.querySelector('#warn').textContent
  };
}

describe('国内镜像目录', () => {
  it('每类生态至少 3 个 https 国内地址且不重复', () => {
    const M = window.TywKitMirrors;
    KINDS.forEach(kind => {
      const mirrors = M.list(kind);
      expect(mirrors.length, `${kind} mirror count`).toBeGreaterThanOrEqual(3);
      mirrors.forEach(m => {
        expect(m.url, `${kind} ${m.id} url`).toMatch(/^https:\/\//);
        expect(m.id, `${kind} mirror id`).toBeTruthy();
        expect(m.nameZh, `${kind} zh name`).toBeTruthy();
        expect(m.nameEn, `${kind} en name`).toBeTruthy();
      });
      expect(new Set(mirrors.map(m => m.url)).size).toBe(mirrors.length);
    });
  });

  it('每类生态都能生成非空配置，非法地址被拒绝', () => {
    const M = window.TywKitMirrors;
    KINDS.forEach(kind => {
      const url = M.list(kind)[0].url;
      const result = M.generate(kind, url, {});
      expect(result.text.length, `${kind} generated config`).toBeGreaterThan(20);
      expect(Array.isArray(result.warnings)).toBe(true);
    });
    expect(M.generate('npm', 'http://example.com').text).toBe('');
    expect(M.generate('npm', 'https://registry.npmmirror.com').text).toContain('npm config set registry');
    expect(M.generate('docker', 'https://docker.xuanyuan.me', { extra: 'https://docker.1ms.run' }).text)
      .toContain('"https://docker.1ms.run"');
  });
});

describe('镜像加速配置工具', () => {
  it('注册、渲染、双语词条齐全', () => {
    const ids = window.TywKit.tools.map(t => t.id);
    expect(ids).toContain('mirror-accelerator');
    expect(new Set(ids).size).toBe(ids.length);
    const t = mountTool('mirror-accelerator');
    expect(t.host.querySelector('.tw')).toBeTruthy();
    expect(t.host.querySelectorAll('[data-a]').length).toBeGreaterThanOrEqual(3);
    const zh = window.TywKit.i18n.dict.zh, en = window.TywKit.i18n.dict.en;
    Object.keys(zh).filter(k => k.startsWith('tool.mirror-accel.')).forEach(k => {
      expect(en[k], `${k} en value`).toBeTruthy();
    });
  });

  it('切换生态后镜像列表、参数与输出同步更新', () => {
    const t = mountTool('mirror-accelerator');
    expect(t.out()).toContain('registry.npmmirror.com');
    expect(t.el('#mirrorList').querySelectorAll('tbody tr').length).toBeGreaterThanOrEqual(3);

    t.set('#kind', 'docker');
    expect(t.out()).toContain('registry-mirrors');
    expect(t.out()).toContain('docker.xuanyuan.me');
    expect(t.el('#extra')).toBeTruthy();

    t.set('#kind', 'maven');
    expect(t.out()).toContain('<mirrorOf>central</mirrorOf>');
    expect(t.el('#mirrorOf')).toBeTruthy();
  });

  it('命令与配置只生成不执行，脚本加载链完整', () => {
    const html = readFileSync(resolve(root, 'index.html'), 'utf8');
    const setup = readFileSync(resolve(root, 'tests/setup.js'), 'utf8');
    ['mirror-common', 'mirror-accelerator'].forEach(name => {
      const path = `assets/js/tools/${name}.js`;
      expect(html).toContain(path);
      expect(setup).toContain(path);
      expect(html.indexOf('mirror-common.js')).toBeLessThan(html.indexOf('mirror-accelerator.js'));
    });
    const source = readFileSync(resolve(root, 'assets/js/tools/mirror-accelerator.js'), 'utf8');
    expect(source).not.toMatch(/\b(eval|exec|child_process)\s*\(/);
  });
});

describe('Maven 同类合并', () => {
  it('四个独立工具合并为一个，并保留旧路由别名', () => {
    const ids = window.TywKit.tools.map(t => t.id);
    expect(ids).toContain('maven-toolkit');
    OLD_MAVEN_IDS.forEach(id => expect(ids, `${id} should be removed`).not.toContain(id));
    const app = readFileSync(resolve(root, 'assets/js/app.js'), 'utf8');
    OLD_MAVEN_IDS.forEach(id => expect(app, `${id} alias`).toContain(id));
    const t = mountTool('maven-toolkit');
    expect(t.host.querySelectorAll('.scene-tabs .tab').length).toBe(4);
    expect(t.host.querySelectorAll('.scene-box').length).toBe(4);
  });

  it('四个场景切换后均可生成结果', () => {
    const t = mountTool('maven-toolkit');
    ['scene-command', 'scene-mirror', 'scene-jar', 'scene-tree'].forEach(action => {
      t.click(action);
      expect(t.out().length, `${action} output`).toBeGreaterThan(5);
    });
  });
});
