#!/usr/bin/env node
'use strict'

// Optional read-only layout inspection. Run from a project with Playwright.
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createRequire } = require('node:module')

function parse(argv) {
  const [input, ...args] = argv
  if (!input || input === '--help') {
    console.log('node check-ui.cjs LOCAL_FILE_OR_LOCALHOST_URL [--widths 320,390,768,1440] [--text-scale 2] [--out NEW_DIRECTORY]')
    return null
  }
  let url
  if (/^https?:\/\//i.test(input)) {
    url = new URL(input)
    if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || url.username || url.password)
      throw Error('Use an uncredentialed localhost URL or a trusted local HTML file')
  } else {
    if (!/\.html?$/i.test(input) || !fs.statSync(input).isFile()) throw Error('Expected a local HTML file')
    url = pathToFileURL(path.resolve(input))
  }
  let widths = [320, 390, 768, 1440], out = null, scale = 1
  for (let i = 0; i < args.length; i += 2) {
    if (!args[i + 1]) throw Error('Missing option value')
    if (args[i] === '--out') out = path.resolve(args[i + 1])
    else if (args[i] === '--text-scale') scale = Number(args[i + 1])
    else if (args[i] === '--widths') widths = [...new Set(args[i + 1].split(',').map(Number))]
    else throw Error('Unknown option ' + args[i])
  }
  if (widths.length > 12 || widths.some(w => !Number.isInteger(w) || w < 240 || w > 3840))
    throw Error('Choose up to 12 integer widths between 240 and 3840')
  if (!Number.isFinite(scale) || scale < 1 || scale > 3) throw Error('Choose a root text multiplier from 1 to 3')
  if (out && fs.existsSync(out)) throw Error('Choose a new directory for captures')
  return { url: url.href, widths, out, scale }
}

