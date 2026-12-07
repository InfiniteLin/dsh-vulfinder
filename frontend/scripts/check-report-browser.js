async (page) => {
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  await page.setViewportSize({ width: 360, height: 800 });
  await page.getByRole("button", { name: "发现 1", exact: true }).click();
  await page.locator(".vf-report-entry").click();
  const panel = page.getByRole("region", { name: "漏洞报告", exact: true });
  await panel.locator(".vf-report-content").waitFor();
  const body = await panel.locator(".vf-report-content").innerText();
  check(body.includes("CVE Submission Draft") && body.includes("Fixture App") && body.includes("CWE-639"), "real persisted report loaded");
  check(body.includes("使用账户 A") && body.includes("SHA-256"), "reproduction and evidence included");
  check(body.includes("Not assigned") && body.includes("suspected"), "draft and verification remain truthful");
  check((await panel.innerText()).includes("Worker 撰写"), "report explicitly attributed to Worker");
  check(await page.evaluate(() => document.body.scrollWidth === innerWidth), "no horizontal overflow at 360px");
  const downloadPromise = page.waitForEvent("download");
  await panel.getByRole("button", { name: "下载 Markdown", exact: true }).click();
  const download = await downloadPromise;
  check(download.suggestedFilename().startsWith("finding-") && download.suggestedFilename().endsWith(".md"), "download filename");
  const stream = await download.createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  const savedBody = await page.evaluate(async () => {
    const { tasks } = await (await fetch('/vulfinder/api/tasks')).json();
    const state = await (await fetch(`/vulfinder/api/state?taskId=${tasks[0].taskId}`)).json();
    return (await fetch(`/vulfinder/api/report?taskId=${state.taskId}&findingId=${state.findings[0].id}`)).text();
  });
  check(Buffer.concat(chunks).toString("utf8") === savedBody, "download matches saved report");
  await page.screenshot({ path: "output/playwright/finding-report-360.png" });
  await page.keyboard.press("Escape");
  check(!await panel.count(), "Escape closes report");
  let fail = true;
  await page.route("**/vulfinder/api/report?*", route => fail
    ? route.fulfill({ status: 503, json: { error: "fixture report temporarily unavailable" } })
    : route.continue());
  await page.locator(".vf-report-entry").click();
  await panel.getByRole("alert").waitFor();
  check(await panel.getByRole("button", { name: "下载 Markdown", exact: true }).isDisabled(), "download disabled after read failure");
  fail = false;
  await panel.getByRole("button", { name: "重试读取报告", exact: true }).click();
  await panel.locator(".vf-report-content").waitFor();
  await panel.getByRole("button", { name: "关闭漏洞报告", exact: true }).click();
  await page.getByRole("button", { name: "在意图链中查看", exact: true }).click();
  await page.getByRole("region", { name: "节点详情", exact: true }).getByRole("button", { name: "查看漏洞报告", exact: true }).click();
  await panel.locator(".vf-report-content").waitFor();
  await page.setViewportSize({ width: 480, height: 900 });
  check(await page.evaluate(() => document.body.scrollWidth === innerWidth), "no horizontal overflow at 480px");
  await page.screenshot({ path: "output/playwright/finding-report-480.png" });
  await panel.getByRole("button", { name: "关闭漏洞报告", exact: true }).click();
  await page.unroute("**/vulfinder/api/report?*");
  console.log("Real report preview/download, 360/480px, failures/retry and graph detail entry passed.");
}
