(function () {
  'use strict';

  const reg = window.TywKitRoadmap.reg;

  reg({
    id: 'color-contrast', icon: 'CT', category: 'frontend', tags: ['color', 'wcag', '对比度', '可访问性', 'a11y'],
    i18n: {
      zh: {
        name: 'WCAG 对比度检查', desc: '前景 / 背景色对比度与 AA / AAA 判定', title: 'WCAG 对比度检查',
        workDesc: '按 WCAG 2.1 相对亮度公式计算对比度，检查正文与大字体的 AA / AAA 门槛。',
        ph: '备注可选，例如：按钮主色…', 'btn.run': '检查', 'stat.done': '对比度 {n}:1', 'stat.empty': '请填写前景色与背景色',
        'opt.fg': '前景色', 'opt.bg': '背景色',
        'r.fg': '前景：{v}', 'r.bg': '背景：{v}', 'r.ratio': '对比度：{n}:1',
        'r.aa': '正文 AA（≥4.5）：{v}', 'r.aaLarge': '大字体 AA（≥3）：{v}', 'r.aaa': '正文 AAA（≥7）：{v}',
        'r.yes': '通过', 'r.no': '不通过', 'r.invalid': '颜色格式应为 #RGB 或 #RRGGBB。'
      },
      en: {
        name: 'WCAG Contrast Checker', desc: 'Foreground / background contrast with AA / AAA verdicts', title: 'WCAG Contrast Checker',
        workDesc: 'Uses the WCAG 2.1 relative luminance formula and checks AA / AAA thresholds.',
        ph: 'Optional note, e.g. primary button…', 'btn.run': 'Check', 'stat.done': 'Contrast {n}:1', 'stat.empty': 'Enter foreground and background colors',
        'opt.fg': 'Foreground', 'opt.bg': 'Background',
        'r.fg': 'Foreground: {v}', 'r.bg': 'Background: {v}', 'r.ratio': 'Contrast: {n}:1',
        'r.aa': 'Normal AA (≥4.5): {v}', 'r.aaLarge': 'Large AA (≥3): {v}', 'r.aaa': 'Normal AAA (≥7): {v}',
        'r.yes': 'Pass', 'r.no': 'Fail', 'r.invalid': 'Colors must be #RGB or #RRGGBB.'
      }
    },
    options: [
      { id: 'fg', type: 'text', default: '#333333', labelZh: '前景色', labelEn: 'Foreground' },
      { id: 'bg', type: 'text', default: '#ffffff', labelZh: '背景色', labelEn: 'Background' }
    ],
    compute({ opt, L, I }) {
      const parseColor = s => {
        const m = String(s || '').trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (!m) return null;
        const hex = m[1].length === 3 ? m[1].split('').map(c => c + c).join('') : m[1];
        return [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
      };
      const fg = parseColor(opt.fg), bg = parseColor(opt.bg);
      if (!fg || !bg) return { out: '', stat: L('颜色格式应为 #RGB 或 #RRGGBB。', 'r.invalid'), cls: 'err' };
      const lum = rgb => {
        const c = rgb.map(v => {
          const x = v / 255;
          return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      };
      const a = lum(fg), b = lum(bg);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const verdict = ok => ok ? L('通过', 'r.yes') : L('不通过', 'r.no');
      const out = [
        I('前景：{v}', 'r.fg', { v: String(opt.fg).trim() }),
        I('背景：{v}', 'r.bg', { v: String(opt.bg).trim() }),
        I('对比度：{n}:1', 'r.ratio', { n: ratio.toFixed(2) }),
        I('正文 AA（≥4.5）：{v}', 'r.aa', { v: verdict(ratio >= 4.5) }),
        I('大字体 AA（≥3）：{v}', 'r.aaLarge', { v: verdict(ratio >= 3) }),
        I('正文 AAA（≥7）：{v}', 'r.aaa', { v: verdict(ratio >= 7) })
      ].join('\n');
      return { out, stat: I('对比度 {n}:1', 'stat.done', { n: ratio.toFixed(2) }), cls: ratio >= 4.5 ? 'ok' : 'warn' };
    }
  });
})();
