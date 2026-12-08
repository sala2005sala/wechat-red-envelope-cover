---
name: wechat-red-envelope-cover
description: 微信红包封面设计与制作。把一句话主题做成可直接上传微信红包封面开放平台的成套素材：封面图、封面挂件、气泡挂件、封面故事，含官方尺寸与体积规范、创意风格库、裁剪压缩脚本与交付自检。触发词：红包封面 / 微信红包 / 封面设计 / 红包皮肤 / 拜年封面。
---

# 微信红包封面制作

一句话输入，产出一套合规素材。核心是**先定调、再出图、后裁压、最后自检**，不是随便生成一张图就交。

## 0. 三条铁律

1. **规格只有一处权威**：尺寸与体积见 `references/dimension-specs.md`，本文件只写速查，两个文件冲突时以 `dimension-specs.md` 为准。
2. **主体不能进"開"按钮区**：封面图中心偏下有圆形按钮，主视觉与文字避开它，否则拆红包页直接糊掉。
3. **挂件中间必须透明**：气泡挂件中间 216px 是聊天窗口透出区，放任何像素都算废稿。

## 1. 规格速查

| 素材 | 尺寸 | 格式 | 体积 | 可编辑区 |
|---|---|---|---|---|
| 封面图（必需） | 957×1278 | JPG/PNG | ≤500KB | 全幅 |
| 封面挂件 | 1053×1746 | PNG 透明 | ≤300KB | 顶部 324px |
| 气泡挂件 | 480×384 | PNG 透明 | ≤300KB | 上 96px + 下 72px，中 216px 透明 |
| 封面故事 | 750×1250 | JPG/PNG | ≤300KB | 最多 5 张 |

> 平台规则会变，开工前核对一次 cover.weixin.qq.com 文档。视频/动态封面规格本技能不含，标注【待核实】。

## 2. 流程

### Step 0 需求确认（一轮问清，别分五轮）
用途（自用/社群/读者福利）、节点、主视觉主体、要不要挂件与封面故事、有没有必须出现的字。
用户说不清就问一句"发在什么场合、想让人第一眼看到什么"。

### Step 1 风格定调
从 `references/styles.md` 选 1–2 个风格引擎（如新海诚光影、Malika Favre 极简色块、国潮插画），说清"为什么选它"，给出 2–3 个方案让用户挑，不要自说自话直接开画。

### Step 2 出图
按 3:4 竖构图，分辨率 ≥1914×2556（成品 2 倍），原图存 `source/`。
- 节日主题：读 `references/festival-prompts.md` 取对应节点提示词骨架
- 通用主题：读 `references/prompt-templates.md` 的模板结构
- 提示词里必须写死：主体、色调、构图留白位置、禁止出现按钮区元素

### Step 3 挂件处理（需要挂件时）

**不要指望模型一次出对。** 直接让它按"上 25% / 中 50% / 下 25%"构图，彩旗、丝带、光晕的下缘通常会垂到 30%+，越过可编辑区；`resize_cover.js` 只会把越界区域涂透明，不会把造型挪回来，硬裁会把主体切坏。走三步：

1. **出通栏原图**：透明背景 PNG，横宽比对齐目标带（封面挂件约 3.25:1，气泡挂件约 5:1），元素铺满整条，不用管平台比例。
2. **分带重排**：`node compose_pendant.js <原图> hang|bubble`。脚本按 alpha 找边界，hang 压进顶部 324px，bubble 分上下两组分别塞进 0–96 / 312–384px，跑完自带安全区自检（必须输出 `0 ✅`）。
3. **压体积复核**：`node resize_cover.js <合成图> hang|bubble`，再确认一次安全区仍是零像素。

需要白底素材而非透明原图时，先 `remove_bg_enhanced.js` 去背景，再去第 2 步。

### Step 4 裁压
在 `scripts/` 下执行：

