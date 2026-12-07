import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const dir = new URL('./', import.meta.url)
const colors = {
  ink: '#17172b',
  indigo: '#4f46d9',
  lavender: '#c4b5fd',
  mint: '#99e2ca',
  peach: '#ffd2b8',
  pearl: '#f8f7fc',
}
const text = (x, y, value, size = 20, fill = colors.ink, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${value}</text>`
const rect = (x, y, w, h, fill, rx = 20) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`
async function svg(name, width, height, title, description, body) {
  await writeFile(
    new URL(name, dir),
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">${description}</desc><g font-family="Arial, Helvetica, sans-serif">${body}</g></svg>\n`,
  )
}
await svg(
  'hero.svg',
  1200,
  660,
  'Portfolio 2.1 — Saswataduity Bhuin',
  'Data becomes intelligence. Computer Science × Finance. Data Science, Machine Learning and Software Engineering.',
  `
${rect(0, 0, 1200, 660, colors.ink, 28)}
<defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity=".06"/></pattern></defs><rect width="1200" height="660" fill="url(#grid)" rx="28"/>
${text(56, 65, 'SASWATADUITY BHUIN', 22, colors.pearl, 'letter-spacing="4"')}${text(56, 106, 'COMPUTER SCIENCE × FINANCE', 17, colors.mint, 'letter-spacing="2"')}
${rect(944, 36, 210, 42, colors.lavender, 21)}${text(974, 64, 'PORTFOLIO 2.1', 18, colors.ink, 'font-weight="700"')}
${text(50, 240, 'Data becomes', 86, colors.pearl, 'font-weight="700" letter-spacing="-5"')}${text(50, 334, 'intelligence.', 96, colors.lavender, 'font-weight="700" letter-spacing="-5"')}
${text(56, 412, 'Curiosity in the question.', 26, colors.pearl)}${text(56, 450, 'Engineering in the answer.', 26, colors.pearl)}
<g transform="translate(830 180)"><circle cx="140" cy="140" r="135" fill="none" stroke="#c4b5fd" stroke-width="2"/><circle cx="140" cy="140" r="93" fill="none" stroke="#c4b5fd" stroke-opacity=".5" stroke-dasharray="5 9"/><path d="M5 210L70 145L140 170L210 65L280 25" fill="none" stroke="#99e2ca" stroke-width="7" stroke-linejoin="round"/>${[
    [5, 210],
    [70, 145],
    [140, 170],
    [210, 65],
    [280, 25],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#ffd2b8"/>`)
    .join(
      '',
    )}<rect x="105" y="105" width="70" height="70" rx="16" fill="#4f46d9" transform="rotate(-12 140 140)"/>${text(121, 150, '∑', 37, colors.pearl)}<circle cx="275" cy="270" r="26" fill="#ffd2b8"/></g>
<path d="M56 520H1144" stroke="#ffffff" stroke-opacity=".2"/>
${text(56, 566, 'Data Science · Machine Learning', 24, colors.pearl)}${text(56, 606, 'Software Engineering · Financial Analytics', 24, colors.pearl)}${text(952, 594, 'BUILD / EXPLAIN', 16, colors.mint, 'letter-spacing="2"')}`,
)
await svg(
  'fraud-results.svg',
  1200,
  560,
  'Fraud Risk Intelligence: repository-reported held-out results',
  'Of 75 fraud cases, 53 detected and 22 missed. Precision 89.83 percent, recall 70.67 percent, average precision 0.7917. Research artifact, not independently reproduced.',
  `
${rect(0, 0, 1200, 560, colors.pearl)}${text(40, 48, '01 / RESEARCH, WITH CONTEXT', 18, colors.indigo, 'letter-spacing="3"')}${text(40, 108, 'Rare events. Visible tradeoffs.', 46, colors.ink, 'font-weight="700" letter-spacing="-2"')}
${text(40, 158, '56,962 transactions · 75 fraud cases · threshold 0.390', 23)}
${Array.from({ length: 75 }, (_, i) => rect(40 + (i % 25) * 29, 208 + Math.floor(i / 25) * 29, 21, 21, i < 53 ? colors.indigo : colors.peach, 5)).join('')}
${text(40, 330, '53 detected', 24, colors.indigo, 'font-weight="700"')}${text(270, 330, '22 missed', 24)}${text(40, 370, 'Each square represents one actual fraud case.', 18)}
${rect(820, 190, 340, 200, colors.ink)}${text(848, 238, 'PRECISION', 17, colors.mint, 'letter-spacing="2"')}${text(848, 310, '89.83%', 66, colors.pearl, 'font-weight="700"')}${text(848, 358, '6 false positives', 22, colors.lavender)}
${text(40, 438, 'RECALL  70.67%', 24)}${text(370, 438, 'PR-AUC  0.7917', 24)}${text(740, 438, 'ROC-AUC  0.9662', 24)}
<path d="M40 470H1160" stroke="#d8d5e8"/>${text(40, 509, 'Repository-reported held-out research. Not independently reproduced.', 21)}${text(40, 540, 'Short observation window; 75 positives. No production banking performance claim.', 18)}`,
)
await svg(
  'lab.svg',
  1200,
  420,
  'The Lab: two experiments, transparent mathematics',
  'Conceptual illustration of a confusion matrix and a two-asset risk-return curve. Editable experiments run locally in the browser.',
  `
