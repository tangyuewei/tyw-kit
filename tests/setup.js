// 用 happy-dom 模拟浏览器环境，按 index.html 的顺序加载真实的工具脚本。
// 站点本身是 IIFE + window.TywKit 注册式架构，测试不改生产代码，
// 只把浏览器里的 <script src> 换成 Node 里的文件读取与执行。
import { Window } from 'happy-dom';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const win = new Window({ url: 'http://localhost/' });

// happy-dom 的 <select> 会按 DOM 顺序而非 selected 属性决定初值，
// 兼容浏览器行为：设置 selectedIndex 后统一同步一次选项状态。
// happy-dom 对 innerHTML 解析出的 <option selected> 处理有差异，
// 挂载后由测试辅助函数 mountTool 显式同步 select.value（见 tools.test.js）。

const browserGlobals = [
  'window', 'document', 'location', 'localStorage', 'sessionStorage',
  'btoa', 'atob', 'Event', 'HTMLElement', 'TextEncoder', 'TextDecoder',
];
for (const key of browserGlobals) {
  if (win[key] !== undefined) globalThis[key] = win[key];
}

const scripts = [
  'assets/js/core.js',
  'assets/js/tools/ai.js',
  'assets/js/tools/format.js',
  'assets/js/tools/text.js',
  'assets/js/tools/gen.js',
  'assets/js/tools/frontend.js',
  'assets/js/tools/backend.js',
  'assets/js/tools/ops.js',
  'assets/js/tools/convert.js',
  'assets/js/tools/web.js',
  'assets/js/tools/p0-common.js',
  'assets/js/tools/mirror-common.js',
  'assets/js/tools/roadmap-common.js',
  'assets/js/tools/ai-workflow.js',
  'assets/js/tools/backend-extra.js',
  'assets/js/tools/ops-extra.js',
  'assets/js/tools/data-extra.js',
  'assets/js/tools/text-extra.js',
  'assets/js/tools/frontend-extra.js',
  'assets/js/tools/springboot.js',
  'assets/js/tools/maven.js',
  'assets/js/tools/mirror-accelerator.js',
  'assets/js/tools/remoteops.js',
  'assets/js/tools/securityops.js',
  'assets/js/tools/databaseops.js',
  'assets/js/tools/deployops.js',
];

for (const src of scripts) {
  const code = readFileSync(resolve(root, src), 'utf8');
  // eslint-disable-next-line no-new-func
  Function(code)();
}
