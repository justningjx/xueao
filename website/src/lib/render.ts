import type { SiteCopy } from './copy.ts'
import { copyFor, type Locale } from './copy.ts'

const esc = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** The snowhound mark: a stylised head in a rounded square. */
const BRAND_MARK = `<svg class="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <rect x="1" y="1" width="22" height="22" rx="6" fill="#101418" stroke="rgba(255,255,255,0.14)"/>
  <path d="M6.5 9.2 9 5.6l1.9 2.4M17.5 9.2 15 5.6l-1.9 2.4" stroke="#5b9dff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M6.6 11.4c0 3.1 2.4 5.4 5.4 5.4s5.4-2.3 5.4-5.4c0-1.5-.6-2.6-1.6-2.6-1 0-1.4.7-2.6.7h-2.4c-1.2 0-1.6-.7-2.6-.7-1 0-1.6 1.1-1.6 2.6Z" fill="#dce8f7" stroke="#5b9dff" stroke-width="1.1" stroke-linejoin="round"/>
  <circle cx="10" cy="13.6" r="1" fill="#0a0a0a"/>
  <circle cx="14" cy="13.6" r="1" fill="#0a0a0a"/>
  <path d="M11.2 16.1h1.6" stroke="#0a0a0a" stroke-width="1" stroke-linecap="round"/>
</svg>`

const ICONS: Record<string, string> = {
  worktree: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 11h18"/></svg>`,
  compare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M7 8 3 12l4 4"/><path d="m17 8 4 4-4 4"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M13 15h4"/></svg>`,
  git: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="9" r="2.4"/><path d="M6 8.4v7.2"/><path d="M8.4 6h5.2A2.4 2.4 0 0 1 16 8.4v.2"/></svg>`,
  plugins: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4M15 3v4"/><rect x="6" y="7" width="12" height="6" rx="1.6"/><path d="M12 13v3a4 4 0 0 0 4 4"/></svg>`,
  anywhere: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.4"/><path d="M10.5 5.5h3"/><path d="M10.8 18.5h2.4"/></svg>`
}

