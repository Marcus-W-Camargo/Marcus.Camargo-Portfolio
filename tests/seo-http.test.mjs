import assert from 'node:assert/strict'
import { test } from 'node:test'

const origin = 'https://marcuscamargo-portfolio.com.br'
const base = process.env.SEO_BASE_URL ?? 'http://127.0.0.1:8787'

async function getHtml(path) {
  const response = await fetch(new URL(path, base))
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type') ?? '', /text\/html/)
  assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /noindex/i)
  return response.text()
}

function expectMeta(html, { robots, canonical, title }) {
  assert.deepEqual([...html.matchAll(/<meta name="robots" content="([^"]+)"/g)].map((match) => match[1]), [robots])
  assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((match) => match[1]), [origin + canonical])
  assert.ok(html.includes(`<meta property="og:url" content="${origin + canonical}"`))
  if (title) assert.ok(html.includes(`<title>${title}</title>`), `Expected title: ${title}`)
}

test('sitemap points only to URLs with indexable initial HTML and their own canonical', async () => {
  const response = await fetch(new URL('/sitemap.xml', base))
  assert.equal(response.status, 200)
  const xml = await response.text()
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]))
  for (const path of ['/projetos', '/servicos', '/sobre']) {
    assert.ok(urls.some((url) => url.pathname === path), `Missing sitemap entry: ${path}`)
  }
  for (const url of urls) {
    assert.equal(url.origin, origin)
    expectMeta(await getHtml(url.pathname), { robots: 'index, follow', canonical: url.pathname })
  }
})

const publicCases = ['letreiro', 'liste-e-compre', 'liste-e-compre-app', 'spaco-liss', 'mexe-pilates']
for (const slug of publicCases) {
  test(`published case ${slug} is indexable in its initial response`, async () => {
    const path = `/projetos/${slug}`
    const html = await getHtml(path)
    expectMeta(html, { robots: 'index, follow', canonical: path })
    assert.match(html, /<title>.+ \| Projetos de Marcus Camargo<\/title>/)
  })
}

test('query strings and trailing slashes do not leak into the canonical URL', async () => {
  expectMeta(await getHtml('/servicos/?origem=teste'), {
    robots: 'index, follow',
    canonical: '/servicos',
    title: 'Serviços | Marcus Camargo',
  })
})

test('unreleased and unknown pages are not indexable', async () => {
  for (const path of ['/projetos/es-tudo-interativo', '/projetos/inexistente', '/projetos/%E0%A4%A', '/pagina-inexistente']) {
    const canonical = path === '/projetos/es-tudo-interativo' ? path : '/'
    expectMeta(await getHtml(path), { robots: 'noindex, nofollow', canonical })
  }
})
