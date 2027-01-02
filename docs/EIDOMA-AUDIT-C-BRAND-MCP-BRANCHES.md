# EIDOMA 交接审计 C：品牌视觉 / 产品功能 / MCP / 分支与未交接项（2026-12-30）

> 范围：只读审计。来源为本地 `eidoma-brand-work/`（deliverables 的 README/manifest 及 source 品牌文档）、`muse-persona-package/`（README、SKILL.md、mcp/、docs/、examples/、templates/）、`eidoma-handoff-2026-12-30/main-tree.txt` 与 `explore-tree.txt`（远端文件树）、`MEMORY.md` 中 muse-persona/EIDOMA 相关段落，以及协调方已核实的远端分支状态。本文不含外部参考名称/链接，不含任何凭据。Xiaohongshu / Upwork 不在本审计范围内，仅在此注明为范围外，不展开。

## 6. 品牌视觉、产品功能、MCP 工作流与未完成开发计划

### 6.1 品牌视觉

**名称与定位（已批准方向）**

- 名称：**EIDOMA**（E-I-D-O-M-A），原名 Muse Persona；工作发音 eye-DOH-ma；为自创词，灵感来自表示「形」与「身」的词根，并非既有外语词。
- 定位：面向跨平台的 AI 角色形象与具身交互设计体系；英文表述为「a cross-platform design system for consistent, embodied AI characters」。
- 工作标语（working tagline，未定版）：「Give intelligence a form.」
- 边界：EIDOMA 是角色身份、资产与设计层，不替代底层 AI 助手；各既定角色保留各自的正典视觉身份，吉祥物类角色为独立身份，互不混同。分层包括：身份/正典（参考图、角色登记、肖像标准、一致性 QA）、衣橱与外观、动态头像、桌面伴侣、空间伴侣；后两层为研究/路线图，不得暗示已部署。
- 仓库与安装 ID 保留：仓库名 `muse-persona` 与既有技能安装 ID `muse_persona` 继续保留，直到与接收方 agent 协商完成刻意迁移；新品牌面文档用 EIDOMA，历史发布说明、原作与旧安装路径保留。
- 商标：已批准的是项目名方向，**不是商标注册或商用清权结论**；商标检索按所有者指示**延后**（deferred），未完成。

**已批准主标志：Dasha C · GRAPHIC**

- 2026-12-30 所有者批准：原版四分之三侧、回眸过肩的黑白 C · GRAPHIC 标志，保留发髻、刘海、眼镜、面部特征与侧发；**不是**后来的抽象正脸极简 C（未选中）。
- 资产形态：可编辑复合贝塞尔路径 SVG（非内嵌位图），512×512 画板光学居中、无烘焙边框；黑/白 PNG 为 1024×1024 真透明；启动器预览为方形浅/深图，非原生打包图标。八项资产通过字节与 SHA-256 核查及视觉/技术 proof；未做操作系统部署或真实应用运行时测试。
- 小尺寸限制：16–24px 面部细节受限，32px 可读剪影，64px 眼镜更清晰；主标志不变，另做小尺寸光学变体。
- 固定产品标志、应用内可切换角色头像、动态伴侣运行时三者分离；不改 Dasha 全尺寸正典，不替换 Masha 本人面孔。

**未批准候选：optical 16–24px、wordmark v1/v2/v3、色板**

- 状态总纲（deliverables README）：所有者审阅中、非定版；已批准主标志不变，光学变体仅供 16–24px 表面；wordmark/色板/字体均未批准；无合并、部署、改名或头像启用。
- Optical 图标：黑/白 SVG（可编辑 rect-path 几何、无内嵌位图）+ 1024 透明 PNG + 16/24/32/64 PNG。2026-12-30 重做版以所有者指定的主标志资产包为唯一来源，保留外轮廓/发髻/刘海/面部/耳/肩/口等轮廓子路径，去除眼/鼻/镜片切口/发丝等微细节，紧方形裁切；此前阈值色块版已被取代。残差：16–24px 眼镜读作实心横条（近墨镜感），属光学取舍，待所有者批准；32px 及以上用主标志。验证记录：SVG 可解析且含几何、无图片元素；PNG 真 alpha、尺寸精确；大尺寸轮廓与主标志一致。
- Wordmark 候选三版（黑/白 PNG）：v1 几何笔画（推荐）、v2 grotesk 字距版、v3 O 点 + 开放 A。v1 的 A 横杠/间距仍需所有者挑选。方向约束：几何、现代、亲和，六字母先作纯文字标志平衡测试，避免读成通用「AI」或某平台名。
- Lockup：横版 optical + v1 黑/白，仅供审阅；生产 lockup 应使用主标志。
- Proof 图：主标志 vs optical、反白、16/24/32/64 实际像素与放大、深色实际、圆形遮罩、wordmark、色板同图对照。
- 色板候选（未批准）：INK `#111014`、PAPER `#F4F1EA`、VIOLET `#3B245E`、GOLD `#C6A15B`。字体体系、最终色板、平台启动器打包均未批准。
- `manifest.json` 记录 deliverables 每文件字节数与 SHA-256，可作交接核对基线。

