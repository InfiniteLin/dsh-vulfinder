async (page) => {
  const ensure = (value, message) => { if (!value) throw new Error(message); };
  const origin = new URL(page.url()).origin;
  ensure(new URL(origin).hostname === "127.0.0.1", "Use the local UI fixture only");
  const root = "D:\\示例数据\\本机资料\\" + "长路径".repeat(14);
  const task = {
    taskId: "sample-task-01", title: "示例记录", goal: "EXAMPLE_TEXT", status: "running",
    scope: ["EXAMPLE_SCOPE"], constraints: ["EXAMPLE_LIMIT"], artifactDir: root + "\\tasks\\sample-task-01",
    stats: { toolCalls: 12, extra: "EXAMPLE" }, usage: { calls: 8, inputTokens: 13200, outputTokens: 418 },
    timeBudget: { maxSeconds: 5400, elapsedSeconds: 4590 }, internalNote: "EXAMPLE",
    findings: [], facts: [], intents: [], edges: [], milestones: [],
  };
  const settings = {
    storageDir: root, defaultDir: "C:\\示例", tasksDir: root + "\\tasks",
    storageRoots: [root, "C:\\示例"], settingsFile: "C:\\示例\\console-settings.json",
    defaultWorkerLimit: 3, defaultVerifyMinScore: 4,
  };
  let tasks = [], measures = 0, moves = 0, failList = false, failDetail = false;
  const urlPattern = "**/vulfinder/api/**";
  const reply = async route => {
    const req = route.request(), url = new URL(req.url());
    const respond = (json, status = 200) => route.fulfill({ status, json });
    switch (url.pathname) {
      case "/vulfinder/api/tasks": return failList ? respond({error:"示例列表不可用"}, 503) : respond({ tasks });
      case "/vulfinder/api/state": return failDetail ? respond({error:"示例详情不可用"}, 503) : respond(tasks.find(t => t.taskId === url.searchParams.get("taskId")) ?? task);
      case "/vulfinder/api/settings": return respond(settings);
      case "/vulfinder/api/models": return respond({ available:false, defaultModel:null, models:[] });
      case "/vulfinder/api/storage-usage": {
        measures++;
        ensure(req.headers()["x-storage-summary"] === "1", "Missing explicit summary request");
        const index = Number(url.searchParams.get("index"));
        const now = Date.now();
        return respond({ root:settings.storageRoots[index], measuredAt:now,
          tasks:{bytes:index === 1 ? 0 : 16384, count:index === 1 ? 0 : 1, partial:index === 1},
          trash:{bytes:2048, count:1, partial:false, records:[{
            taskId:"example-past", modifiedAt:now - 45 * 86400000, bytes:2048, partial:false,
          }]},
        });
      }
      case "/vulfinder/api/delete": {
        moves++;
        tasks = [];
        return respond({ taskId:task.taskId, deleted:true, trashDir:root + "\\.trash\\example-past" });
      }
      default: return respond({error:"outside local overview fixture"}, 404);
    }
  };
  await page.route(urlPattern, reply);
  await page.addInitScript(() => {
    window.mockClipboard = [];
    const mockStorage = new Map();
    Object.defineProperty(window, "localStorage", { configurable: true, value: {
      getItem: key => mockStorage.get(key) ?? null,
      setItem: (key, value) => mockStorage.set(key, value),
    }});
    Object.defineProperty(navigator, 'clipboard', { configurable:true, value:{
      writeText: async value => {
        window.mockClipboard.push(value);
      },
    }});
  });
  const button = name => page.getByRole("button", {name, exact:true});
  const text = name => page.getByText(name, {exact:true});
  const clickTab = name => page.getByRole("tab", { name, exact:true }).click();
  const refresh = () => button("刷新任务数据").click();
  const fits = async () => ensure(await page.evaluate(() =>
    [...document.querySelectorAll('.vf-settings-content,.vf-settings-pane:not([hidden]),.vf-console,.vf-delete-dialog')].every(el =>
      el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= innerWidth + 1)), "horizontal overflow");
  await page.setViewportSize({width:320, height:740});
  await page.goto(origin + "/?source=live");
  await text("已连接").waitFor();
  await page.getByText(/^暂无任务 · 列表同步/).waitFor();
  failList = true;
  await refresh();
  await text("连接异常").waitFor();
  failList = false;
  tasks = [task];
  await refresh();
  await text("已连接").waitFor();
  await text("本轮上限 01:30:00").waitFor();
  const overview = page.locator(".vf-task-overview");
  ensure(!(await overview.innerText()).includes("EXAMPLE"), "authorization must start collapsed");
  await overview.locator("summary").click();
  await overview.getByText(/EXAMPLE_SCOPE/).waitFor();
  await overview.locator("summary").click();
  await button("控制台设置").click();
  await button("统计存储占用").waitFor();
  ensure(measures === 0, "storage usage must be opt-in");
  await button("统计存储占用").click();
  await page.getByRole("definition").filter({ hasText:"2 KiB" }).waitFor();
  await page.getByText(/查看回收记录/).click();
  await text("已满 30 天").waitFor();
  await page.getByRole("combobox", {name:"保留提醒"}).selectOption("90");
  ensure(!await text("已满 30 天").count(), "reminder setting must take effect");
  await fits();
  await page.screenshot({path:"output/playwright/overview-storage-320.png"});
  await page.getByRole("combobox", {name:"统计目录"}).selectOption("1");
  ensure(!await text("2 KiB").count(), "old totals cleared on directory change");
  await button("统计存储占用").click();
  await text("未能统计").waitFor();
  await page.getByText(/^部分统计。/).waitFor();
  ensure(measures === 2, "only two intentional requests");
  await clickTab("任务");
  await text("85%").waitFor();
  await button("复制任务快照").click();
  await button("已复制快照").waitFor();
  ensure(await page.evaluate(t => window.mockClipboard.length===1 && window.mockClipboard[0]===JSON.stringify(t,null,2), task), "original snapshot copy changed");
  await fits();
  await page.screenshot({path:"output/playwright/overview-task-320.png"});
  await page.keyboard.press("Escape");
  ensure(await button("控制台设置").evaluate(el=>el===document.activeElement),"focus returns to settings");
  await page.setViewportSize({width:480, height:800});
  await button("切换明暗主题").click();
  await button("控制台设置").click();
  await page.getByRole("tab",{name:"存储"}).press("End");
  await button("复制任务快照").waitFor();
  await fits();
  await page.screenshot({path:"output/playwright/overview-budget-480.png"});
  tasks = [{ ...task, taskId:"sample-task-02", status:"done", timeBudget:undefined }];
  await refresh();
  await text("sample-task-02").waitFor();
  await text("当前快照没有本轮计时信息。").waitFor();
  tasks = [task];
  await refresh();
  await text("sample-task-01").waitFor();
  await button("关闭设置").click();
  failDetail = true;
  await refresh();
  await text("任务详情同步失败").waitFor();
  ensure(await text("已连接").isVisible(),"list and detail health must be separate");
  failDetail = false;
  await refresh();
  await text("任务详情同步失败").waitFor({state:"hidden"});
  await button("切换审计任务").click();
  await button("移入回收站 示例记录").click();
  const dialog = page.getByRole("alertdialog");
  ensure((await dialog.innerText()).includes(".trash"),"retention warning required");
  ensure(await button("取消").evaluate(el=>el===document.activeElement),"safe initial focus");
  await page.keyboard.press("Escape");
  ensure(moves===0,"cancelling must not change data");
  await button("切换审计任务").click();
  await button("移入回收站 示例记录").click();
  await dialog.getByRole("button",{name:"移入回收站",exact:true}).click();
  await text("已移入回收站，文件仍保留在磁盘上。").waitFor();
  await text("查看存放位置").click();
  await page.getByText(/^暂无任务 · 列表同步/).waitFor();
  await text("已连接").waitFor();
  ensure(moves===1,"expected exactly one simulated removal");
  await fits();
  await page.unroute(urlPattern, reply);
  return { empty:true, budget:true, originalCopy:true, twoDirectories:measures, simulatedMoves:moves };
}