```bash
node resize_cover.js <原图> cover          # 957×1278 ≤500KB
node resize_cover.js <原图> hang           # 1053×1746 透明
node resize_cover.js <原图> bubble         # 480×384 透明
node resize_cover.js <原图> story          # 750×1250
node resize_cover.js <原图> all <输出目录>  # 一次全套
```

脚本自动居中裁剪、逐级降质压到上限、挂件强制透明安全区。首次使用在 `scripts/` 下 `npm install`（直连 GitHub 会超时，用镜像：`npm_config_sharp_binary_host=https://npmmirror.com/mirrors/sharp`、`npm_config_sharp_libvips_binary_host=https://npmmirror.com/mirrors/sharp-libvips`、`--registry=https://registry.npmmirror.com`）。

`scripts/` 分工：`resize_cover.js` 裁尺寸压体积；`compose_pendant.js` 挂件分带重排；`remove_bg_enhanced.js` 去背景；`generate_image.js` 仅备选（依赖上游接口）。

### Step 5 自检
按第 4 节 gate 逐项过，任一 FAIL 回 Step 2 重出图，不要用压图硬救。

### Step 6 交付
输出清单：文件名、尺寸、体积、自检结论、路径。提醒用户上传平台需认证定制方资质，这一步人工做。

## 3. 常见坑

| 现象 | 原因 | 处理 |
|---|---|---|
| 压完文字发虚 | 原图文字过细、压到 55% 质量 | 重出图，加粗字重、放大字号，别靠压图 |
| 挂件边缘被裁 | 内容超出可编辑区 | 按 324px / 96+72px 重新排布 |
| 去背景后边缘毛刺 | 发丝、烟雾、半透明材质 | 换硬边矢量元素，或手动修边 |
| 挂件造型被硬裁切坏 | 模型出图越界，脚本只涂透明不挪造型 | 先 compose_pendant.js 分带重排，再 resize_cover.js |
| 封面挂件整条过宽、被头像压住 | 顶部整宽铺满，拆红包页头像在左上 | 主体收窄到中间 60%，或改两侧悬挂 |
| 封面在气泡里被压扁 | 3:4 主体太靠边 | 主体居中偏上，四周留安全边距 |
| 用户要"自动发红包" | PC 微信不支持发红包 | 明确说明不可行，只做封面设计 |

## 4. 交付自检 gate

| # | 检查项 | 判定 |
|---|---|---|
| 1 | 封面尺寸 | 957×1278，偏差 0 |
| 2 | 封面体积 | ≤500KB |
| 3 | 挂件尺寸/体积 | 1053×1746、480×384，各 ≤300KB |
| 4 | 挂件安全区 | alpha=0，无残留像素 |
| 5 | 格式 | 挂件 PNG，封面/故事 JPG 或 PNG |
| 6 | 主体避让 | "開"按钮区无主体无文字 |
| 7 | 文字可读 | 手机宽度下可辨、不压边 |
| 8 | 风格同源 | 封面与挂件同一视觉体系 |
| 9 | 版权合规 | 无真人肖像、无未授权 IP |
| 10 | 清单完整 | 尺寸/体积/路径/结论齐全 |

详细审核口径见 `references/audit-standards.md`。

## 5. reference 路由（按需读，别一次全读）

| 文件 | 什么时候读 |
|---|---|
| `references/dimension-specs.md` | 定尺寸、查可编辑区、核对体积上限 |
| `references/audit-standards.md` | 交付前审核、平台驳回后排错 |
| `references/styles.md` | Step 1 选风格引擎、写风格描述 |
| `references/prompt-templates.md` | Step 2 拼提示词结构 |
| `references/festival-prompts.md` | 春节/中秋/生日等节点快速起稿 |

## 6. 来源

- 规格与脚本：`wuchubuzai2018/expert-skills-hub` → `wechat-red-envelope-cover-designer`
- 创意风格库：`huzhicheng/moonkite-skills` → `moonkite-wechat-hongbao`
- 两个上游均无 LICENSE 文件，属未明确授权状态，署名与来源已保留。详见项目 `03_来源与许可登记.md`。
