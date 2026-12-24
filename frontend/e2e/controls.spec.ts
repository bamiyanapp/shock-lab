import { test, expect, pauseButton } from './fixtures'

test('プリセット「トラック」を選ぶと車重が8000になる', async ({ page }) => {
  await page.goto('/shock-lab/')
  // 見えていないパネルはinertのため、車両タブへ切り替えてから操作する
  await page.getByRole('tab', { name: '車両', exact: true }).click()
  await page.getByLabel('プリセット').selectOption({ label: 'トラック' })

  await expect(page.getByRole('slider', { name: /車重/ })).toHaveValue('8000')
})

test('開始→✕→「再開」「最初から」が表示される', async ({ page }) => {
  await page.goto('/shock-lab/')
  await page.getByRole('button', { name: '開始' }).click()
  await pauseButton(page).click()

  await expect(page.getByRole('button', { name: '再開' })).toBeVisible()
  await expect(page.getByRole('button', { name: '最初から' })).toBeVisible()
})

test('スロー再生トグルでaria-pressedが切り替わる（issue #60）', async ({ page }) => {
  await page.goto('/shock-lab/')
  const slowButton = page.getByRole('button', { name: 'スロー再生' })
  await expect(slowButton).toHaveAttribute('aria-pressed', 'false')
  await slowButton.click()
  await expect(slowButton).toHaveAttribute('aria-pressed', 'true')
})