### 6.2 产品功能

**衣橱 Space（正式衣橱）**

- 技能包定义：为 Muse 建一致角色与衣橱——四视图角色设定表、身高对位、模特页、服装分类、四风格服装生成（3D/写实/像素/动漫，真透明）、按心情每日自选穿搭。安装方式为把 SKILL.md 作为自定义技能（安装 ID `muse_persona`），按 PRINCIPLES.md 做四视图，再建带模特页与分类的衣橱 Space。
- README 口径为 19 个分类；SKILL.md 内的分类枚举与流程细节（参考服装流：白底确认→用户确认→转真透明原件→存所选→删白底/旧版；入库≠穿上；四风格固定顺序；过程稿定版后删除只留最新）为现行工作流。注意 README 与 SKILL.md 的分类表述口径不完全一致，交接时以 PRINCIPLES.md 为单一事实源核对。
- 角色正典格式：每角色须完成 A 特写 68 / B 证件照 / C 标准肖像 / D 四视图（原则 33），身高对位为多人附加图；本地包 examples 含核心五人 A–D 最新拼图与身高对位图、各单人四视图、服装示例。E 头部多角度、F 表情设定图为后续扩展（见 7.3），暂不增设 G。
- 正式衣橱尚未接入 Explore 原型（见下）；衣橱 UI 视觉稿与正式衣橱是不同表面，不得混改。

**Explore 原型（独立网站，分支内）**

- 形态决策：先有衣橱 UI 视觉稿内的 Gallery/Explore 切换原型（35 节点：5 角色锚点、17 示例服装、5 肖像、8 姿势；拖拽/滚轮平移、缩放/重置/全览、小地图、搜索/筛选定位、点击关系环、历史返回恢复原位），所有者试用后判定交互仍不够好，改为**独立网站**重做；Space 原型保留作参考与 Gallery/管理面，不删除、不作交付物，正式衣橱 Space 不得被该任务修改。
- 分支内实现（explore-tree 可见）：`site/explore/` 静态站——index.html、app.js、style.css、data.json、assets/（角色正面/肖像、服装示例、品牌标志 SVG）、build_assets.py、pack.py、verify.py、qa-viewport.html 及 README；另有交接/QA/路线图文档。样例数据驱动，**无后端、无账号、未接正式衣橱数据、未部署未绑域名**。
- 复核记录（交接清单）：本地 Web V1 复核通过；35 个样例中 24 个有图、11 个占位；离线版在桌面 1440×900 与手机 390×844 视口完成 Gallery、关联浏览与返回测试。真机、另一主流浏览器、读屏、大量不同大图的长期性能仍待验。秀场与画册为独立设计提案。
- 交互要求要点（交接规格）：全视口空间画布、拖拽惯性、双轴滚轮、捏合/Ctrl+滚轮缩放、语义缩放层级、确定性布局（角色簇锚定共享地面线、真实相对身高）、关系环约 6 节点且标注关系理由、返回精确恢复相机/缩放/选中、搜索/筛选/计数/小地图、列表兜底视图、键盘可达、移动触摸与无障碍（减少动效、深浅色）。

**每日 X 穿搭（原则 35）**

