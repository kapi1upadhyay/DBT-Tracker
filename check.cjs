const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const { services, slugs } = require('./services.js')
const info = require('./info.cjs')
const { featured, related } = require('./discovery.cjs')

const base = 'https://dbttrackerindia.pages.dev'
const errors = []
const fail = msg => errors.push(msg)

// 1. JS syntax checks
for (const file of ['app.js', 'saved.js', 'share.js', 'services.js', 'build.cjs', 'discovery.cjs', 'info.cjs']) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' })
  } catch (err) {
    fail(`Syntax error in ${file}: ${err.stderr?.toString() || err.message}`)
  }
}

// 2. Slug uniqueness & cross-reference checks
if (new Set(slugs).size !== slugs.length) {
  fail('Duplicate slugs detected in services.js')
}
if (services.length !== slugs.length) {
  fail(`services.length (${services.length}) !== slugs.length (${slugs.length})`)
}
for (const slug of featured) {
  if (!slugs.includes(slug)) fail(`featured slug missing from services.js: ${slug}`)
}
for (const slug of slugs) {
  for (const rel of related(slug)) {
    if (!slugs.includes(rel)) fail(`related slug missing for ${slug}: ${rel}`)
  }
}

// Check slug references used in app.js
const appSrc = fs.readFileSync('app.js', 'utf8')
for (const match of appSrc.matchAll(/\bidx\('([^']+)'\)|openGuide\('([^']+)'\)/g)) {
  const ref = match[1] || match[2]
  if (!slugs.includes(ref)) fail(`app.js references unknown slug: ${ref}`)
}

// 3. Generated EN/HI pages, hreflang, canonical, metadata & internal links
const expectedPages = ['/']
const checkHtmlFile = (relPath, expectedUrl, lang, requireHreflang = true) => {
  if (!fs.existsSync(relPath)) {
    fail(`Missing generated file: ${relPath}`)
    return
  }
  const html = fs.readFileSync(relPath, 'utf8')
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${relPath}: missing or empty <title>`)
  if (!/<meta name="description" content="[^"]+">/.test(html)) fail(`${relPath}: missing or empty meta description`)
  if (!html.includes(`<link rel="canonical" href="${expectedUrl}">`)) fail(`${relPath}: canonical URL mismatch`)
  if (!html.includes(`<html lang="${lang}">`)) fail(`${relPath}: html lang mismatch`)

  if (requireHreflang) {
    for (const l of ['en', 'hi']) {
      if (!html.includes(`hreflang="${l}"`)) fail(`${relPath}: missing hreflang="${l}"`)
    }
  }

  // Ensure internal root-relative hrefs resolve to an existing file
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const target = m[1]
    const disk = target === '/'
      ? 'index.html'
      : path.join('.', target, target.endsWith('/') ? 'index.html' : '')
    if (!fs.existsSync(disk)) fail(`${relPath}: broken internal link ${target}`)
  }
}

checkHtmlFile('index.html', `${base}/`, 'en', false)
const indexHtml = fs.readFileSync('index.html', 'utf8')
for (const tag of ['og:type', 'og:site_name', 'og:locale', 'twitter:card']) {
  if (!indexHtml.includes(`"${tag}"`)) fail(`index.html: missing ${tag} meta tag`)
}

const infoKeys = Object.keys(info)
for (const lang of ['en', 'hi']) {
  for (const key of infoKeys) {
    const urlPath = `/${lang}/${key}/`
    expectedPages.push(urlPath)
    checkHtmlFile(`${lang}/${key}/index.html`, `${base}${urlPath}`, lang)
  }
  for (const slug of slugs) {
    const urlPath = `/${lang}/${slug}/`
    expectedPages.push(urlPath)
    checkHtmlFile(`${lang}/${slug}/index.html`, `${base}${urlPath}`, lang)
  }
}

// 4. Verify English Aadhaar seeding page does not point to Hindi UIDAI FAQ
const enSeeding = fs.readFileSync('en/aadhaar-bank-seeding/index.html', 'utf8')
if (enSeeding.includes('uidai.gov.in/hi/')) {
  fail('en/aadhaar-bank-seeding/index.html links to Hindi UIDAI URL')
}

// 5. Verify sitemap.xml contains every expected URL
const sitemap = fs.readFileSync('sitemap.xml', 'utf8')
for (const urlPath of expectedPages) {
  const full = `${base}${urlPath}`
  if (!sitemap.includes(`<loc>${full}</loc>`)) {
    fail(`sitemap.xml missing URL: ${full}`)
  }
}
if (!sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) {
  fail('sitemap.xml missing xhtml namespace for hreflang alternates')
}

if (errors.length) {
  console.error(`Check failed with ${errors.length} issue(s):`)
  for (const err of errors) console.error(' - ' + err)
  process.exit(1)
}
console.log(`All checks passed (${expectedPages.length} pages, ${slugs.length} guides × 2 languages).`)
