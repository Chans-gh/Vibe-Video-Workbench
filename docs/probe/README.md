# T00 可丢弃技术探针（待真实构建）

> **2026-12-10 最新 CI 里程碑（覆盖以下历史阻塞描述）**：私有 main 已推送完整 v0.2.2 历史；第三轮 [Actions #48532738782](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48532738782) 在 `8f8fd911436962853a4051e33e9e0ddb3176bd4e` 上成功，build-and-http / file-url 均通过，deploy 按计划跳过。npm ci、类型检查、6项逻辑、生产构建、静态审计、5项发布白名单及真实 HTTP/file:// Chromium 测试通过；npm audit 当次0漏洞。目标 Mac 物理断网实机、最终技术契约/设计计划审阅、公开产物许可/所有者确认及 Pages HTTPS 验证待完成。T00 部分完成，P4 V01–V11 仍未执行，T01–T07 未启动。详见 [T00 CI 三轮执行记录](../T00_CI_2026-12-10.md)。旧版 BASELINE_MANIFEST.json 仅对应 v0.2.2 历史快照，不是当前 main 清单；阶段完整包尚待生成。
不是生产代码。仅用于测试 React 19 + TypeScript + esbuild 单入口 IIFE、独立 SVG 宿主、构建期数据、视频播放及 JSON 文件往返。依赖精确版本仅为待验证的试验组合，不是正式选型或最新版本声明。先在正常网络的隔离开发目录安装；审阅生成的 lockfile、依赖许可与安全审计后再固定正式版本。当前包没有 lockfile、node_modules 或 dist；未通过 npm 安装。

```sh
npm install
npm run typecheck
npm test
npm run build:offline
npm run audit
```
浏览器自动测试：安装 Python Playwright 1.57.0（`python -m pip install playwright==1.57.0`），`python -m playwright install chromium`，`npm run test:e2e`。也可按系统设置 `CHROMIUM_EXECUTABLE` 指向已安装 Chromium。不要关闭安全策略、不要用 HTTP 替代。自动化只覆盖 Chromium、离线 context 和临时路径；手工目标系统需物理断网/关闭网络，复制 dist 到中文空格目录，双击 index.html、检查地址栏 file://，调整 A/B、卸载重挂 B、导出 JSON，关闭再开、导入、错误文件保留状态，播放视频；开发者工具记录网络及错误；复制/下载权限失败应记录。测试者留存浏览器/系统/版本、截图、日志、生成 lockfile，不能仅凭源码宣称通过。

T-029 为原仓库模拟数据，MIT 原文在 assets；fixture.mp4 来自 P2 历史技术探针，是无声技术夹具，非课程视频。仅用于工程验证，不进入正式教学媒体。实际浏览器文件下载与播放均未通过本轮验证。

## GitHub Actions 及 Pages（新增）

见 [T00_ONLINE_PREVIEW](../T00_ONLINE_PREVIEW.md)。`python tests/http_browser.py` 在构建产物的 HTTP 项目子路径测试同一组基本交互；`python tests/test_stage_pages.py` 检查发布白名单；`python scripts/stage_pages.py` 仅允许已明确的产物。线上验证与 file:// 验证分别记证，默认不公开部署。

## v0.2.2 实际执行增量

见 [T00 执行记录](../T00_EXECUTION_2026-12-10.md) 与 `evidence/t00-v0.2.2/`。独立逻辑6项、白名单5项（正常与优化模式）通过；新测试先红再绿。无完整依赖、构建、React 浏览器、实际 CI 或部署证据。`python -O tests/test_stage_pages.py` 额外回归发布安全检查；文件名白名单不能替代构建内容和许可审核。