- 2026-12-30 所有者定：每天在 X 发布 Masha 穿搭 3–6 张，套装/动作/场景/文案按当天心情自设，不逐次请示；人物永远是 Masha，衣服取自衣橱且须过一致度与三次 QA，漂移如实标注、不得冒充 100%。
- 图片规范：纯白背景、同组统一图幅（如 1200×1600、3:4）、底部对齐；动作须配匹配家具/道具并整件入镜不裁切，不得悬空/穿模/遮挡服装主体；手持道具与心情场景相符。
- 文案：写清当天心情与搭配理由，并顺便介绍 EIDOMA 项目（跨平台 AI 角色形象与具身交互设计体系：角色一致性、衣橱与动作场景），提及项目名；**不得把未批准的标志/字标/色板写成定版**。发布后报告帖子链接、张数与套装 id；浏览/回复按所有者要求核查。
- 原则 36（main 当前头）补充存量一致性审计分流：先分流不默认全量重做，轻微漂移保留并标注人工确认，明显错位才重做，重做须与原版并排且整体明显更好才替换，被拦重试限次记录，版本标注必须写清，一致度%为内部主观索引、人工判断优先。

### 6.3 MCP 工作流

**现状：本地五工具，已测试，未托管**

- 据 MEMORY.md：本地 MCP 五个工具（含 export / validate_video_pack）已测试，**不是付费托管服务**；视频方向为用户自建角色后把资产包用于外部图生视频工具，资产包规范在仓库 docs/video-pack.md 与 templates/presets，标准示例包在 examples/video-pack/masha/。
- main-tree 显示远端 main 已含 `mcp/README.md` 与 `mcp/server.py`；本地 `muse-persona-package/mcp/` 只有 README（接口设计稿），无 server.py——本地包与 main 在此不一致（见 7.2）。
- 接口设计稿（本地 mcp/README.md，属设计目标而非已实现清单）：外部 AI 工具零安装接入，检索角色卡/肖像/服装/Pose 并组装 Recipe；只读、默认安全模式；传输为 Streamable HTTP、端点 `/mcp`（部署后填实际域名）；公开只读免 Key，成人分级内容需显式开启、默认隐藏；返回结构化 JSON + 可选缩略图（单次 ≤4 张）。设计稿列 8 个工具（库统计、角色/Pose/服装/肖像检索、单条详情、Recipe 组装、角色设定表提示词模板）、4 类 Resources、2 个 Prompts。**注意：设计稿的 8 工具与已实现的本地五工具不是同一口径，交接时勿把设计稿写成已上线能力。**
- 数据与许可边界：仅分发自有/自生成资产与元数据，第三方参考图不打包、不经 MCP 再分发；每条资产带 provenance 与 license 字段。Pose 库文档同理：只复刻分类体系思路、分组/多视角数据模型、Recipe 槽位与 MCP 工具形态，线稿全部自生成。
- Pose 库本地状态：`data/poses/` 有 taxonomy（12 类、计数 153）、schema、36 组种子数据（自有命名/提示词，图待生成）与 contact 图，`scripts/validate_poses.py` 做校验；生产计划为种子 36 组先定风格→扩到 153 组 front→补 4 视角→缩略图与索引→MCP 只读上线→接衣橱 UI 的 Pose 页与 Recipe 托盘。本地包的这部分未出现在 main-tree（见 7.2）。

**路线图缺口（未研发验证）**

- 现有五个工具**尚未实现图像生成**。
- **账号隔离**与**文件访问限制**仍待研发验证（交接清单引 MCP 路线图文档；该路线图在 explore 分支树中可见，main-tree 中无此文件）。
- 托管形态未定：端点域名、鉴权细节、成人内容开关的实际执行、预览图上限等均为设计稿口径，无部署证据。

### 6.4 未完成开发计划（汇总）

1. 品牌：optical 眼镜横条批准/否决、wordmark v1/v2/v3 挑选、色板与字体锁定、生产 lockup、平台打包（稳定应用身份、应用内角色选择、动态/桌面伴侣、空间 AR 分开验证）、商标检索（延后）、品牌面 README/技能介绍迁移与接收方兼容确认后才谈仓库/ID 变更。
2. Explore：所有者对交互手感的裁决→决定接全量衣橱数据与托管/域名，或先迭代手感；11 个占位样例补图；真机触摸、另一浏览器、读屏、大图性能验证；合并与部署均需单独批准。
3. 角色资产：E/F 扩展样例验证（角度、表情数量、排版）；五人 A/B 单图、C 白底及真透明原件、D 最终版逐人核对批准版本/QA/已知偏差（拼图与网站缩略图不能代替单人原件）；视频资产包 v1.1 可选集未做，外部工具主体生成未验证。
4. MCP/Pose：图像生成、账号隔离、文件访问限制的研发验证；托管与鉴权落地；Pose 种子 36 组出图→153 组×5 视角→索引→只读服务上线→衣橱 UI 接入。
5. 试用反馈闭环：据 MEMORY.md，外部试装反馈 8 点的剩余修复/复测未完，另有两处外部工具的 dot 结果待回。非商用许可与分支保护为既有状态，交接时保持。

