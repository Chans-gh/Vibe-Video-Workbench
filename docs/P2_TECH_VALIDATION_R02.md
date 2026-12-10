# P2 技术验证第02轮
日期：2026-12-10。一次性探针，不是生产组件。

## 实际检查
- Node v22.16.0、TypeScript 5.8.3（本地已有）。`npm view react@19.2.0 version --fetch-retries=0 --fetch-timeout=5000` 返回 EAI_AGAIN，无法解析 registry.npmjs.org；发现 nbclassic 附带 React 16.0.0、React DOM 16.0.1，不用这些旧版本代替现代 React。19.2.0 仅为联网探测版本，不是正式选型。
- 已读取 AI-Coding-Video 固定提交 774a84cf341cc80416601eada8a3548add0dab64 的 samples/lib/lib.js 第1–140行，blob 915a67edc4837f6bdcc21429a1e9de397d9922ca。全局画幅来自 URL；缓动数学函数可脱离该运行时复用。将 clamp、eOutCubic、eInOutCubic、eOutBack 表达式适配为类型明确的函数，保留 MIT 通知；新增 linear 对照。未移植原仓库播放器、Motion、Three 或 GPU 资源。
- `tsc --strict --target ES2020 --module none --outFile dist/adapter.js src/adapter.ts` 成功；`node --check dist/adapter.js` 成功。产物为经典脚本 namespace，不是 React bundle。没有运行时网络依赖的设计，但浏览器断网实际加载未成功验证。
- `node --test tests/adapter.test.cjs`：9项通过，0失败。真实执行 JS；时钟为可控模拟，非实测浏览器性能。包括缓动边界、反复seek确定性、独立参数/尺寸/时间、重复播放防重、seek停止、dispose清理、结束停止、非法更新原子拒绝、T-029四季度数据。源数据合计98.0；仅为模拟数据，未在本轮画布展示。测试日志随包。
- `python tests/browser.py` 实际启动 Chromium 144.0.7559.96，offline=True，打开 file URL 返回 ERR_BLOCKED_BY_ADMINISTRATOR，退出1，DOM断言未执行；未改安全策略。双击验收、浏览器帧循环/性能、资源释放均待验证。

## 可复现操作
开发者进入 spike 目录，执行上述 tsc 与 node --test；浏览器测试需 Playwright 和可用 Chromium（路径按平台调整）。普通用户仅解压后打开 spike/dist/index.html；双实例 A/B 可改变缓动、定位、播放、卸载和重新挂载，暂未验证用户实际浏览器。页面是技术探针，不是 UI 设计稿。不要把旧探针22项和本轮9项相加作为完整产品验收。原26项E2E仍待真实环境执行。

## 下一次真正的方案B验证
取得许可的现代 React/React DOM、TypeScript 和构建工具；版本锁定、许可证清单、开发与交付目录分离。用相同适配器和同一套领域用例搭建 React host；useEffect 负责挂载/清理，DOM宿主与画布尺寸实例独立，帧状态不每帧回写 React。构建单入口经典脚本与本地CSS；编译期聚合内容；检查无运行时import、CDN、必需fetch、远程字体、动态chunk。该方案须验证而非预定成功。真实断网双击、路径移动与中文空格路径、两个实例切换、卸载与重新挂载、任务JSON保存/恢复、Brief导出、缺失媒体降级。将资源加载、字体、3D/glTF及音视频单列。保持A对照。若无法通过不锁定B。P3设计可并行，P4正式实现仍待架构与体验批准。
