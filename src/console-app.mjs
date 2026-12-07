import { readFileSync } from 'node:fs'

/**
 * Standalone Vulfinder console.
 *
 * The page is a thin host for the same React console used by the sidebar tab.
 * `frontend/scripts/build-standalone.mjs` emits client/standalone.js, so the
 * standalone window keeps the user's visual design and API adapter in sync.
 */

let standaloneJs = ''
try {
  standaloneJs = readFileSync(new URL('../client/standalone.js', import.meta.url), 'utf8')
} catch {
  standaloneJs = ''
}

export const APP_JS = standaloneJs

export const APP_CSS = `
html,body,#root{height:100%;margin:0;background:#101713;color-scheme:dark}
body{overflow:hidden}
#root{max-width:1280px;margin:0 auto;box-shadow:0 0 80px #0006}
`

const PAGE = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>漏洞控制台 · Vulfinder</title>
<link rel="stylesheet" href="/vulfinder/app.css">
</head>
<body>
<div id="root"></div>
<script>
(function () {
  var m = location.pathname.match(/\\/vulfinder\\/app\\/([^/]+)\\/?$/);
  if (m && !new URLSearchParams(location.search).get("taskId")) {
    history.replaceState(null, "", "/vulfinder/app?taskId=" + encodeURIComponent(decodeURIComponent(m[1])));
  }
})();
</script>
<script src="/vulfinder/app.js"></script>
</body>
</html>`

export function renderAppPage(_taskId = '') {
  return PAGE
}
