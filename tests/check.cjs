'use strict'
// Run from the repository root with Node.js and Playwright installed.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { execFileSync } = require('node:child_process')
const { chromium } = require('playwright')
const skill = path.resolve('skills/tribble-ui')
const demo = path.resolve('examples/departures.html')
const audit = path.join(skill,'scripts/check-ui.cjs')
const widths = [320,390,640,641,768,840,841,1024,1440]
const read = f=>fs.readFileSync(f,'utf8')

function sources(){
  const instructions = read(path.join(skill,'SKILL.md'))
  assert.match(instructions,/^---\nname: tribble-ui\ndescription: .+\n---/)
  const guides = fs.readdirSync(path.join(skill,'references'))
  for (const file of guides) assert.ok(instructions.includes('references/'+file))
  const pages = ['README.md','tests/README.md','examples/prompts.md',path.join(skill,'SKILL.md'),
    ...guides.map(name=>path.join(skill,'references',name))]
  for (const file of pages) {
    for (const [,url] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
      if (!/^(https:\/\/|#)/.test(url)) assert.ok(fs.existsSync(path.resolve(path.dirname(file),url)),url)
    }
  }
  console.log('Verified skill metadata, guides and local links')
}

function run(script,...args) {
  return JSON.parse(execFileSync(process.execPath,[audit,script,...args],{encoding:'utf8'})).reports
}

function checker(){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'tribble-test-'))
  try{
    const fixture=path.join(temp,'broken.html'),captured=path.join(temp,'shots')
    fs.writeFileSync(fixture,'<!doctype html><body style="background:white"><p style="width:700px;color:#ccc">Faint</p><button style="width:12px;height:12px;padding:0"></button><div style="width:20px;white-space:nowrap;overflow:hidden">Clipped label</div>')
    const [report]=run(fixture,'--widths','320','--out',captured)
    assert.ok(report.horizontalOverflow>0)
    const flags=report.findings.map(f=>f.issue)
    for (const name of ['check-name','check-target','check-text-contrast','check-text-fit','check-overflow'])
      assert.ok(flags.includes(name),name)
    assert.ok(fs.statSync(path.join(captured,'320.png')).size>0)
    assert.throws(()=>execFileSync(process.execPath,[audit,fixture,'--out',captured],{stdio:'pipe'}))
    assert.throws(()=>execFileSync(process.execPath,[audit,fixture,'--text-scale','0'],{stdio:'pipe'}))
    for (const factor of ['1','2']) {
      const results=run(demo,'--widths',widths.join(','),'--text-scale',factor)
      assert.equal(results.length,widths.length)
      for (const result of results) {
        assert.equal(result.pageErrors,0)
        assert.equal(result.horizontalOverflow,0)
        assert.equal(result.findingCount,0,JSON.stringify(result.findings))
        assert.ok(result.contrastChecks>0)
      }
    }
  }finally{fs.rmSync(temp,{recursive:true,force:true})}
  console.log('Verified checker against intentional defects and both text scales')
}

async function flows(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
  try{
    const p=await browser.newPage({reducedMotion:'reduce'})
    p.setDefaultTimeout(5000)
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('request',r=>{if(r.url().startsWith('http'))errors.push('Unexpected request')})
    for(const width of [320,390,840,841,1280]){
      await p.setViewportSize({width,height:820})
      await p.goto(pathToFileURL(demo).href)
      assert.equal(await p.locator('.service').count(),8)
      await p.click('#saved')
      assert.equal(await p.innerText('#empty-title'),'No saved trains yet')
      await p.click('#reset')
      await p.fill('#query','no such place')
      assert.equal(await p.innerText('#empty-title'),'No matching trains')
      await p.click('#reset')
      assert.ok(await p.locator('#query').evaluate(el=>el===document.activeElement))
      await p.fill('#query','Riverside')
      assert.equal(await p.locator('.service').count(),1)
      await p.focus('#service-2')
      await p.keyboard.press('Enter')
      assert.equal(await p.innerText('#detail-title'),'To Kingsbridge')
      assert.equal(await p.locator('.route time').last().innerText(),'12:01')
      await p.keyboard.press('Tab')
      assert.ok(await p.locator('#save').evaluate(el=>el===document.activeElement))
      await p.keyboard.press('Space')
      assert.equal(await p.getAttribute('#save','aria-pressed'),'true')
      await p.click('#before')
      assert.equal(await p.inputValue('#query'),'Riverside')
      assert.equal(await p.getAttribute('#save','aria-pressed'),'true')
      await p.click('#after')
      await p.fill('#query','')
      await p.click('#saved')
      assert.equal(await p.locator('.service').count(),1)
      if(width<=840){
        await p.click('#collapse')
        assert.ok(await p.locator('#service-2').evaluate(el=>el===document.activeElement))
        await p.click('#service-2')
      }
      await p.click('#save')
      assert.equal(await p.innerText('#empty-title'),'No saved trains yet')
      assert.ok(await p.locator('#saved').evaluate(el=>el===document.activeElement))
    }
    await p.click('#all')
    await p.click('#service-3')
    for (const width of [390,1280]) {
      await p.setViewportSize({width,height:800})
      await p.waitForSelector(width<840?'#trains #detail':'#selection #detail')
      assert.equal(await p.innerText('#detail-title'),'To Lakewood Central')
    }
    assert.deepEqual(errors,[])
    console.log('Verified filter, keyboard, detail, session saves, recovery and responsive transitions')
  }finally{await browser.close()}
}

async function main(){sources();checker();await flows()}
main().catch(e=>{console.error(e);process.exitCode=1})
