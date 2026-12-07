async (page) => {
  const check = (value, message) => { if (!value) throw new Error(message); };
  await page.setViewportSize({ width: 360, height: 800 });
  const button = page.getByRole('button', { name: '终止任务', exact: true });
  await button.waitFor();
  await page.getByRole('button', { name: '显示完整图谱', exact: true }).waitFor();
  check(await button.isEnabled(), 'running task can be terminated');
  let rejectOnce = true;
  await page.route('**/vulfinder/api/cancel', route => rejectOnce
    ? route.fulfill({ status: 500, json: { error: 'fixture cleanup failed' } }) : route.continue());
  await button.click();
  await page.getByRole('alert').filter({ hasText: '任务未能全部终止' }).waitFor();
  check(await button.isEnabled(), 'failed request allows retry');
  rejectOnce = false;
  await page.getByRole('button', { name: '重试终止', exact: true }).click();
  await page.getByRole('status').filter({ hasText: '正在终止任务及所有 Agent 会话' }).waitFor();
  check(await button.isDisabled(), 'disable repeat clicks while terminating');
  check(await page.getByRole('button', { name: '切换审计任务', exact: true }).isDisabled(), 'lock task selection during termination');
  await page.getByRole('status').filter({ hasText: '任务及关联的所有 Agent 会话已终止。' }).waitFor();
  await page.locator('.vf-task-trigger .s-cancelled').waitFor();
  check(await button.isDisabled() && (await button.innerText()).includes('已终止'), 'terminal state displayed and disabled');
  const state = await page.evaluate(async () => (await fetch('/__fixture_status')).json());
  check(state.cancelRequests === 1, 'one actual cancellation request');
  check(state.disposed === 2 && state.mainCancelled === 1 && state.childCancelled === 2, 'Main, Planner, Worker all stopped');
  check(state.activeAgents === 0 && state.workers === 0 && state.queued === 0, 'no dangling agents or queued work');
  check(await page.evaluate(() => document.body.scrollWidth === innerWidth), '360px has no horizontal overflow');
  await page.screenshot({ path: 'output/playwright/task-terminated-360.png' });
  await page.getByRole('button', { name: '切换审计任务', exact: true }).click();
  const bounds = await page.locator('.vf-task-popover').boundingBox();
  check(bounds.width > 330 && bounds.x >= 0 && bounds.x + bounds.width <= 360, 'task popup still uses full sidebar width');
  await page.getByRole('textbox', { name: '搜索任务', exact: true }).press('Escape');
  await page.unroute('**/vulfinder/api/cancel');
  console.log('Real task termination, error/retry, duplicate prevention, all Agent cleanup, queue clearing and 360px layout passed.');
}