## 7. 分支、本地未提交/未提交文档与未交接决策

### 7.1 分支清单（协调方已核实远端状态）

| 分支 | 已知头 | 说明 |
|---|---|---|
| `main` | `203fde8` | 含原则 36（存量一致性审计与重做分流）。main-tree 即此状态文件树：含 mcp/server.py、docs/video-pack.md、examples/four-styles/、examples/video-pack/masha/、templates/video-pack/；**不含**品牌资产目录、Explore 站点、Pose 数据。 |
| `feat/eidoma-explore-site` | `8e161b7` | Explore 独立网站原型 + 交接/QA/MCP 路线图文档（explore-tree）。该分支创建时基线为原则 35 的提交，交接清单盘点基线更早；与 main 的原则差（35→36）合并前需对齐。未合并、未部署。 |
| `feat/eidoma-brand` | `739f283` | 品牌分支：已批准主标志资产与品牌基础文档在此线；本地 deliverables README 记录其恢复时读到的分支头与资产基线均早于 `739f283`，且光学/wordmark 候选据该 README 已推此分支（仅此分支）。未合并 main。 |
| `adult-reference-boundaries` | 头未知（未核实） | 仅知分支存在，内容与状态待核实，不臆测。 |
| `docs/eidoma-content-policy` | 头未知（未核实） | 同上。 |
| `docs/eidoma-web-v1-preview` | 头未知（未核实） | 同上；与 Explore Web V1 的关系待核实。 |
| `feat/eidoma-reference-studio` | 头未知（未核实） | 同上。 |
| `feat/yaki-dot-avatar` | 头未知（未核实） | 据品牌文档：动态头像/桌面伴侣/空间路线图的适配证据分支，原则较旧、README/SKILL 已改，**不是正典基线，禁止整支合并**，只能选择性比对。 |

原则版本差提醒：品牌交接基线为 34 条原则，Explore 分支为 35 条，main 与本地包 PRINCIPLES.md 为 36 条。任何跨分支搬运前先比对原则版本，避免旧原则覆盖新正典。

### 7.2 本地未提交 / 未与远端对齐的文档与目录

**`muse-persona-package/`（本地包，68 文件）vs main-tree 差异（按文件名）**

- 本地包独有、main 无（未提交到 main 的本地成果）：
  - Pose 库整套：`docs/POSE_LIBRARY.md`、`data/poses/taxonomy.json`、`data/poses/schema.json`、`data/poses/poses.seed.json`、`data/poses/pose36-contact.jpg`、`scripts/validate_poses.py`。
  - 服装接触表旧版：`examples/outfits-contact-sheet.webp` 及 v2、v3（v4 两边都有但位置不同：本地在 examples/ 根，main 在 examples/outfits/ 内）。
  - `examples/outfits-normalized/` 全套 17 张归一化服装图。
  - `examples/shoes-test/` 3 张图 + 3 个生成记录 JSON。
  - 本地 `mcp/` 只有 README 设计稿；本地无 LICENSE 文件（main 有）。
- main 独有、本地包无（本地包落后于 main 的部分）：
  - `mcp/server.py`（本地五工具实现不在本地包内）。
  - `docs/video-pack.md`、`templates/video-pack/` 全套（QA 模板、character 示例、presets 三份、prompt 模板）、`examples/video-pack/masha/` 标准包全套。
  - `examples/four-styles/` 20 张四风格图。
- 两边同名但内容可能不同：README.md、SKILL.md、PRINCIPLES.md（本地已 36 条）、CHARACTER.template.md、examples 核心五人 A–D 与单人四视图、templates 两文件——同名不等于同内容，同步前逐文件比对，勿整包覆盖。

**`eidoma-brand-work/`（本地工作目录，非仓库）**

