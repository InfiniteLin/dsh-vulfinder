async (page) => {
  const check = (ok, msg) => {
    if (!ok) throw new Error(msg);
  };
  const snapshot = await page.evaluate(
    async () => (await import("/src/data.ts")).demoSnapshot,
  );
  let failing = false;
  await page.route("**/vulfinder/api/tasks", (route) =>
    route.fulfill({
      json: {
        tasks: [
          {
            taskId: snapshot.taskId,
            goal: snapshot.goal,
            status: snapshot.status,
          },
        ],
      },
    }),
  );
  await page.route("**/vulfinder/api/state?*", (route) =>
    route.fulfill(
      failing
        ? { status: 503, json: { error: "verification service unavailable" } }
        : { json: snapshot },
    ),
  );
  await page.goto("http://127.0.0.1:5173/?source=live");
  await page.getByRole("button", { name: "显示完整图谱" }).waitFor();
  check(
    (await page.locator(".vf-node").count()) === 10,
    "live snapshot renders",
  );
  check(
    (await page.locator(".vf-connection").innerText()) === "已连接",
    "live connection",
  );
  failing = true;
  await page.getByRole("alert").waitFor();
  check(
    (await page.locator(".vf-node").count()) === 10,
    "preserves snapshot on poll failure",
  );
  check(
    (await page.getByRole("alert").innerText()).includes("上一次成功"),
    "stale data disclosure",
  );
  failing = false;
  await page.getByRole("button", { name: "重试", exact: true }).click();
  await page.getByRole("alert").waitFor({ state: "hidden" });
  check((await page.locator(".vf-node").count()) === 10, "retry restores data");
  await page.unroute("**/vulfinder/api/tasks");
  await page.unroute("**/vulfinder/api/state?*");
  await page.goto("http://127.0.0.1:5173/");
  await page.getByRole("button", { name: "显示完整图谱" }).waitFor();
}
