async (page) => {
  const check = (ok, message) => {
    if (!ok) throw new Error(message);
  };
  const results = [];
  check(await page.locator('.vf-console').getAttribute('data-vf-theme') === 'light', 'default light theme');
  await page.getByRole("button", { name: "列表视图", exact: true }).click();
  check((await page.locator(".vf-intent-row").count()) === 5, "list count");
  await page.getByRole("textbox", { name: "搜索节点" }).fill("会话");
  check((await page.locator(".vf-intent-row").count()) === 1, "search");
  await page.getByRole("button", { name: "清除搜索" }).click();
  await page
    .getByRole("combobox", { name: "筛选意图状态" })
    .selectOption("running");
  check((await page.locator(".vf-intent-row").count()) === 2, "status filter");
  await page
    .getByRole("combobox", { name: "筛选意图状态" })
    .selectOption("all");
  await page
    .locator(".vf-intent-row")
    .filter({ hasText: "验证管理接口的权限校验" })
    .click();
  check(
    await page.getByRole("region", { name: "节点详情" }).isVisible(),
    "detail",
  );
  await page.getByRole("button", { name: "图谱视图", exact: true }).click();
  check(
    (await page.locator(".vf-node.is-selected").count()) === 1,
    "selection retained",
  );
  check(
    (await page.locator(".vf-edges path.traced").count()) > 0,
    "upstream trace",
  );
  await page.getByRole("button", { name: "关闭节点详情" }).click();
  await page.getByRole("button", { name: "显示完整图谱" }).click();
  await page.screenshot({ path: "output/playwright/compact-480-light.png" });
  results.push("search, filters, detail, chain trace, full graph");
  await page.getByRole("button", { name: "发现 1", exact: true }).click();
  check((await page.locator(".vf-finding-card").count()) === 1, "findings");
  await page.getByText("证据索引", { exact: true }).click();
  check(
    await page.getByText("evidence-demo-01", { exact: true }).isVisible(),
    "evidence index",
  );
  await page.getByRole("button", { name: "在意图链中查看" }).click();
  check(
    (await page.locator(".vf-node.is-selected.k-finding").count()) === 1,
    "finding focus",
  );
  await page.getByRole("button", { name: "关闭节点详情" }).click();
  await page.getByRole("button", { name: "活动", exact: true }).click();
  check((await page.locator(".vf-event").count()) === 4, "activity");
  results.push("findings, evidence indices, graph navigation, activity");
  await page.getByRole("button", { name: "意图链 5", exact: true }).click();
  const chooseTask = async (id) => {
    await page.getByRole("button", { name: "切换审计任务", exact: true }).click();
    await page.locator(`.vf-task-option[data-task-id="${id}"]`).click();
    await page.getByRole("button", { name: "显示完整图谱" }).waitFor();
  };
  await chooseTask("demo-paused");
  await page.locator(".vf-task-trigger .s-paused_model").waitFor();
  check(
    (await page.locator(".vf-agent-items button").count()) === 0,
    "paused agents",
  );
  await chooseTask("demo-complete");
  await page.locator(".vf-task-trigger .s-done").waitFor();
  check(
    (await page.locator(".vf-node.k-intent .vf-node-status.s-done").count()) === 5,
    "completed intents",
  );
  await page.getByRole("button", { name: "切换审计任务", exact: true }).click();
  await page.locator('.vf-task-option[data-task-id="demo-empty"]').click();
  await page.getByText("意图链正在酝酿", { exact: true }).waitFor();
  await chooseTask("demo-auth-review");
  await page.getByRole("button", { name: "显示完整图谱" }).waitFor();
  results.push("paused, completed and empty scenarios");
  await page.setViewportSize({ width: 360, height: 800 });
  await page.getByRole("button", { name: "切换明暗主题" }).click();
  check(await page.locator('.vf-console').getAttribute('data-vf-theme') === 'dark', 'optional dark theme');
  await page.getByRole("button", { name: "切换明暗主题" }).click();
  await page.getByRole("button", { name: "显示完整图谱" }).click();
  check(
    (await page.locator(".vf-console").getAttribute("data-vf-theme")) ===
      "light",
    "theme",
  );
  const geometry = await page.evaluate(() => ({
    body: document.body.scrollWidth,
    viewport: innerWidth,
    graph: document.querySelector(".vf-graph").getBoundingClientRect().height,
  }));
  check(geometry.body === geometry.viewport, "horizontal overflow");
  check(geometry.graph > 350, "canvas consumes sidebar height");
  await page.screenshot({ path: "output/playwright/compact-360-light.png" });
  results.push(
    "360px light: no horizontal overflow, canvas height " + geometry.graph,
  );
  console.log(JSON.stringify(results));
}