// Runs in the inspected page. Avoid copying customer text, ids or field values into the report.
function inspect() {
  const root = document.documentElement
  const report = { width: innerWidth, horizontalOverflow: Math.max(0, root.scrollWidth-root.clientWidth),
    findings: [], styles: {}, textSamples: 0, contrastChecks: 0 }
  const styles = { fontFamily:new Set(), fontSize:new Set(), borderRadius:new Set() }
  function locate(el) {
    const parts = []
    for (let n=el; n && n !== document.body; n=n.parentElement) {
      const i = Array.prototype.indexOf.call(n.parentElement.children, n)
      parts.unshift(n.localName + ':nth-child(' + (i+1) + ')')
    }
    return ['body', ...parts].join(' > ')
  }
  const flag = (el, issue, detail) => report.findings.push({issue, element:locate(el), detail})
  function rgb(value) {
    const match = /^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/.exec(value)
    return match && match.slice(1).map(Number)
  }
  function luminance(channels) {
    const [r,g,b] = channels.map(c=>c/255).map(v=>v<=0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4)
    return .2126*r + .7152*g + .0722*b
  }
  function backdrop(el) {
    let color = null
    for (let p=el; p; p=p.parentElement) {
      const css = getComputedStyle(p)
      if (css.opacity !== '1' || css.filter !== 'none' || css.mixBlendMode !== 'normal') return null
      if (color) continue
      if (css.backgroundImage !== 'none') return null
      if (css.backgroundColor === 'rgba(0, 0, 0, 0)') continue
      color = rgb(css.backgroundColor)
      if (!color) return null
    }
    return color
  }
  function hasLabel(el) {
    const attr = name => (el.getAttribute(name) || '').trim()
    const ids = attr('aria-labelledby').split(/\s+/)
    return attr('aria-label') || attr('title') || attr('alt') ||
      ids.some(id=>id && document.getElementById(id)?.textContent.trim()) ||
      Array.from(el.labels || []).some(label=>label.textContent.trim()) ||
      (el.matches('button,a,summary,[role="button"],[role="link"]') &&
        (el.innerText?.trim() || el.querySelector('img[alt]:not([alt=""])'))) ||
      (el.matches('input[type="submit"],input[type="button"],input[type="reset"]') && attr('value'))
  }
  for (const el of [document.body, ...document.body.querySelectorAll('*')]) {
    const rect = el.getBoundingClientRect(), css = getComputedStyle(el)
    if (!rect.width || !rect.height || css.visibility !== 'visible' || el.closest('[hidden],[inert]')) continue
    const interactive = el.matches('a[href],button,input:not([type="hidden"]),textarea,select,summary,[role="button"],[role="link"],[role="switch"],[role="checkbox"]')
    if (interactive && !el.matches(':disabled')) {
      if (!hasLabel(el)) flag(el, 'check-name', 'No obvious accessible name')
      if (rect.width < 24 || rect.height < 24)
        flag(el, 'check-target', {width: +rect.width.toFixed(2), height: +rect.height.toFixed(2)})
    }
    if (report.horizontalOverflow && (rect.left < -1 || rect.right > root.clientWidth+1))
      flag(el, 'check-overflow', 'Outside viewport. Check wrapping or intentional local scrolling.')
    if (css.borderRadius !== '0px') styles.borderRadius.add(css.borderRadius)
    if (!Array.from(el.childNodes).some(n=>n.nodeType===3 && n.nodeValue.trim())) continue
    if (el.clientWidth > 6 && rect.height > 4 && el.scrollWidth > el.clientWidth + 1)
      flag(el, 'check-text-fit', 'Content exceeds its box. Check clipping and intentional truncation.')
    styles.fontSize.add(css.fontSize)
    styles.fontFamily.add(css.fontFamily)
    report.textSamples++
    const fg=rgb(css.color), bg=backdrop(el)
    if (!fg || !bg || el.matches(':disabled')) continue
    report.contrastChecks++
    const a=luminance(fg), b=luminance(bg)
    const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
    const size=parseFloat(css.fontSize)
    const goal=size>=24 || (size>=56/3 && parseInt(css.fontWeight,10)>=700) ? 3 : 4.5
    if (ratio<goal) flag(el, 'check-text-contrast', {ratio:Math.floor(ratio*100)/100, goal})
  }
  for (const [k,v] of Object.entries(styles)) report.styles[k]=v.size
  report.findingCount = report.findings.length
  report.findings = report.findings.slice(0, 60)
  return report
}

async function main() {
  const opts = parse(process.argv.slice(2))
  if (!opts) return
  const fromProject = createRequire(path.join(process.cwd(), 'package.json'))
  let chromium
  try { chromium = fromProject('playwright').chromium }
  catch {
    try { chromium = fromProject('@playwright/test').chromium }
    catch { throw Error('Run from a project with playwright or @playwright/test installed') }
  }
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined})
  const reports = []
  try {
    if (opts.out) fs.mkdirSync(opts.out)
    for (const width of opts.widths) {
      const context = await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'})
      const page = await context.newPage()
      let pageErrors = 0
      page.on('pageerror',()=>pageErrors++)
      const response = await page.goto(opts.url,{waitUntil:'load',timeout:20000})
      if (response && !response.ok()) throw Error('Local page returned HTTP ' + response.status())
      if (opts.scale !== 1) await page.evaluate(factor=>{
        const root = document.documentElement
        const base = parseFloat(getComputedStyle(root).fontSize)
        root.style.setProperty('font-size', base * factor + 'px', 'important')
      },opts.scale)
      await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,2000))]))
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))))
      const report = await page.evaluate(inspect)
      if (opts.out) await page.screenshot({path:path.join(opts.out,width+'.png'),fullPage:true,animations:'disabled'})
      reports.push({...report,rootTextScale:opts.scale,pageErrors})
      await context.close()
    }
  } finally { await browser.close() }
  console.log(JSON.stringify({note:'Review candidates only. Inspect the rendered states and keyboard flow.',reports},null,2))
}

main().catch(error=>{console.error(error.message);process.exitCode=1})