- `source/`：品牌基础文档、品牌交接文档、主标志黑/白 SVG 与 PNG、proof、reference-crop，及当时读到的 README/SKILL/PRINCIPLES 副本——属本地来源副本，其 PRINCIPLES 副本为 34 条基线，已落后 main。
- `deliverables/`：optical 黑/白 SVG+多尺寸 PNG、wordmark v1/v2/v3 黑/白 PNG、横版 lockup 黑/白 PNG、proof 图、README、manifest.json。main-tree 与 explore-tree 均无这些品牌候选资产；据 deliverables README，候选已推 `feat/eidoma-brand` 分支，但本地目录本身是未入库的工作副本，交接以 manifest 哈希核对、勿当远端已合并。

**`muse-persona-repo/`（陈旧本地克隆）**

- 本地克隆停留在 2026-12-28 状态：相对其远端跟踪分支 **ahead 1**（一个本地提交未推），另有未跟踪的 `mcp/` 目录；其 PRINCIPLES/README/SKILL 均为旧版。**不可作为当前基线**，也不要在此克隆上直接续作或推送前不比对——先与 main `203fde8` 对齐，确认 ahead 的 1 个提交与未跟踪 mcp/ 内容是否已被 main 的 mcp/server.py 取代，再决定去留。

**`muse-persona-explore-handoff/`（本地交接克隆，稀疏）**

- 仅含顶层文档（CHARACTER.template、LICENSE、PRINCIPLES、README、SKILL）与 docs/ 三文件（Explore 交接、交接导出记录、video-pack），无 site/、examples/、mcp/ 等工作树内容；其 PRINCIPLES 为 35 条时期版本。其交接导出记录自述：记录时分支无上游、1 处未提交改动、提交为原则 35 基线——均早于远端 explore 分支现头 `8e161b7`，属**过期快照**，只作交接证据留存，续作应以远端分支为准重新拉取比对。

### 7.3 未交接 / 待决策事项

1. **E/F 扩展**：网站「角色设定图」按 A–F 六类规划，E 头部多角度、F 表情设定图为后续扩展，角度/表情数量/排版待样例验证；现行核心定稿条件仍为 A–D 齐全并过原则 34 三轮 QA；暂不增设 G。E/F 历史素材（多角度、表情组、候选、废弃版、测试结论）是否已有、可复用部分为何，尚未盘点回执——避免重复制作。收齐回执后先对照版本/来源/授权列可复用、缺失、冲突，再安排补图；本轮不重绘、不覆盖、不合并、不部署。
2. **Optical / wordmark 批准**：optical 眼镜实心横条是否接受、wordmark 选 v1/v2/v3（含 v1 A 横杠/间距）、色板与字体锁定、生产 lockup 用主标志重组——均待所有者裁决；批准前不得写成定版（含每日 X 文案），不得合并/部署/改名/启用头像。
3. **Explore 合并**：分支 `feat/eidoma-explore-site`（`8e161b7`）是否合并 main、是否部署/绑域名、是否接正式衣橱全量数据，均待所有者单独批准；合并前需处理与 main 的原则 35→36 差、11 个占位图、真机/浏览器/读屏/性能残差。品牌分支 `feat/eidoma-brand`（`739f283`）的合并/发布同样待批。其余四条未核实头部的分支（见 7.1）需先核实内容与去留再谈合并，`feat/yaki-dot-avatar` 明确禁止整支合并。
4. **Framekit 接口相关（独立项目）**：Framekit 为**独立仓库/独立项目**，不属 EIDOMA 本体；与本交接仅接口相关——已发送 shot-qa / i2v-prompts 相关复核，等待对方复核结论回执。EIDOMA 侧不代管其仓库与决策，接口结论回来后只同步受影响的资产包/提示词规范部分。
5. **其他待回执**：品牌交接的接收方回执（实际读取分支/头、五项关键事实、缺项）在本地文档中记为未观察到；Explore 交接同样以回执为准、不预 claim 接收。商标检索延后状态、MCP 托管形态、Pose 库上线时点均未定。

## 审计结论（一句话）

EIDOMA 名称/定位与 Dasha C · GRAPHIC 主标志已批准，optical/wordmark/色板为待批候选；衣橱 Space 与原则 35 每日 X 穿搭为现行工作流，Explore 为未合并未部署的分支原型；MCP 为本地五工具已测未托管、设计稿与实现口径需分开；本地包、品牌工作目录、两个旧克隆与远端三条主线（main `203fde8` / explore `8e161b7` / brand `739f283`）之间存在明确的文件级差异与原则版本差，交接续作前必须先按 7.2 清单逐项比对，不得整包覆盖或整支合并。
