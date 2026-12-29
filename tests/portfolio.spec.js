import { test, expect } from '@playwright/test'

test('navigation, case studies, keyboard dismissal and filters', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Deepak')
  await page.getByRole('link', { name: 'View my work' }).click()
  await expect(page).toHaveURL(/#work$/)
  const card = page.getByRole('button', { name: /Panasonic/ })
  await card.click()
  const reader = page.getByRole('dialog')
  await expect(reader).toHaveAccessibleName('Panasonic')
  await expect(reader).toContainText('30%')
  await reader.getByRole('button', { name: 'Next project' }).click()
  await expect(reader).toHaveAccessibleName('AskMyPdf')
  await page.keyboard.press('Escape')
  await expect(reader).toHaveCount(0)
  await expect(card).toBeFocused()
  await page.getByRole('button', { name: /All projects/ }).click()
  const rows = page.locator('.index-list button')
  await expect(rows).toHaveCount(11)
  await page.getByRole('button', { name: 'AI & ML', exact: true }).click()
  await expect(rows).toHaveCount(3)
  await rows.filter({ hasText: 'Digit Prediction' }).click()
  await expect(reader.getByRole('link', { name: 'Source' })).toHaveAttribute('href', /github.com\/Deepakdekisugi\/Digit_prediction/)
  await expect(reader.getByRole('link', { name: 'Live demo' })).toHaveAttribute('href', /digit-prediction-murex/)
  await reader.getByRole('button', { name: 'Close project' }).click()
  await page.getByRole('button', { name: 'Selected work' }).click()
  await expect(card).toBeVisible()
  expect(errors).toEqual([])
})

