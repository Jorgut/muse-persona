<!-- skill-atlas:provenance
agent: Codex
written_at: 2026-12-30
task: eidoma-muse-handoff
project: EIDOMA
-->

# EIDOMA · 给缪斯的交接清单

**本轮请先盘点已有成果。** 请先回传清单、缺项和分歧，等双方核对后再补图。如果没有其他移交项，也请注明已核对的范围。当前尚未收到回执。

## 请优先补充

| 项目 | 仓库已见 | 需要确认 |
| --- | --- | --- |
| 五人 A–D 定稿 | [A–D 拼图与身高对位](../examples/core5-latest/) 和 [单人四视图](../examples/) | Masha、Katrina、Dasha、Vadim、Liam 是否各有 A、B 单图，C 白底及真透明原件，D 最终版本？逐人核对批准版本、QA 和已知偏差。 |
| E、F 历史素材 | 当前分支未确认有完整定稿 | 是否已有头部多角度、表情组、候选、废弃版本或测试结论？标明可复用部分，避免重复制作。 |
| 关联资料 | [样例数据](../site/explore/data.json) 和 [视频包规范](video-pack.md) | 如有尚未移交的角色设定修订、造型与角色映射、品牌文件、创作许可、QA 记录、其他分支或本地未提交成果，请列出差异。 |

建议每项返回一行。只填已知信息，未知项标为待核实。

> 角色 / 类别 / 版本或提交号 / 已批准、候选、停用或缺失 / 可共享的相对路径或标识 / 来源与授权范围 / QA 结果与遗留问题

参考图、外部设计案例的名称和链接、截图及竞品笔记均留在项目之外。仓库和交接记录只写 EIDOMA 的需求、决策和验证结果。保留已批准原件、素材来源和必要的许可声明。移交时用版本号或素材标识核对，不能用拼图裁片或网站缩略图代替单人原件。

## 约定的下一阶段

- 网站「角色设定图」按 A–F 六类规划。A 特写 68、B 证件照、C 标准肖像、D 全身四视图沿用 [第 33 条原则](../PRINCIPLES.md)。身高对位是多人附加图。
- E 头部多角度图、F 表情设定图为后续扩展。角度、表情数量及排版待样例验证。现行核心定稿条件仍为 A–D 齐全并通过第 34 条三轮 QA。
- 暂不增设 G。姿势、衣橱、动作与角色资料各自管理。保留 35 条原则、五人设定、黑紫金、Dasha C · GRAPHIC、批准原图、正式衣橱和 Explore 原型。
- 收齐回执后，Codex 先对照版本、来源及授权，列出可复用、缺失和冲突项。确认缺口后再安排补图。本轮不重绘、不覆盖、不合并、不部署。

## 接续与复核

交接起点为 `Jorgut/muse-persona` 的 `feat/eidoma-explore-site`，盘点基线 `53d9457`。请在回执中注明实际读取的分支与 HEAD。若有新提交，先比对差异，保留各自未提交内容。

[Explore 说明](../site/explore/README.md) · [原始交接](Masha_2026-12-30_EIDOMA-Explore-Site-Handoff.md) · [上次交接](Yaki_2026-12-30_EIDOMA-Explore-Site-Handoff.md) · [原型 QA](Yaki_2026-12-30_EIDOMA-Explore-QA.md)

[MCP 路线图](EIDOMA-OPEN-MCP-ROADMAP.md) 记录后续需求。现有五个工具尚未实现图像生成，账号隔离和文件访问限制仍待研发验证。

Codex 本地 Web V1 复核通过。35 个样例中 24 个有图，11 个为占位。离线版在 Chrome 的 1440×900 和 390×844 视口完成 Gallery、关联浏览与返回测试。真机、Safari、读屏及大量不同大图的长期性能仍待验。秀场和画册为独立设计提案。正式衣橱尚未接入。

```sh
git status --short --branch
git rev-parse HEAD
python3 -B site/explore/verify.py
node --check site/explore/app.js
```
