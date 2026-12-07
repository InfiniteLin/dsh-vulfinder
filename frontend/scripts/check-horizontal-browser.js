async (page) => {
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  const frame = () => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const view = () => page.locator('.vf-stage').evaluate(el => {
    const m = new DOMMatrix(getComputedStyle(el).transform);
    return { x: m.e, y: m.f, scale: m.a };
  });
  await page.getByRole('button', {name:'图谱视图',exact:true}).click();
  await page.setViewportSize({width:480,height:900});
  await frame();
  check(await page.locator('.vf-edges g path').evaluateAll(paths => paths.length > 0 && paths.every(p => {
    const start = p.getPointAtLength(0), end = p.getPointAtLength(p.getTotalLength());
    return end.x > start.x;
  })), 'arrows must run left to right');
  const initial = await view();
  check(initial.scale >= .65, 'sidebar nodes should remain readable');
  await page.locator('.vf-graph').evaluate(el => el.dispatchEvent(new WheelEvent('wheel', {bubbles:true,deltaY:120})));
  await frame();
  const horizontal = await view();
  check(Math.abs(horizontal.x - initial.x + 120) < 1 && horizontal.y === initial.y, 'wheel pans horizontally');
  await page.locator('.vf-graph').evaluate(el => el.dispatchEvent(new WheelEvent('wheel', {bubbles:true,deltaY:50,shiftKey:true})));
  await frame();
  const vertical = await view();
  check(Math.abs(vertical.y - horizontal.y + 50) < 1 && vertical.x === horizontal.x, 'shift wheel pans vertically');
  await page.getByRole('button',{name:'重置阅读视图'}).click();
  await page.screenshot({path:'output/playwright/horizontal-480.png'});
  await page.getByRole('button',{name:'列表视图',exact:true}).click();
  await page.locator('.vf-intent-row').filter({hasText:'验证管理接口的权限校验'}).click();
  await page.getByRole('button',{name:'图谱视图',exact:true}).click();
  await frame();
  const graph = await page.locator('.vf-graph').boundingBox();
  const focused = await page.locator('.vf-node.is-selected').boundingBox();
  check(focused.x >= graph.x && focused.x + focused.width <= graph.x + graph.width, 'selected node should be brought into view');
  await page.getByRole('button',{name:'关闭节点详情'}).click();
  await page.getByRole('button',{name:'显示完整图谱'}).click();
  await page.setViewportSize({width:1100,height:900});
  await frame();
  await page.getByRole('button',{name:'显示完整图谱'}).click();
  await page.screenshot({path:'output/playwright/horizontal-overview.png'});
}
