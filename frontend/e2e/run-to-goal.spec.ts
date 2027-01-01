import { test, expect, shotName, SEDAN_VEHICLE, encodeSharedConfig, pauseButton } from './fixtures'
import { captureScreenshot } from './screenshot.js' // symlink

// 平坦路・30m/sのゴールは約11秒（コース約325m）。余裕を見て30秒にする。
test.setTimeout(30_000)

test('共有URLで平坦路・30m/sを指定して走り切ると、リザルトが表示され「もう一度」で再走行できる', async ({ page }, testInfo) => {
  const config = encodeSharedConfig(SEDAN_VEHICLE, { speed: 30, terrainType: 'flat' })
  await page.goto(`/shock-lab/?config=${config}`)
  await page.getByRole('button', { name: '開始' }).click()

  // ゴール到達でフルスクリーンが解除され、リザルトが出る（ランクの具体値は物理モデル変更で
  // 変わりうるため検証しない。ランクのバッジが出ることだけ確認する）。
  const result = page.locator('.card', { has: page.getByRole('heading', { name: 'リザルト' }) })
  await expect(result).toBeVisible({ timeout: 25_000 })
  await expect(result.locator('.badge').first()).toBeVisible()
  await expect(result.getByText(/最大衝撃/)).toBeVisible()
  await expect(result.getByText(/走破タイム/)).toBeVisible()

  await captureScreenshot(page, testInfo, shotName(testInfo, 'run-result'), 'ゴール後のリザルト')

  await result.getByRole('button', { name: 'もう一度' }).click()
  await expect(pauseButton(page)).toBeVisible()
  await expect(result).toBeHidden()
})

// 路面ごとの最速記録（issue #764）。localStorageへ残り、再読み込みしても消えず、設定を呼び出せる。
test('ゴールすると最速記録が残り、再読み込み後も「この設定で走る」で最高速度・路面を再現できる', async ({ page }) => {
  const config = encodeSharedConfig(SEDAN_VEHICLE, { speed: 30, terrainType: 'flat' })
  await page.goto(`/shock-lab/?config=${config}`)
  await page.getByRole('button', { name: '開始' }).click()

  const result = page.locator('.card', { has: page.getByRole('heading', { name: 'リザルト' }) })
  await expect(result).toBeVisible({ timeout: 25_000 })
  await expect(result.getByText('最速記録を更新')).toBeVisible()
  await page.getByRole('button', { name: '閉じる' }).click()

  // 再読み込みしても、記録は端末に残る（共有URLなし＝既定の設定で開く）。
  await page.goto('/shock-lab/')
  await page.getByRole('button', { name: '記録' }).click()
  const dialog = page.getByRole('dialog', { name: '路面ごとの最速記録' })
  await expect(dialog.getByText(/^\d+\.\d 秒$/)).toBeVisible()

  // 「この設定で走る」で、記録した路面と最高速度が復元される。
  await dialog.getByRole('button', { name: '平坦路の記録の設定で走る' }).click()
  await expect(dialog).toBeHidden()
  await expect(page.getByRole('slider', { name: /最高速度/ })).toHaveValue('108')
  await expect(page.getByRole('radio', { name: /平坦路/ })).toBeChecked()
})
