async (page) => {
  const url = page.url()
  if (new URL(url).hostname !== '127.0.0.1') throw Error('Local fixture only')
  const other = await page.context().newPage()
  const state = '**/vulfinder/api/state?**'
  let reads = 0
  const asDone = async route => {
    const res = await route.fetch()
    const body = await res.json()
    if (body.taskId !== 'report-fixture') throw Error('Use reports-preview-fixture.mjs')
    reads++
    await route.fulfill({ response: res, json: { ...body, status: 'done' } })
  }
  const button = '.vf-human-verify-btn'
  const check = async pressed => {
    for (const tab of [page, other]) {
      await tab.locator(button + '[aria-pressed="' + pressed + '"]').waitFor({ timeout: 4000 })
    }
  }
  try {
    for (const tab of [page, other]) {
      await tab.route(state, asDone)
      await tab.goto(url)
      await tab.getByRole('button', { name: /^发现\s*1$/ }).click()
    }
    await check(false)
    const before = reads
    await page.waitForTimeout(2600)
    if (reads !== before) throw Error('Completed task polled too soon')
    await page.locator(button).click()
    await check(true)
    await other.locator(button).click()
    await check(false)
    return 'PASS: idle polling, cross-window mark and revoke'
  } finally {
    await other.close()
    await page.unroute(state, asDone)
  }
}