async (page) => {
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  const snapshot = await page.evaluate(async () => (await import("/src/data.ts")).demoSnapshot);
  const longGoal = "Run the vulnerability-finding test task defined by the benchmark package README.md, restricted to the FIRST repository in the package. Read README.md and the task rules before starting the authorized audit.";
  let tasks = Array.from({ length: 16 }, (_, i) => ({
    taskId: `task-benchmark-${String(i + 1).padStart(2, "0")}-82f2-fa7eb13b4399`,
    goal: i < 2 ? longGoal : `在本地 benchmark 任务目录中，依据 README.md 与任务规则，对第 ${i + 1} 个授权仓库进行漏洞挖掘，产出可复现的漏洞证据与完整报告。`,
    status: i === 0 ? "running" : i === 1 ? "paused_model" : "done",
    updatedAt: "2026-12-06T06:30:00Z",
  }));
  await page.route("**/vulfinder/api/tasks", route => route.fulfill({ json: { tasks } }));
  await page.route("**/vulfinder/api/state?*", route => {
    const task = tasks.find(t => t.taskId === new URL(route.request().url()).searchParams.get("taskId"));
    return route.fulfill({ json: { ...snapshot, ...task, reason: "goal_met" } });
  });
  await page.goto("http://127.0.0.1:5173/?source=live");
  await page.getByRole("button", { name: "显示完整图谱" }).waitFor();
  const trigger = page.getByRole("button", { name: "切换审计任务", exact: true });
  await trigger.click();
  const search = page.getByRole("textbox", { name: "搜索任务", exact: true });
  check(await search.evaluate(el => el === document.activeElement), "opening focuses search");
  check(await page.locator(".vf-task-option").count() === 16, "all tasks available");
  check(await page.locator('.vf-task-option[aria-current="true"]').count() === 1, "selected task marked");
  await search.fill("TASK-BENCHMARK-02");
  check(await page.locator(".vf-task-option").count() === 1, "ID search ignores case");
  await search.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.locator(".vf-task-trigger .s-paused_model").waitFor();
  check(await trigger.evaluate(el => el === document.activeElement), "selection restores focus");
  check(!await page.locator(".vf-task-popover").count(), "selection closes popup");
  await trigger.click();
  await search.fill("no-match");
  await page.getByRole("status").filter({ hasText: "没有匹配的任务" }).waitFor();
  await page.getByRole("button", { name: "清除任务搜索", exact: true }).click();
  check(await page.locator(".vf-task-option").count() === 16, "clear restores tasks");
  await search.press("ArrowUp");
  check(await page.locator(".vf-task-option").last().evaluate(el => el === document.activeElement), "up from search focuses last option");
  await page.keyboard.press("Home");
  check(await page.locator(".vf-task-option").first().evaluate(el => el === document.activeElement), "Home focuses first option");
  await page.keyboard.press("Escape");
  check(await trigger.getAttribute("aria-expanded") === "false", "Escape closes popup");
  await trigger.click();
  await page.locator(".vf-brand").click();
  check(!await page.locator(".vf-task-popover").count(), "outside click closes popup");
  for (const width of [360, 480, 1180]) {
    await page.setViewportSize({ width, height: 800 });
    await trigger.click();
    const geometry = await page.evaluate(() => {
      const popup = document.querySelector(".vf-task-popover").getBoundingClientRect();
      const list = document.querySelector(".vf-task-options");
      const name = document.querySelector(".vf-task-option-heading > span");
      return {
        left: popup.left, right: popup.right, bottom: popup.bottom,
        viewport: innerWidth, overflow: document.body.scrollWidth > innerWidth,
        scrollable: list.scrollHeight > list.clientHeight,
        lines: name.clientHeight / parseFloat(getComputedStyle(name).lineHeight),
        border: getComputedStyle(document.querySelector(".vf-task-trigger")).borderTopWidth,
      };
    });
    check(!geometry.overflow && geometry.left >= 0 && geometry.right <= width, `${width}px stays within sidebar`);
    check(geometry.bottom < 800 && geometry.scrollable, `${width}px list scrolls within viewport`);
    check(geometry.lines <= 2.1, `${width}px names clamped to two lines`);
    check(geometry.border === "1px", "trigger styled despite shared reset");
    if (width < 500) await page.screenshot({ path: `output/playwright/task-switcher-${width}.png` });
    await search.press("Escape");
  }
  check(await page.locator(".vf-task-sub, .vf-progress, .vf-reason").count() === 0, "removed redundant summary blocks");
  tasks = [];
  await page.getByRole("button", { name: "刷新任务数据", exact: true }).click();
  await trigger.waitFor();
  await page.waitForFunction(() => document.querySelector(".vf-task-trigger").disabled);
  check((await trigger.innerText()).includes("暂无任务"), "empty task list disabled");
  await page.getByText('已连接', {exact:true}).waitFor();
  await page.getByText(/^暂无任务 · 列表同步/).waitFor();
  await page.unroute("**/vulfinder/api/tasks");
  await page.unroute("**/vulfinder/api/state?*");
  await page.goto("http://127.0.0.1:5173/");
  console.log("Task switching: long names, ID search, keyboard, focus, outside click, scroll, 360/480/1180 widths and empty state passed.");
}
