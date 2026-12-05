import type { SiteCopy } from './copy.ts'
import { copyFor, type Locale } from './copy.ts'

const esc = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** The Nexus mark: a central hub connected to four agents, in a neon gradient. */
const BRAND_MARK = `<svg class="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <defs><linearGradient id="nxm" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse"><stop stop-color="#22d3ee"/><stop offset="0.5" stop-color="#818cf8"/><stop offset="1" stop-color="#e879f9"/></linearGradient></defs>
  <rect x="0.5" y="0.5" width="23" height="23" rx="7" fill="#0b0d18" stroke="rgba(255,255,255,0.12)"/>
  <path d="M12 7.5v3M12 13.5v3M7.5 12h3M13.5 12h3" stroke="url(#nxm)" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="12" cy="5.6" r="1.5" fill="#22d3ee"/><circle cx="18.4" cy="12" r="1.5" fill="#818cf8"/><circle cx="12" cy="18.4" r="1.5" fill="#e879f9"/><circle cx="5.6" cy="12" r="1.5" fill="#38bdf8"/>
  <circle cx="12" cy="12" r="3.6" fill="#0b0d18" stroke="url(#nxm)" stroke-width="1.6"/>
  <circle cx="12" cy="12" r="1.4" fill="url(#nxm)"/>
</svg>`

const ICONS: Record<string, string> = {
  worktree: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 11h18"/></svg>`,
  compare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M7 8 3 12l4 4"/><path d="m17 8 4 4-4 4"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M13 15h4"/></svg>`,
  git: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="9" r="2.4"/><path d="M6 8.4v7.2"/><path d="M8.4 6h5.2A2.4 2.4 0 0 1 16 8.4v.2"/></svg>`,
  plugins: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4M15 3v4"/><rect x="6" y="7" width="12" height="6" rx="1.6"/><path d="M12 13v3a4 4 0 0 0 4 4"/></svg>`,
  anywhere: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.4"/><path d="M10.5 5.5h3"/><path d="M10.8 18.5h2.4"/></svg>`
}

const GITHUB_URL = 'https://github.com/justningjx/xueao'
// Installers are published as GitHub Releases. The buttons open the asset URL
// directly; no `download` attribute, because some mobile browsers ignore it
// and then appear to do nothing when the link is tapped.
const RELEASE_BASE = 'https://github.com/justningjx/xueao/releases/download'
const DOWNLOADS = {
  windows: `${RELEASE_BASE}/xueao-v1/orca-windows-setup.exe`,
  macos: `${RELEASE_BASE}/xueao-v1/orca-macos-arm64.dmg`,
  android: `${RELEASE_BASE}/nexus-android-v1/nexus-android-nexus-android-v1.apk`,
  harmony: '/zh/#download'
}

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
<title>${esc(locale === 'zh' ? '灵枢 Nexus — 开源的 AI 编排器' : 'Nexus — The open-source AI orchestrator')}</title>
<meta name="description" content="${esc(t.hero.subtitle)}" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="manifest" href="/manifest.webmanifest" />
<meta name="theme-color" content="#0b0d18" />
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
    <a class="brand" href="${pathPrefix}/">${BRAND_MARK}<span>${esc(locale === 'zh' ? '灵枢' : 'Nexus')}</span></a>
    <div class="nav-links">
      <a href="${pathPrefix}/#agents">${esc(t.nav.agents)}</a>
      <a href="${pathPrefix}/#features">${esc(t.nav.docs)}</a>
      <a href="${pathPrefix}/#download">${esc(t.nav.download)}</a>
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
      <a class="btn btn-primary btn-lg" href="${pathPrefix}/#download">${esc(t.hero.primaryCta)}</a>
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
        <span class="console-title">${esc(locale === 'zh' ? '灵枢 · 中央控制台' : 'Nexus · Central console')}</span>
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

<section class="section download-section" id="download">
  <div class="container">
    <div class="section-head">
      <span class="version-pill">${esc(t.downloads.latest)} · ${esc(t.downloads.version)}</span>
      <h2 class="section-title">${esc(t.downloads.title)}</h2>
      <p class="section-sub">${esc(t.downloads.subtitle)}</p>
    </div>
    <div class="download-grid">
      <div class="download-card">
        <div class="download-icon win">▣</div>
        <h3 class="download-name">${esc(t.downloads.windows.name)}</h3>
        <p class="download-detail">${esc(t.downloads.windows.detail)}</p>
        <a class="btn btn-download" href="${DOWNLOADS.windows}" target="_blank" rel="noopener">${esc(t.downloads.windows.button)}</a>
        <p class="download-note">${esc(t.downloads.windows.note)}</p>
      </div>
      <div class="download-card">
        <div class="download-icon mac">◈</div>
        <h3 class="download-name">${esc(t.downloads.macos.name)}</h3>
        <p class="download-detail">${esc(t.downloads.macos.detail)}</p>
        <a class="btn btn-download" href="${DOWNLOADS.macos}" target="_blank" rel="noopener">${esc(t.downloads.macos.button)}</a>
        <p class="download-note">${esc(t.downloads.macos.note)}</p>
      </div>
      <div class="download-card">
        <div class="download-icon android">◉</div>
        <h3 class="download-name">${esc(t.downloads.android.name)}</h3>
        <p class="download-detail">${esc(t.downloads.android.detail)}</p>
        <a class="btn btn-download" href="${DOWNLOADS.android}" target="_blank" rel="noopener">${esc(t.downloads.android.button)}</a>
        <p class="download-note">${esc(t.downloads.android.note)}</p>
      </div>
      <div class="download-card">
        <div class="download-icon harmony">✦</div>
        <h3 class="download-name">${esc(t.downloads.harmony.name)}</h3>
        <p class="download-detail">${esc(t.downloads.harmony.detail)}</p>
        <a class="btn btn-download" href="${DOWNLOADS.harmony}">${esc(t.downloads.harmony.button)}</a>
        <p class="download-note">${esc(t.downloads.harmony.note)}</p>
      </div>
    </div>
    <p class="checksum-note">${esc(t.downloads.checksum)}</p>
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
      <a class="btn btn-primary btn-lg" href="${pathPrefix}/#download">${esc(t.cta.primary)}</a>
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
        <h3 class="faq-q">${esc(item.question)}</h3>
        <div class="faq-a"><p>${esc(item.answer)}</p></div>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<footer class="footer">
  <div class="container">
    <div class="footer-inner">
      <div class="footer-brand">
        <a class="brand" href="${pathPrefix}/">${BRAND_MARK}<span>${esc(locale === 'zh' ? '灵枢' : 'Nexus')}</span></a>
        <p class="footer-tagline">${esc(t.footer.tagline)}</p>
      </div>
      <div>
        <h4 class="footer-col-title">${esc(t.footer.product)}</h4>
        <div class="footer-links">
          <a href="${pathPrefix}/#agents">${esc(t.nav.agents)}</a>
          <a href="${pathPrefix}/#features">${esc(t.nav.docs)}</a>
          <a href="${pathPrefix}/#download">${esc(t.nav.download)}</a>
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
// Shared-preview hosts gate sub-pages by sharecode. Carry it on every internal
// link so language switching and navigation keep working for a new visitor.
(function () {
  var share = new URLSearchParams(location.search).get('sharecode');
  if (!share) return;
  document.querySelectorAll('a[href^="/"]').forEach(function (link) {
    var url = new URL(link.getAttribute('href'), location.origin);
    url.searchParams.set('sharecode', share);
    link.setAttribute('href', url.pathname + url.search + url.hash);
  });
})();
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
