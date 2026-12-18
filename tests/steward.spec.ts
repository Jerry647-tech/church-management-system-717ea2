import { expect, test } from '@playwright/test'

for (const width of [390, 1440]) {
  test(`switches attendance and reporting periods at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page).toHaveTitle('Steward | Church Management')
    await expect(
      page.getByRole('heading', { name: 'Dashboard', exact: true }),
    ).toBeVisible()
    await expect(
      page.getByText('$24,580', { exact: true }).first(),
    ).toBeVisible()
    await page.getByLabel('Reporting period').selectOption('1')
    await expect(
      page.getByText('$22,620', { exact: true }).first(),
    ).toBeVisible()
    await page.getByRole('button', { name: 'Monthly', exact: true }).click()
    await page.getByRole('button', { name: 'View attendance data' }).click()
    await expect(
      page.getByRole('dialog', { name: 'Monthly attendance' }),
    ).toBeVisible()
    await expect(page.getByRole('row', { name: 'Nov 1,645' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true)
  })
}

test('adds a sample member and rejects a repeated check-in', async ({
  page,
}) => {
  await page.goto('/?view=members')
  await page.getByRole('button', { name: 'Add member', exact: true }).click()
  const form = page.getByRole('dialog', { name: 'Add a member' })
  await form.getByLabel('Full name').fill('Ruth Campbell')
  await form.getByRole('button', { name: 'Add member', exact: true }).click()
  await expect(
    page.getByRole('dialog', { name: 'Member profile' }),
  ).toContainText('Ruth Campbell')
  await page.keyboard.press('Escape')
  await page.getByRole('link', { name: 'Attendance', exact: true }).click()

  async function checkIn() {
    await page.getByRole('button', { name: 'New check-in' }).click()
    const dialog = page.getByRole('dialog', { name: 'Record a check-in' })
    await dialog.getByLabel('Find a member for check-in').fill('Ruth')
    await dialog
      .getByLabel('Member', { exact: true })
      .selectOption({ label: 'Ruth Campbell · NH-1285' })
    await dialog.getByRole('button', { name: 'Record check-in' }).click()
  }

  await checkIn()
  await expect(page.getByRole('row', { name: /Ruth Campbell/ })).toHaveCount(1)
  await checkIn()
  await expect(page.getByRole('alert')).toContainText(
    'already checked in for this service',
  )
})
