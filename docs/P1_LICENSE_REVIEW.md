# P1 媒体许可与真实性复核 v0.4
2026-12-09｜源仓库固定 `774a84cf341cc80416601eada8a3548add0dab64`，所有仓库路径相对于 [AI-Coding-Video 固定提交](https://github.com/Chans-gh/AI-Coding-Video/tree/774a84cf341cc80416601eada8a3548add0dab64)。研究性许可登记，不构成法律结论。仓库 README/ LICENSE 已在前轮核阅：文字、代码和仓库渲染样片声明 MIT；原素材须遵守各自许可。MIT 通知随本轮取得的文本原件附带。不能把授权给原项目的权利推定为新产品再分发权。

## 1. 25种精选 T/G 样片的素材清单复核
下表为已见仓库 `assets.json` 许可声明及实际来源记录，非逐份外站原件核实、非观看结果。25/25 已核阅（前轮9份，本轮补16份）。源链接可用固定提交下 `samples/<ID>/assets.json` 定位；表中 SHA 为此次读取或前轮已记录的 Git blob SHA，不是视频文件 hash。源文件未取得时不得宣称许可全部通过。

| ID | 原素材类型/许可声明及复核注意 | assets.json Git blob（本轮新增） |
|---|---|---|
| T-002 | NASA 口播视频/原声；CC0 chill-lofi-inspired；重复 talk.mp3 行按实际入出点分开；NASA 肖像/不背书条件 | 前轮已读 |
| T-009 | 自有录屏MIT、公开音色合成MIT、CC0 menu-music；区分真实界面与模拟 | 前轮已读 |
| T-010 | NASA 夜景、LOC Broadway 照片「无已知版权限制」非无条件授权、Natural Earth城市数据、CC0 enchanted-tiki-86；不是用户旅行实拍 | 8cda01173e2cfbce61708c69d7408562476ad524 |
| T-013 | NASA Artemis I 多机位视频/原声、同步数据，JPL Horizons 星历，CC0 background-space-track；检查同步原件与实际机位 | 3f122bbd3b34e4aafcdfca8fd73ef01ba3d4974a |
| T-016 | NASA Bob Behnken 访谈及剪辑数据，CC0 another-space-background-track；只按原话引用 | 1b9f6bfabde6d84866216814a89963e5bbfc097f |
| T-018 | NARA 519904 原照/估计深度图公共领域声明；CC0 breves-dies-hominis；后者有拉丁歌词人声，勿当纯器乐；照片推镜非真实新视角 | 前轮已读 |
| T-021 | Poly Haven marble_bust_01 CC0模型派生环绕和视图、相机JSON MIT、splats CC0声明、CC0 progress；重建不等于实景真人摄影 | c44fd070530f8ffe3ed3f7b60f0fc13dadeecb92 |
| T-022 | 美国国防部影像及遮罩，Internet Archive FedFlix CC0 声明；具体条目许可需回查 | 95fba12224374c260b1bed3aacfa642c1f5d032e |
| T-023 | NASA 同发射影像及追踪数据公共领域声明；标注准确性需播放核对 | 16a5e61dac3212d6e949c538f57f23eb2a68a6a4 |
| T-025 | NASA EOL 轨道录像公共领域声明；具体录像仍需定位 | 前轮已读 |
| T-029 | 模拟经营CSV MIT、旁白合成MIT、CC0 progress；已取得CSV并校验；音乐来源页未成功打开 | 前轮已读 |
| T-033 | 维护者原创无标道具图、模拟对比数据MIT，旁白合成MIT、CC0 menu-music；不当真实产品测评结果 | a67373a88156ac13f6920a6cebaa6be0325c58fc |
| T-034 | 程序生成泵模型 glTF/bin、教学参数MIT、合成旁白MIT、CC0 progress；已取得参数，模型实体未取得；非真实产品参数 | 前轮已读 |
| T-035 | NASA talk/原声、图解结构数据MIT、CC0 chill-lofi-inspired；同源切取 | 8340ded79a54457909a368392604b11dab32bcb0 |
| T-039 | 自有控制台录屏及SOP JSON MIT，合成旁白MIT、CC0 menu-music；已取得SOP，示例命令不得执行 | 3568dab21581d129b801746c7c306fd71a94e14f |
| G-003 | hero.jpg/dolly.mp4 AI生成MIT、CC0 moon-chime；虚构品牌卖点 | 6a2b01428e55bf4d74e3fd721734503606784536 |
| G-005 | 定妆图、场景图、动态片段、配音AI生成MIT；CC0 anime-esque-intro-outro-theme | 9dd8de32cd87c0fd06eb406b0a485a6fd577cf3f |
| G-010 | town/night/vo AI生成MIT、CC0 lofi-compilation；不是旅行记录 | cd013eca64b22f75bbc046b4e61db2c0707b2fa9 |
| G-016 | 分镜图、生成视频、旁白MIT、CC0 breves-dies-hominis；分镜与成片不同 | e9a489381bd87bd575a991602a4625efc805fec6 |
| G-022 | kiwi/apple图、视频及原声均AI生成MIT；可作合成音画参考，非真实录制ASMR | 8fc94c285dfc91cca9578d9062b3716028433106 |
| G-025 | raw.jpg、relight_ice/neon.jpg、relight.mp4 均标AI生成MIT；标题“实拍产品AI换景”与清单冲突，按合成换景技法处理；不得作为实拍证据或单变量光照实测 | 2d6ed9ffc1a73e6aab224a489a1c38099d509f35 |
| G-038 | AI图/视频/配音MIT、CC0 doodle-menu-like-song；同脚本不同画风不等于仅变单一参数 | 前轮已读 |
| G-041 | 原创数字人锚定视频/原声AI生成MIT；CC0 chill-lofi-inspired、interface-sounds、swishes-sound-pack；合成问答 | acf85c954578e026a87f39ccbfff43a84c725c2b |
| G-043 | 数字人远中近视频及原声、环境生成片MIT；CC0音乐声明；非真人多机位 | 前轮已读 |
| G-047 | 错误/正确/复检生成视频、跟踪数据/配音MIT，CC0音效音乐；非真实器材实验 | 前轮已读 |

## 2. 风格包及完整案例
| 原资源 | 本轮核阅结果 | 处置 |
|---|---|---|
| dark-keynote | meta.json f5d8d0166fc235b71e569f9b8e0d4e783cc3ad40，三品牌色；代码渲染 MIT 总声明，45种整屏分镜为 README 口径，meta parts 总数56含其他层；未审每份字体依赖 | 优先候选；播放、字体/代码再利用权限独立核验 |
| news-brief | demo/assets.json faa944b6e5e6e23dff1a9787da3c087880fe0176，78条素材记录；LOC Highsmith照片/历史报纸、NASA、USBR、Natural Earth、AI配音、CC0音效 | 照片权利页与再分发条件逐份核实；不要将示意标题当事实 |
| style-swap | demo/assets.json 7b5a0f76b98b7ee719d06e78c0ea831704b6885e，105条；48张AI镜头图+3底纹、合成旁白、CC0音乐/音效 | 核对源图及版本，确认实际画风差异 |
| course-first-video | assets.json 95319e4232059ca489112a932f88bf2887901898，38条；AI、代码、录屏、NARA照片/深度、NASA、NOAA、CC0音乐 | 优先作为完整教学案例，原件未下载，逐项检查 |
| news-artemis | assets.json 2216046ef26d3769a48698c50828f0ad613214c4，35条；NASA多媒体与JPL数据、AI、CC0音乐 | 优先观察已有剪辑与混合素材；核实真实事实、第三方权利、AI标识 |
| shop-handbag | assets.json 511d7a9e2c46160099972eabb2e48ee6b7be45cb，72条；维护者自有品牌素材、模特及商品图，部分生成素材只标“本案例使用” | **默认禁止自动下载与离线再分发**，待品牌/人物/生成素材用途和授权确认；可记录公开案例入口，不能把公开展示视为再分发许可 |

## 3. 外部原始权利页面：本轮实际取得的证据
| 出处 | 实际看到的授权信息 | 未完成事项 |
|---|---|---|
| [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) L246–263 | 美国政府NASA内容一般可用于信息/教育用途，须注明NASA来源，不暗示背书；第三方版权及商业使用有边界 | 不逐文件自动许可，核对NASA条目、标记、肖像及使用场景 |
| [Poly Haven license](https://polyhaven.com/license) L51–65；[marble_bust_01](https://polyhaven.com/a/marble_bust_01) | 官方资产 CC0、具体资产页可访问 | 派生 splats 和文件是否同源仍需验证 |
| [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/) L17–20 | 官方地图栅格/矢量数据为公共领域 | 实体数据版本、坐标/统计准确性 |
| [Chill lofi inspired](https://opengameart.org/content/chill-lofi-inspired) L93–95 | 原始作品页显示CC0 | 实际mp3是否为相应源文件 |
| [Menu Music](https://opengameart.org/content/menu-music) L89–91 | 原始作品页显示CC0 | 同上 |
| [Interface Sounds](https://opengameart.org/content/interface-sounds) L95–97 | 原始作品页显示CC0 | 具体音效源及加工 |
| [Swishes Sound Pack](https://opengameart.org/content/swishes-sound-pack) L109–111 | 原始作品页显示CC0 | 同上 |
| [Breves dies hominis](https://opengameart.org/content/breves-dies-hominis) L84–86、113 | CC0、人声独唱，非纯器乐 | 实际音轨与听感 |
| [Doodle menu like song](https://opengameart.org/content/doodle-menu-like-song) L75–77 | CC0 | 文件对应 |
| [moon chime](https://opengameart.org/content/moon-chime) L89–91 | CC0 | 文件对应 |
| [Progress](https://opengameart.org/content/progress)、[LOC Broadway](https://www.loc.gov/item/2016815975/)、[NARA 519904](https://catalog.archives.gov/id/519904) | Progress/LOC条目未成功打开；NARA只返回网页壳，未取得权利字段 | 保持待核；其他 OGA/LOC/NASA/NOAA/USBR/FedFlix 具体条目也未全部逐份外部复核 |

源许可声明和外部原始许可页的检查是不同等级；实际字节、媒体内容、第三方权利链、模型服务条款及最终使用范围仍未完成独立核实。所有视频均未获得播放验收证据。未新做任何视频、图片或音频。
