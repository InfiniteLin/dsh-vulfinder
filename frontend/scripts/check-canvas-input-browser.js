async (page) => {
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  const frame = () => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const view = () => page.locator('.vf-stage').evaluate(el => {
    const m = new DOMMatrix(getComputedStyle(el).transform);
    return { x: m.e, y: m.f, scale: m.a };
  });
  await page.setViewportSize({width:480,height:900});
  await page.getByRole('button',{name:'图谱视图',exact:true}).click();
  await page.getByRole('button',{name:'重置阅读视图'}).click();
  await frame();
  const beforeDrag = await view();
  const text = await page.locator('.vf-node.k-goal strong').boundingBox();
  await page.evaluate(() => window.getSelection().removeAllRanges());
  await page.mouse.move(text.x + 8, text.y + 8);
  await page.mouse.down();
  await page.mouse.move(text.x + 98, text.y + 68, {steps:12});
  await page.mouse.up();
  await frame();
  check(await page.evaluate(() => window.getSelection().toString()) === '', 'drag should not select canvas text');
  check(await page.locator('.vf-detail').count() === 0, 'drag should not open node details');
  const afterDrag = await view();
  check(Math.abs(afterDrag.x - beforeDrag.x - 90) < 1 && Math.abs(afterDrag.y - beforeDrag.y - 60) < 1, 'drag from node text should pan');
  await page.locator('.vf-node.k-goal').click();
  await page.getByRole('region',{name:'节点详情'}).waitFor();
  check(await page.locator('.vf-detail h3').evaluate(el => getComputedStyle(el).userSelect !== 'none'), 'detail text should still be selectable');
  await page.getByRole('button',{name:'关闭节点详情'}).click();
  await frame();
  const canvas = await page.locator('.vf-graph').boundingBox();
  const pointer = {x:Math.floor(canvas.x + canvas.width * .7) - canvas.x, y:Math.floor(canvas.y + canvas.height * .3) - canvas.y};
  const beforeZoom = await view();
  const dispatch = (deltaY, ctrlKey = true) => page.locator('.vf-graph').evaluate((el, input) => {
    const bounds = el.getBoundingClientRect();
    const event = new WheelEvent('wheel', {bubbles:true,cancelable:true,ctrlKey:input.ctrlKey,deltaY:input.deltaY,clientX:bounds.left + input.x,clientY:bounds.top + input.y});
    el.dispatchEvent(event);
    return event.defaultPrevented;
  }, {...pointer,deltaY,ctrlKey});
  check(await dispatch(-100), 'Ctrl+wheel browser zoom must be prevented');
  await frame();
  const zoomed = await view();
  check(zoomed.scale > beforeZoom.scale, 'Ctrl+wheel up should zoom in');
  const beforeAnchor = {x:(pointer.x-beforeZoom.x)/beforeZoom.scale, y:(pointer.y-beforeZoom.y)/beforeZoom.scale};
  const afterAnchor = {x:(pointer.x-zoomed.x)/zoomed.scale, y:(pointer.y-zoomed.y)/zoomed.scale};
  check(Math.abs(beforeAnchor.x-afterAnchor.x) < .01 && Math.abs(beforeAnchor.y-afterAnchor.y) < .01, `zoom must remain anchored at the mouse: ${JSON.stringify({beforeZoom,zoomed,beforeAnchor,afterAnchor,pointer})}`);
  await dispatch(100);
  await frame();
  const restored = await view();
  check(Math.abs(restored.scale-beforeZoom.scale) < .00001 && Math.abs(restored.x-beforeZoom.x) < .01 && Math.abs(restored.y-beforeZoom.y) < .01, 'Ctrl+wheel down should zoom back out');
  const viewportWidth = await page.evaluate(() => innerWidth);
  await page.mouse.move(canvas.x + pointer.x, canvas.y + pointer.y);
  await page.keyboard.down('Control');
  try { await page.mouse.wheel(0, -100); } finally { await page.keyboard.up('Control'); }
  await frame();
  check((await view()).scale > restored.scale, 'physical Ctrl+wheel should zoom the canvas');
  check(await page.evaluate(() => innerWidth) === viewportWidth, 'physical Ctrl+wheel should not zoom the web page');
  const blockedOutside = await page.locator('.vf-task').evaluate(el => {
    const event = new WheelEvent('wheel', {bubbles:true,cancelable:true,ctrlKey:true,deltaY:-100});
    el.dispatchEvent(event); return event.defaultPrevented;
  });
  check(!blockedOutside, 'canvas wheel handler must not intercept other panels');
  await page.getByRole('button',{name:'重置阅读视图'}).click();
}
