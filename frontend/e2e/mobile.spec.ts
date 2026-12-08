import { test, expect, shotName } from './fixtures'
import { captureScreenshot } from './screenshot.js' // symlink

// スマホ縦持ち（iPhone 13相当）での表示崩れを検知する（issue #444）。
test('待機画面で横スクロールが発生しない', async ({ page }, testInfo) => {
  await page.goto('/shock-lab/')
  await expect(page.getByRole('button', { name: '開始' })).toBeVisible()

  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }))
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth)

  await captureScreenshot(page, testInfo, shotName(testInfo, 'mobile-initial-view'), 'スマホ縦持ち: 起動直後')
})

test('縦持ちで再生すると、フルスクリーンにせず、その場で再生する（issue #666）', async ({ page }, testInfo) => {
  await page.goto('/shock-lab/')
  await page.getByRole('button', { name: '開始' }).click()
  const canvas = page.getByTestId('vehicle-canvas')
  await expect(page.getByRole('button', { name: '一時停止' })).toBeVisible()
  await expect(page.getByText(/タイム:/)).toBeVisible()

  // フルスクリーン用の✕は出さない。canvasは、画面幅に収まり、回転しない。
  await expect(page.getByRole('button', { name: 'フルスクリーンを閉じる' })).toBeHidden()
  const viewport = page.viewportSize()!
  const box = (await canvas.boundingBox())!
  expect(box.width).toBeLessThanOrEqual(viewport.width)
  expect(box.height).toBeLessThan(box.width)
  expect(await canvas.evaluate((el) => getComputedStyle(el.parentElement!).position)).not.toBe('fixed')

  await captureScreenshot(page, testInfo, shotName(testInfo, 'mobile-simulation-running'), 'スマホ縦持ち: 走行中')
})

test('再生中に画面を横にすると、フルスクリーンになり、縦へ戻すと元に戻る（issue #666）', async ({ page }) => {
  await page.goto('/shock-lab/')
  await page.getByRole('button', { name: '開始' }).click()
  const canvas = page.getByTestId('vehicle-canvas')
  await expect(page.getByRole('button', { name: '一時停止' })).toBeVisible()

  const portrait = page.viewportSize()!
  await page.setViewportSize({ width: portrait.height, height: portrait.width })
  await expect(page.getByRole('button', { name: 'フルスクリーンを閉じる' })).toBeVisible()
  await expect
    .poll(() => canvas.evaluate((el) => getComputedStyle(el.parentElement!).position))
    .toBe('fixed')
  await expect
    .poll(async () => {
      const box = (await canvas.boundingBox())!
      return Math.max(box.width, box.height)
    })
    .toBeGreaterThanOrEqual(Math.max(portrait.width, portrait.height) * 0.9)

  await page.setViewportSize(portrait)
  await expect(page.getByRole('button', { name: 'フルスクリーンを閉じる' })).toBeHidden()
  await expect
    .poll(() => canvas.evaluate((el) => getComputedStyle(el.parentElement!).position))
    .not.toBe('fixed')
})
