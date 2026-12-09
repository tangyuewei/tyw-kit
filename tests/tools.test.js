import { describe, it, expect } from 'vitest';

// 用真实工具定义渲染 HTML、挂载 init，驱动按钮/输入，断言输出 DOM。
// 这测的是用户实际看到的行为，而不是把闭包里的函数抠出来测。
function mountTool(id) {
  const tool = window.TywKit.get(id);
  expect(tool, `tool ${id} should be registered`).toBeTruthy();
  const host = document.createElement('div');
  host.innerHTML = tool.html;
  document.body.appendChild(host);
  // happy-dom 对 innerHTML 中的 <option selected> 解析与浏览器不同，
  // 按 selected 属性显式同步 select 初值，保证浏览器语义。
  host.querySelectorAll('select').forEach((sel) => {
    const selected = Array.from(sel.options).find((o) => o.hasAttribute('selected'));
    if (selected) sel.value = selected.value;
  });
  if (typeof tool.init === 'function') tool.init(host);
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
      node.value = value;
      node.dispatchEvent(new window.Event('input', { bubbles: true }));
      node.dispatchEvent(new window.Event('change', { bubbles: true }));
    },
  };
}

describe('工具注册', () => {
  it('core 提供完整的 8 个分类与工具注册表', () => {
    expect(Object.keys(window.TywKit.categories)).toEqual([
      'ai', 'frontend', 'backend', 'ops', 'format', 'text', 'gen', 'ref',
    ]);
    expect(window.TywKit.tools.length).toBeGreaterThanOrEqual(15);
    const ids = window.TywKit.tools.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length); // 无重复 id
  });
});

describe('Base64 编解码', () => {
  it('UTF-8 安全往返：中文 + emoji', () => {
    const t = mountTool('base64');
    t.set('#in', '你好, tyw 👋');
    t.click('fwd');
    expect(t.el('#out').value).toBe('5L2g5aW9LCB0eXcg8J+Riw==');
    // 解码按钮作用于输入区；交换后再解码，结果回到输出区
    t.click('swap');
    t.click('rev');
    expect(t.el('#out').value).toBe('你好, tyw 👋');
  });
});

describe('URL 编解码', () => {
  it('对查询参数与中文编码/解码', () => {
    const t = mountTool('url');
    t.set('#in', 'https://example.com/?q=你好 world');
    t.click('fwd');
    expect(t.el('#out').value).toBe('https%3A%2F%2Fexample.com%2F%3Fq%3D%E4%BD%A0%E5%A5%BD%20world');
    t.click('swap');
    t.click('rev');
    expect(t.el('#out').value).toBe('https://example.com/?q=你好 world');
  });
});

describe('HTML 实体', () => {
  it('转义 < > & " \' 并可还原', () => {
    const t = mountTool('html-entity');
    t.set('#in', '<div class="a">你好 & "tyw"</div>');
    t.click('fwd');
    expect(t.el('#out').value).toBe('&lt;div class=&quot;a&quot;&gt;你好 &amp; &quot;tyw&quot;&lt;/div&gt;');
    t.click('swap');
    t.click('rev');
    expect(t.el('#out').value).toBe('<div class="a">你好 & "tyw"</div>');
  });
});

