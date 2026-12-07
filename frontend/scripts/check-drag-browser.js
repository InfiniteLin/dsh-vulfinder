async (page) => {
  const errors = [];
  const onError = error => errors.push(error.message);
  page.on('pageerror', onError);
  try {
    await page.getByRole('button', { name: '图谱视图', exact: true }).click();
    const canvas = page.locator('.vf-graph');
    await canvas.waitFor();
    const box = await canvas.boundingBox();
    const x = box.x + 12;
    const y = box.y + 12;
    const initial = await page.locator('.vf-stage').evaluate(el => {
      const matrix = new DOMMatrix(getComputedStyle(el).transform);
      return { x: matrix.e, y: matrix.f };
    });
    // Keep move and release in one browser task: React may apply the move
    // updater only after pointerup has cleared the mutable drag ref.
    await page.mouse.move(x, y);
    await page.mouse.down();
    await canvas.evaluate((el, point) => {
      for (const distance of [20, 40]) el.dispatchEvent(new PointerEvent('pointermove', {
        bubbles: true, pointerId: 1, pointerType: 'mouse', buttons: 1,
        clientX: point.x + distance, clientY: point.y + distance / 2,
      }));
      el.dispatchEvent(new PointerEvent('pointerup', {
        bubbles: true, pointerId: 1, pointerType: 'mouse', buttons: 0,
        clientX: point.x + 40, clientY: point.y + 20,
      }));
    }, { x, y });
    await page.mouse.up();
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
    if (errors.length) throw new Error(`Drag caused browser errors: ${errors.join('; ')}`);
    const final = await page.locator('.vf-stage').evaluate(el => {
      const matrix = new DOMMatrix(getComputedStyle(el).transform);
      return { x: matrix.e, y: matrix.f };
    });
    if (Math.abs(final.x - initial.x - 40) > 1 || Math.abs(final.y - initial.y - 20) > 1) {
      throw new Error(`Drag delta was not preserved: ${JSON.stringify({initial, final})}`);
    }
    // Cancel the drag while move updates are still queued, too.
    await page.mouse.move(x, y);
    await page.mouse.down();
    await canvas.evaluate((el, point) => {
      el.dispatchEvent(new PointerEvent('pointermove', {bubbles:true, pointerId:1, buttons:1, clientX:point.x + 15, clientY:point.y + 10}));
      el.dispatchEvent(new PointerEvent('pointercancel', {bubbles:true, pointerId:1}));
      el.dispatchEvent(new PointerEvent('pointermove', {bubbles:true, pointerId:1, clientX:point.x + 90, clientY:point.y + 90}));
    }, {x, y});
    await page.mouse.up();
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
    if (errors.length) throw new Error(`Cancel caused browser errors: ${errors.join('; ')}`);
    const cancelled = await page.locator('.vf-stage').evaluate(el => {
      const matrix = new DOMMatrix(getComputedStyle(el).transform);
      return { x: matrix.e, y: matrix.f };
    });
    if (Math.abs(cancelled.x - final.x - 15) > 1 || Math.abs(cancelled.y - final.y - 10) > 1) {
      throw new Error('Drag continued after pointercancel');
    }
  } finally {
    page.off('pageerror', onError);
  }
}