test('legacy links, menu, skills and contact', async ({ page }) => {
  await page.goto('/about')
  await expect(page).toHaveURL(/\/#about$/)
  await expect(page.getByRole('heading', { name: 'About me' })).toBeInViewport()
  const menu = page.getByRole('button', { name: 'Open menu' })
  if (await menu.isVisible()) {
    await menu.click()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await menu.click()
  }
  await page.getByRole('navigation').getByRole('link', { name: 'Skills' }).click()
  await expect(page).toHaveURL(/#skills$/)
  await page.locator('summary').filter({ hasText: 'Data & messaging' }).click()
  await expect(page.locator('details[open]').getByText('Redis', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Let’s talk' }).click()
  await expect(page.getByRole('link', { name: 'kumardeepakcse22@gmail.com' })).toBeInViewport()
  await page.getByRole('button', { name: 'Copy email address' }).click()
  await expect(page.getByRole('status')).toContainText(/Email copied|Email selected/)
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
  const download = page.waitForEvent('download')
  await page.locator('.actions').getByRole('link', { name: 'Résumé' }).click()
  expect((await download).suggestedFilename()).toEqual('Deepak-Kumar-Resume.pdf')
})

test('About opens the project milestones in order', async ({ page }) => {
  await page.goto('/#about')
  const about = page.getByRole('region', { name: 'About me' })
  const milestones = about.getByRole('region', { name: 'Project milestones' })
  const names = ['Chess Engine', 'Digit Prediction', 'Skillmate AI', 'AskMyPdf']
  const first = milestones.getByRole('button', { name: names[0] })
  await first.click()
  const reader = page.getByRole('dialog')
  for (const name of names) {
    await expect(reader).toHaveAccessibleName(name)
    await reader.getByRole('button', { name: 'Next project' }).click()
  }
  await expect(reader).toHaveAccessibleName(names[0])
  await page.keyboard.press('Escape')
  await expect(first).toBeFocused()
})

test('Achievements navigation and six unique hackathon tickets', async ({ page }) => {
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open menu' })
  if (await menu.isVisible()) await menu.click()
  await page.getByRole('link', { name: 'Achievements' }).click()
  await expect(page).toHaveURL(/#achievements$/)
  const achievements = page.getByRole('region', { name: 'Achievements', exact: true })
  await expect(achievements.getByRole('heading', { name: '6 hackathon wins!' })).toBeInViewport()
  const wins = ['SivaTech 2023', 'IT Utsav 2024', 'Code Hunt 2024', 'Smart India Hackathon 2024', 'SivaTech 2025', 'IT Utsav 2025']
  const reader = page.getByRole('dialog')
  const trophies = achievements.getByRole('button')
  await expect(trophies).toHaveCount(wins.length)
  for (const win of wins) {
    const button = trophies.and(page.getByRole('button', { name: win, exact: true }))
    await button.click()
    await expect(reader).toHaveAccessibleName(win)
    await expect(reader).toContainText('Hackathon winner')
    await reader.getByRole('button', { name: 'Close ticket' }).click()
    await expect(button).toBeFocused()
  }
  await trophies.first().click()
  await page.keyboard.press('ArrowLeft')
  await expect(reader).toHaveAccessibleName(wins.at(-1))
  await reader.getByRole('button', { name: 'Next win' }).click()
  await expect(reader).toHaveAccessibleName(wins[0])
  await page.keyboard.press('ArrowRight')
  await expect(reader).toHaveAccessibleName(wins[1])
  await reader.getByRole('button', { name: 'Previous win' }).click()
  await expect(reader).toHaveAccessibleName(wins[0])
  // Exercise the same horizontal gesture as a swipe without moving the surrounding page.
  await reader.locator('article').evaluate(ticket => {
    ticket.dispatchEvent(Object.assign(new Event('touchstart', { bubbles: true }), {
      touches: [{ clientX: 230, clientY: 160 }],
    }))
    ticket.dispatchEvent(Object.assign(new Event('touchend', { bubbles: true }), {
      changedTouches: [{ clientX: 100, clientY: 162 }],
    }))
  })
  await expect(reader).toHaveAccessibleName(wins[1])
  await page.keyboard.press('Escape')
  await expect(trophies.first()).toBeFocused()
})

test('certification notes respond to selection and keyboard navigation', async ({ page }) => {
  await page.goto('/achievements')
  await expect(page).toHaveURL(/\/#achievements$/)
  const names = ['Introduction to AI', 'Claude Code', 'Full-stack development', 'Data analytics', 'SQL']
  const tabs = page.getByRole('tablist', { name: 'Certifications' }).getByRole('tab')
  await expect(tabs).toHaveText(names)
  const panel = page.getByRole('tabpanel')
  for (const name of names) {
    const tab = page.getByRole('tab', { name, exact: true })
    await tab.click()
    await expect(tab).toHaveAttribute('aria-selected', 'true')
    await expect(panel).toHaveAccessibleName(name)
    await expect(panel.locator('p')).not.toBeEmpty()
  }
  await tabs.last().focus()
  await page.keyboard.press('ArrowDown')
  await expect(tabs.first()).toBeFocused()
  await expect(panel).toHaveAccessibleName(names[0])
  await page.keyboard.press('End')
  await expect(tabs.last()).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await expect(panel).toHaveAccessibleName('Data analytics')
  await page.keyboard.press('Home')
  await expect(tabs.first()).toBeFocused()
})

test('all 11 projects have complete details, internal assets resolve', async ({ page }) => {
  await page.goto('/work')
  await page.getByRole('button', { name: /All projects/ }).click()
  const rows = page.locator('.index-list button')
  let sources = 0
  let demos = 0
  for (const row of await rows.all()) {
    const name = await row.locator('.project-name').innerText()
    await row.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toHaveAccessibleName(name)
    await expect(dialog.locator('.project-intro')).not.toBeEmpty()
    await expect(dialog.locator('section p').first()).not.toBeEmpty()
    await expect(dialog.locator('.stack li').first()).not.toBeEmpty()
    sources += await dialog.getByRole('link', { name: 'Source' }).count()
    demos += await dialog.getByRole('link', { name: 'Live demo' }).count()
    await dialog.getByRole('button', { name: 'Close project' }).click()
  }
  expect([sources, demos]).toEqual([6, 3])
  await page.getByRole('button', { name: 'Selected work' }).click()
  await page.locator('img').evaluateAll(images => Promise.all(images.map(img => {
    img.loading = 'eager'
    return img.decode()
  })))
  const resume = await page.request.get('/resume.pdf')
  expect(resume.headers()['content-type']).toContain('application/pdf')
  expect((await resume.body()).toString('ascii', 0, 4)).toBe('%PDF')
})

test('no horizontal scrolling at narrow or wide widths', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  for (const width of [320, 360, 390, 430, 680, 721, 768, 900, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth),
      { message: 'width ' + width }).toBeLessThanOrEqual(width + 1)
  }
})