${rect(0, 0, 1200, 420, colors.ink)}${text(40, 48, '02 / THINK WITH THE INPUTS', 18, colors.mint, 'letter-spacing="3"')}
${rect(40, 78, 540, 245, colors.lavender)}${text(65, 120, 'Classification', 36, colors.ink, 'font-weight="700"')}${text(65, 154, 'A decision has four possible outcomes.', 20)}
${[
  ['TP', 65, 180, colors.mint],
  ['FN', 155, 180, colors.peach],
  ['FP', 65, 240, colors.peach],
  ['TN', 155, 240, colors.mint],
]
  .map(
    ([t, x, y, c]) => rect(x, y, 80, 50, c, 10) + text(x + 24, y + 33, t, 22),
  )
  .join(
    '',
  )}${text(280, 215, 'Precision ≠ recall.', 24)}${text(280, 260, 'Inspect the tradeoff.', 20)}
${rect(600, 78, 560, 245, colors.peach)}${text(625, 120, 'Risk &amp; return', 36, colors.ink, 'font-weight="700"')}${text(625, 154, 'Two assets. One covariance term.', 20)}<path d="M640 190V290H1105M690 265Q800 190 1080 205" stroke="#4f46d9" stroke-width="4" fill="none"/><circle cx="820" cy="216" r="8" fill="#4f46d9"/>${text(860, 278, 'σ portfolio', 20)}
${text(40, 373, 'ILLUSTRATION / Editable inputs · Explicit assumptions · Tested formulas', 22, colors.pearl)}`,
)
await svg(
  'quality.svg',
  1200,
  460,
  'Measured locally: Lighthouse and regression results',
  'Mobile Lighthouse 99 performance, 100 accessibility, best practices and SEO. Desktop all 100. Mobile LCP 2.2 seconds, CLS zero, TBT 40 milliseconds. 108 route checks.',
  `
${rect(0, 0, 1200, 460, colors.pearl)}${text(40, 49, '03 / MEASURED, NOT ASSUMED', 18, colors.indigo, 'letter-spacing="3"')}
${['Performance', 'Accessibility', 'Best Practices', 'SEO']
  .map((label, i) => {
    const x = 140 + i * 300
    return (
      `<circle cx="${x}" cy="151" r="63" fill="${colors.ink}"/><circle cx="${x}" cy="151" r="69" fill="none" stroke="${i ? colors.mint : colors.lavender}" stroke-width="7"/>` +
      text(
        x,
        166,
        i ? '100' : '99',
        45,
        colors.pearl,
        'text-anchor="middle" font-weight="700"',
      ) +
      text(x, 255, label, 23, colors.ink, 'text-anchor="middle"')
    )
  })
  .join('')}
${text(40, 315, 'MOBILE   LCP 2.2 s  /  CLS 0  /  TBT 40 ms', 24)}${text(40, 357, 'DESKTOP   100 in all four categories', 24)}${text(40, 407, '108 responsive route checks · 0 dependency vulnerabilities at audit time', 21)}${text(40, 441, 'Local synthetic homepage measurements. Lighthouse 13.7.0. Not live production guarantees.', 17)}`,
)
await svg(
  'divider.svg',
  1200,
  28,
  'Section divider',
  '',
  `<path d="M0 14H510M690 14H1200" stroke="#8c83ba" stroke-opacity=".45"/><circle cx="570" cy="14" r="7" fill="#c4b5fd"/><rect x="593" y="7" width="14" height="14" rx="3" fill="#99e2ca"/><path d="M630 5L639 14L630 23L621 14Z" fill="#ffd2b8"/>`,
)

const captures = [
  ['home-light', 'home-1440-light.png'],
  ['home-dark', 'home-1440-dark.png'],
  ['home-mobile', 'home-390-light.png'],
  ['featured-results', 'v2-1-featured-results-1440-light.png'],
  ['projects', 'v2-1-projects-1440-light.png'],
  ['fraud-case-study', 'v2-1-fraud-case-study-1440-light.png'],
  ['classification', 'v2-1-lab-classification-1440-light.png'],
  ['finance', 'v2-1-lab-finance-1440-light.png'],
]
for (const [name, source] of captures) {
  const mobile = name === 'home-mobile'
  const image = sharp(`tests/artifacts/${source}`)
  const { width: sw, height: sh } = await image.metadata()
  const w = Math.min(sw, 1280),
    h = Math.round((sh * w) / sw),
    pad = mobile ? 14 : 16,
    top = mobile ? 38 : 44
  const pixels = await image.resize(w, h).toBuffer()
  const width = w + pad * 2,
    height = h + top + pad
  const frame = `<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${mobile ? 28 : 18}" fill="#17172b"/>${[0, 1, 2].map((i) => `<circle cx="${pad + 9 + i * 16}" cy="22" r="4" fill="${['#ffd2b8', '#99e2ca', '#c4b5fd'][i]}"/>`).join('')}</svg>`
  await sharp(Buffer.from(frame))
    .composite([{ input: pixels, left: pad, top }])
    .webp({ quality: 86, effort: 6 })
    .toFile(new URL(`screenshots/${name}.webp`, dir).pathname)
}
console.log('Created five original SVGs and eight framed WebP captures.')
