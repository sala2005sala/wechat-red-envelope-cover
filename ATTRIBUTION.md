---
tags:
  - 类型/技能说明
  - 状态/定稿
---

# 来源与许可（本项目内部登记）

本技能由两个上游 skill 合并而成，合并方式见项目 `../../00_SDD_项目主规范.md` 第 5 节。

| 部分 | 上游 | 仓库 | 许可证 |
|---|---|---|---|
| 规格、审核要点、提示词模板、裁剪压缩与去背景脚本 | `wechat-red-envelope-cover-designer` | `github.com/wuchubuzai2018/expert-skills-hub` | 仓库未附 LICENSE 文件 |
| 创意风格引擎库（`references/styles.md`） | `moonkite-wechat-hongbao` | `github.com/huzhicheng/moonkite-skills` | 仓库未附 LICENSE 文件 |

## 使用边界

- 可使用、修改、改造，产出自己的封面。
- 保留上游署名与来源说明。
- 两个上游均未附 LICENSE 文件，属未明确授权状态；对外分发或商用存在版权风险，由使用者自行判断。

## 未采用的上游内容

- 上游 B 的 `scripts/gemini_adapter.py`（依赖 Gemini 接口）未纳入，出图统一走本机图像生成能力。
- 上游 A 的 `generate_image.js` 保留为备选，默认不用（依赖其自带接口）。