const PLUS = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`

const GITHUB_URL = 'https://github.com/justningjx/xueao'
const RELEASES_URL = `${GITHUB_URL}/releases/latest`

/** The workspace sample shown in the console mock, per language. */
const CONSOLE_SAMPLE: Record<Locale, { workspaces: { name: string; branch: string }[]; tasks: { title: string; agent: string; status: string; width: number }[] }> = {
  zh: {
    workspaces: [
      { name: 'acme-web', branch: 'feature/checkout-v2' },
      { name: 'acme-api', branch: 'fix/eu-promo' },
      { name: 'acme-docs', branch: 'chore/readme' }
    ],
    tasks: [
      { title: '收紧下单地址校验', agent: 'WorkBuddy Code', status: '正在运行 · 已修改 3 个文件', width: 62 },
      { title: '修复欧盟促销码跳过税费', agent: '千问办公', status: '正在运行 · 正在跑测试', width: 38 },
      { title: '生成接入文档', agent: '通义千问', status: '已完成 · 等待审阅', width: 100 }
    ]
  },
  en: {
    workspaces: [
      { name: 'acme-web', branch: 'feature/checkout-v2' },
      { name: 'acme-api', branch: 'fix/eu-promo' },
      { name: 'acme-docs', branch: 'chore/readme' }
    ],
    tasks: [
      { title: 'Tighten address validation', agent: 'WorkBuddy Code', status: 'Running · 3 files changed', width: 62 },
      { title: 'Fix EU promo skipping tax', agent: 'QwenWork', status: 'Running · running tests', width: 38 },
      { title: 'Write the integration docs', agent: 'Qwen Code', status: 'Done · awaiting review', width: 100 }
    ]
  }
}

export function renderPage(locale: Locale, pathPrefix: string): string {
  const t = copyFor(locale)
  const other: Locale = locale === 'zh' ? 'en' : 'zh'
  const otherPrefix = other === 'zh' ? '/zh' : '/en'
  const sample = CONSOLE_SAMPLE[locale]

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(locale === 'zh' ? '雪獒 — 开源的 AI 编排器' : 'Xueao — The open-source AI orchestrator')}</title>
<meta name="description" content="${esc(t.hero.subtitle)}" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="manifest" href="/manifest.webmanifest" />
<meta name="theme-color" content="#08090c" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="mobile-web-app-capable" content="yes" />
<link rel="stylesheet" href="/globals.css" />
<script async src="https://cdn.jsdelivr.net/npm/@tencent-ai/workbuddy-analytics@latest/lib/analytics.global.js"></script>
<link rel="alternate" hreflang="x-default" href="${otherPrefix}/" />
<link rel="alternate" hreflang="en" href="/en/" />
<link rel="alternate" hreflang="zh" href="/zh/" />
</head>
<body>
<nav class="nav">
  <div class="container nav-inner">
    <a class="brand" href="${pathPrefix}/">${BRAND_MARK}<span>${esc(locale === 'zh' ? '雪獒' : 'Xueao')}</span></a>
    <div class="nav-links">
      <a href="${pathPrefix}/#agents">${esc(t.nav.agents)}</a>
      <a href="${pathPrefix}/#features">${esc(t.nav.docs)}</a>
      <a href="${pathPrefix}/#start">${esc(t.nav.download)}</a>
    </div>
    <div class="nav-right">
      <a class="btn btn-ghost" href="${GITHUB_URL}" target="_blank" rel="noreferrer">${esc(t.nav.github)}</a>
      <a class="lang-switch" href="${otherPrefix}/" hreflang="${other}">${esc(t.nav.languageLabel)}</a>
    </div>
  </div>
</nav>

<header class="hero">
  <div class="container hero-inner">
    <span class="eyebrow">${esc(t.hero.eyebrow)}</span>
    <h1 class="hero-title">${esc(t.hero.title)}</h1>
    <p class="hero-sub">${esc(t.hero.subtitle)}</p>
    <div class="hero-actions">
      <a class="btn btn-primary btn-lg" href="${pathPrefix}/#start">${esc(t.hero.primaryCta)}</a>
      <a class="btn btn-lg" href="${GITHUB_URL}" target="_blank" rel="noreferrer">${esc(t.hero.secondaryCta)}</a>
    </div>
    <p class="hero-note">${esc(t.hero.note)}</p>
    <div class="stats">
      ${t.stats.map((s) => `<div class="stat"><div class="stat-value">${esc(s.value)}</div><div class="stat-label">${esc(s.label)}</div></div>`).join('\n      ')}
    </div>
  </div>
</header>

<section class="section" id="agents">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">${esc(t.agents.title)}</h2>
      <p class="section-sub">${esc(t.agents.subtitle)}</p>
    </div>
    <div class="agent-groups">
      ${t.agents.groups.map((g) => `<div class="agent-group">
        <h3 class="agent-group-title">${esc(g.title)}</h3>
        <div class="agent-list">
          ${g.agents.map((a) => `<div class="agent-row"><span class="agent-name">${esc(a.name)}</span><span class="agent-note">${esc(a.note)}</span></div>`).join('\n          ')}
        </div>
      </div>`).join('\n      ')}
    </div>
    <p class="footnote">${esc(t.agents.footnote)}</p>
  </div>
</section>

<section class="section" id="features">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">${esc(t.features.title)}</h2>
      <p class="section-sub">${esc(t.features.subtitle)}</p>
    </div>
    <div class="feature-grid">
      ${t.features.items.map((f) => `<div class="feature">
        <div class="feature-icon">${ICONS[f.icon] ?? ICONS.worktree}</div>
        <h3 class="feature-title">${esc(f.title)}</h3>
        <p class="feature-body">${esc(f.body)}</p>
      </div>`).join('\n      ')}
    </div>

    <div class="console">
      <div class="console-bar">
        <span class="console-dot"></span><span class="console-dot"></span><span class="console-dot"></span>
        <span class="console-title">${esc(locale === 'zh' ? '雪獒 · 中央控制台' : 'Xueao · Central console')}</span>
      </div>
      <div class="console-body">
        <div class="console-side">
          <h4 class="console-side-title">${esc(locale === 'zh' ? '工作区' : 'Workspaces')}</h4>
          ${sample.workspaces.map((w, i) => `<div class="console-workspace${i === 0 ? ' active' : ''}">${esc(w.name)}<span class="branch">${esc(w.branch)}</span></div>`).join('\n          ')}
        </div>
        <div class="console-main">
          ${sample.tasks.map((task) => `<div class="console-task">
            <div class="console-task-head">
              <span class="console-task-title">${esc(task.title)}</span>
              <span class="console-agent">${esc(task.agent)}</span>
            </div>
            <div class="console-status">${esc(task.status)}</div>
            <div class="console-bar-track"><div class="console-bar-fill" style="width:${task.width}%"></div></div>
          </div>`).join('\n          ')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="start">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">${esc(t.howItWorks.title)}</h2>
      <p class="section-sub">${esc(t.howItWorks.subtitle)}</p>
    </div>
    <div class="steps">
      ${t.howItWorks.steps.map((s) => `<div class="step">
        <div class="step-num">${esc(s.step)}</div>
        <h3 class="step-title">${esc(s.title)}</h3>
        <p class="step-body">${esc(s.body)}</p>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container cta">
    <h2 class="cta-title">${esc(t.cta.title)}</h2>
    <p class="cta-body">${esc(t.cta.body)}</p>
    <div class="cta-actions">
      <a class="btn btn-primary btn-lg" href="${RELEASES_URL}" target="_blank" rel="noreferrer">${esc(t.cta.primary)}</a>
      <a class="btn btn-lg" href="${GITHUB_URL}" target="_blank" rel="noreferrer">${esc(t.cta.secondary)}</a>
    </div>
    <p class="cta-platforms">${esc(t.cta.platforms)}</p>
  </div>