describe('JWT 解码', () => {
  const b64 = (o) => btoa(JSON.stringify(o)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');

  it('解析 header/payload 并报告未过期', () => {
    const t = mountTool('jwt');
    const token = b64({ alg: 'HS256', typ: 'JWT' }) + '.' +
      b64({ sub: '123', name: 'tangyuewei', exp: Math.floor(Date.now() / 1000) + 3600 }) + '.sig';
    t.set('#in', token);
    t.click('dec');
    expect(JSON.parse(t.el('#hd').textContent).alg).toBe('HS256');
    expect(JSON.parse(t.el('#pl').textContent).name).toBe('tangyuewei');
    expect(t.el('#st').textContent).toContain('未过期');
  });

  it('无 exp 声明时给出成功提示', () => {
    const t = mountTool('jwt');
    t.set('#in', b64({ alg: 'none' }) + '.' + b64({ sub: '1' }) + '.sig');
    t.click('dec');
    expect(t.el('#st').textContent).toContain('无 exp');
  });

  it('无效 JWT 给出错误提示而非抛异常', () => {
    const t = mountTool('jwt');
    t.set('#in', 'not-a-jwt');
    expect(() => t.click('dec')).not.toThrow();
    expect(t.el('#st').textContent).toContain('失败');
  });
});

describe('哈希计算', () => {
  const known = {
    md5: '900150983cd24fb0d6963f7d28e17f72',
    sha1: 'a9993e364706816aba3e25717850c26c9cd0d89d',
    sha256: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    sha512: 'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a' +
      '2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f',
  };

  it('空字符串的 MD5/SHA 系列为已知值', async () => {
    const t = mountTool('hash');
    t.set('#in', 'abc');
    t.click('run');
    await new Promise((r) => setTimeout(r, 60));
    expect(t.el('#h-md5').textContent).toBe(known.md5);
    expect(t.el('#h-sha1').textContent).toBe(known.sha1);
    expect(t.el('#h-sha256').textContent).toBe(known.sha256);
    expect(t.el('#h-sha512').textContent).toBe(known.sha512);
  });
});

describe('文本工具箱', () => {
  it('大小写与命名风格转换', () => {
    const t = mountTool('text');
    t.set('#in', 'hello world');
    t.click('camel');
    expect(t.el('#out').value).toBe('helloWorld');
    t.set('#in', 'hello world');
    t.click('snake');
    expect(t.el('#out').value).toBe('hello_world');
    t.set('#in', 'hello world');
    t.click('kebab');
    expect(t.el('#out').value).toBe('hello-world');
    t.set('#in', 'hello world');
    t.click('upper');
    expect(t.el('#out').value).toBe('HELLO WORLD');
  });

  it('行去重、去空行、加行号、行反转', () => {
    const t = mountTool('text');
    t.set('#in', 'a\nb\na\n\nc');
    t.click('uniq');
    expect(t.el('#out').value).toBe('a\nb\n\nc');
    t.set('#in', 'a\n\nb');
    t.click('blank');
    expect(t.el('#out').value).toBe('a\nb');
    // 该工具始终以输入区为准（i.value || o.value），每次操作前需重设输入
    t.set('#in', 'a\nb');
    t.click('reverse');
    expect(t.el('#out').value).toBe('b\na');
    t.set('#in', 'b\na');
    t.click('number');
    expect(t.el('#out').value).toBe('1. b\n2. a');
  });

  it('去 AI 代码围栏与不可见字符', () => {
    const t = mountTool('text');
    t.set('#in', '```js\nconst a = 1;\n```');
    t.click('unfence');
    expect(t.el('#out').value).toBe('const a = 1;');
    t.set('#in', 'a\u200Bb\u00A0c');
    t.click('invisible');
    expect(t.el('#out').value).toBe('ab c'); // NBSP 归一化为空格
  });
});

describe('整数进制转换', () => {
  it('十六进制 FF 转十进制为 255，并生成进制对照表', () => {
    const t = mountTool('integer-base');
    t.set('#in', 'FF');
    expect(t.el('#out').value).toBe('二进制 : 11111111\n八进制 : 377\n十进制 : 255\n十六进制 : FF');
    expect(t.el('#tbl').textContent).toContain('11111111');
    expect(t.el('#tbl').textContent).toContain('377');
  });

  it('自动识别 0b/0o/0x 前缀与负数', () => {
    const t = mountTool('integer-base');
    t.set('#from', 'auto');
    t.set('#in', '0b1010');
    expect(t.el('#out').value).toContain('\n十进制 : 10\n');
    t.set('#from', '16');
    t.set('#in', '-FF');
    expect(t.el('#out').value).toContain('\n十进制 : -255\n');
  });

  it('非法字符在状态栏报错', () => {
    const t = mountTool('integer-base');
    t.set('#from', '2');
    t.set('#in', '2');
    expect(t.el('#st').textContent).toContain('非法');
  });
});

describe('列表转换', () => {
  it('逗号分隔、去重、JSON 输出', () => {
    const t = mountTool('list-converter');
    t.set('#in', 'apple, banana, apple, cherry');
    expect(t.el('#out').value).toBe('apple\nbanana\ncherry');
    t.set('#mode', 'json');
    expect(JSON.parse(t.el('#out').value)).toEqual(['apple', 'banana', 'cherry']);
  });

  it('SQL IN 模式正确转义单引号', () => {
    const t = mountTool('list-converter');
    t.set('#in', "o'brien, alice");
    t.set('#mode', 'sql');
    expect(t.el('#out').value).toBe("('o''brien', 'alice')");
  });

  it('升序排序与前后缀', () => {
    const t = mountTool('list-converter');
    t.set('#in', 'c,b,a');
    t.set('#asc', true);
    t.el('#asc').checked = true;
    t.el('#asc').dispatchEvent(new window.Event('change', { bubbles: true }));
    t.set('#prefix', 'x-');
    expect(t.el('#out').value).toBe('x-a\nx-b\nx-c');
  });
});
