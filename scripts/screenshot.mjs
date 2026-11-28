/**
 * 生成 README 用的演示截图（使用本机 Chrome，不下载 Playwright 浏览器）。
 * 用法：pnpm dev 之后执行 node scripts/screenshot.mjs [url]
 */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const url = process.argv[2] ?? 'http://localhost:5173/'
const outDir = resolve('docs')
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: process.env.HEADLESS === '1',
  args: ['--hide-scrollbars', '--window-size=1600,1000'],
})

const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 })
const errors = []
page.on('pageerror', (error) => errors.push(error.message))

await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 })
await page.waitForTimeout(1500)

// 关掉自动旋转，保证截图角度稳定
await page.locator('.panel-globe .ghost-btn').click()
await page.waitForTimeout(2200)
await page.screenshot({ path: `${outDir}/dashboard.png` })

// 聚焦节点
await page.keyboard.press('Control+K')
await page.waitForTimeout(250)
await page.keyboard.type('上海')
await page.keyboard.press('Enter')
await page.waitForTimeout(1400)
await page.screenshot({ path: `${outDir}/focus.png` })

// 命令面板
await page.keyboard.press('Control+K')
await page.waitForTimeout(400)
await page.screenshot({ path: `${outDir}/palette.png` })
await page.keyboard.press('Escape')
await page.waitForTimeout(300)

// 移动端
await page.setViewportSize({ width: 430, height: 932 })
await page.waitForTimeout(1200)
await page.screenshot({ path: `${outDir}/mobile.png`, fullPage: true })

console.log(errors.length ? `console errors:\n${errors.join('\n')}` : 'no runtime errors')
await browser.close()