</section>

<section class="section" id="faq">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">${esc(t.faq.title)}</h2>
    </div>
    <div class="faq-list">
      ${t.faq.items.map((item) => `<div class="faq-item">
        <button class="faq-q" type="button">${esc(item.question)}${PLUS}</button>
        <div class="faq-a"><p>${esc(item.answer)}</p></div>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<footer class="footer">
  <div class="container">
    <div class="footer-inner">
      <div class="footer-brand">
        <a class="brand" href="${pathPrefix}/">${BRAND_MARK}<span>${esc(locale === 'zh' ? '雪獒' : 'Xueao')}</span></a>
        <p class="footer-tagline">${esc(t.footer.tagline)}</p>
      </div>
      <div>
        <h4 class="footer-col-title">${esc(t.footer.product)}</h4>
        <div class="footer-links">
          <a href="${pathPrefix}/#agents">${esc(t.nav.agents)}</a>
          <a href="${pathPrefix}/#features">${esc(t.nav.docs)}</a>
          <a href="${pathPrefix}/#start">${esc(t.nav.download)}</a>
        </div>
      </div>
      <div>
        <h4 class="footer-col-title">${esc(t.footer.resources)}</h4>
        <div class="footer-links">
          <a href="${GITHUB_URL}" target="_blank" rel="noreferrer">${esc(t.nav.github)}</a>
          <a href="${GITHUB_URL}/issues" target="_blank" rel="noreferrer">Issues</a>
          <a href="${GITHUB_URL}/blob/main/LICENSE" target="_blank" rel="noreferrer">${esc(t.footer.license)}</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>${esc(t.footer.copyright)}</span>
      <span>${esc(t.footer.license)}</span>
    </div>
  </div>
</footer>

<script>
document.querySelectorAll('.faq-q').forEach(function (button) {
  button.addEventListener('click', function () {
    button.parentElement.classList.toggle('open');
  });
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function () {});
  });
}
</script>
</body>
</html>
`
}
