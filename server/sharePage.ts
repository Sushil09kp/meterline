import { PRICES_CHECKED_ON } from '../shared/models.js'
import { explainChoice, savingsStatus } from '../shared/report.js'
import { prepareLine, summarize, type SavedLine } from '../shared/summary.js'

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const number = new Intl.NumberFormat('en-US')

// Everything we print goes through this, so text can never turn into HTML.
export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

const STYLES = `
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #f8fafc; color: #0f172a; font: 16px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 32px 16px 48px; }
  .brand { color: #1d4ed8; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; font-size: 14px; margin: 0; }
  h1 { font-size: 20px; margin: 8px 0 0; font-weight: 600; }
  .hero { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 28px 24px; margin-top: 20px; }
  .big { font-size: clamp(40px, 12vw, 64px); font-weight: 800; color: #15803d; line-height: 1.1; margin: 6px 0; }
  .muted { color: #475569; font-size: 14px; margin: 0; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-top: 20px; }
  .tile { background: #f1f5f9; border-radius: 12px; padding: 12px 14px; }
  .tile b { display: block; font-size: 20px; }
  h2 { font-size: 18px; margin: 32px 0 12px; }
  .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px 18px; margin-bottom: 12px; }
  .card p { margin: 6px 0 0; }
  .cta { display: inline-block; margin-top: 28px; background: #1d4ed8; color: #fff; text-decoration: none; font-weight: 600; padding: 12px 20px; border-radius: 10px; }
  .cta:focus-visible { outline: 3px solid #93c5fd; outline-offset: 2px; }
  footer { margin-top: 32px; }
`

function page(title: string, description: string, body: string, extraHead = ''): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
${extraHead}
<style>${STYLES}</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>`
}

export function renderNotFound(): string {
  return page(
    'Report not found - Meterline',
    'This report does not exist.',
    `<p class="brand">Meterline</p>
<h1>We could not find that report</h1>
<p class="muted">The link may be mistyped.</p>
<a class="cta" href="/">Calculate your own savings</a>`,
    '<meta name="robots" content="noindex">',
  )
}

export function renderSharePage(lines: SavedLine[], origin: string, id: string): string {
  const summary = summarize(lines)
  const monthly = money.format(summary.monthlySavings)
  const yearly = money.format(summary.yearlySavings)
  const status = savingsStatus(summary.monthlySavings)

  const headline =
    status === 'efficient'
      ? 'This setup is already efficient'
      : 'Potential savings on LLM API costs'

  const title = `${monthly}/month in potential LLM savings - Meterline`
  const description =
    status === 'efficient'
      ? 'This LLM setup is already efficient. Check your own with Meterline.'
      : `One team could save about ${monthly} a month (${yearly} a year) on LLM API costs. Estimate by Meterline.`

  const url = `${origin}/r/${id}`
  const head = [
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Meterline">',
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${escapeHtml(url)}">`,
    '<meta name="twitter:card" content="summary">',
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
  ].join('\n')

  const workloads = lines
    .map((line, index) => {
      const { current } = prepareLine(line)
      const result = summary.results[index]
      const saving = result.currentCost - result.finalCost

      return `<div class="card">
<strong>Workload ${index + 1}: ${escapeHtml(current.name)}</strong>
<p class="muted">${number.format(line.requestsPerMonth)} requests a month, ${number.format(line.inputTokens)} input and ${number.format(line.outputTokens)} output tokens each</p>
<p>${escapeHtml(explainChoice(current, result))}</p>
<p class="muted">${money.format(result.currentCost)} a month now, ${money.format(result.finalCost)} after. Saves ${money.format(saving)}.</p>
</div>`
    })
    .join('\n')

  const lever = (label: string, value: number) =>
    value > 0 ? `<div class="tile">${escapeHtml(label)}<b>${money.format(value)}</b></div>` : ''

  const levers = [
    lever('Model switch', summary.levers.modelSwitch),
    lever('Smart routing', summary.levers.routing),
    lever('Caching', summary.levers.caching),
    lever('Batch processing', summary.levers.batch),
    lever('Meterline discount (20%)', summary.levers.discount),
  ].join('')

  const body = `<p class="brand">Meterline</p>
<h1>${escapeHtml(headline)}</h1>
<section class="hero">
<p class="muted">Estimated monthly savings</p>
<p class="big">${monthly}</p>
<p class="muted">About ${yearly} a year, from ${money.format(summary.currentMonthlyCost)} down to ${money.format(summary.optimizedMonthlyCost)} a month.</p>
<div class="grid">${levers}</div>
</section>
<h2>Workloads</h2>
${workloads}
<a class="cta" href="/">Calculate your own savings</a>
<footer>
<p class="muted">An estimate from list prices checked on ${escapeHtml(PRICES_CHECKED_ON)} and the assumptions in our docs. It is not a quote. Email and company details are never shown on this page.</p>
</footer>`

  return page(title, description, body, head)
}
