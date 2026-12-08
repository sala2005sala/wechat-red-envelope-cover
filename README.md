---
tags:
  - 项目/微信红包制作
  - 技能/红包封面
  - 状态/定稿
---

# wechat-red-envelope-cover｜微信红包封面制作

一句话主题进，成套合规素材出。带官方尺寸与体积规范、创意风格库、裁剪压缩与挂件重排脚本、交付自检闸门。

## 能产出什么

| 素材 | 尺寸 | 体积 | 格式 | 说明 |
|---|---|---|---|---|
| 封面图 | 957×1278 | ≤500KB | JPG/PNG | 必需，3:4 竖版 |
| 封面挂件 | 1053×1746 | ≤300KB | PNG 透明 | 仅顶部 324px 可编辑 |
| 气泡挂件 | 480×384 | ≤300KB | PNG 透明 | 上 96px + 下 72px 可编辑，中 216px 必须透明 |
| 封面故事 | 750×1250 | ≤300KB | JPG/PNG | 最多 5 张，3:5 竖版 |

规格以 `references/dimension-specs.md` 为单一事实源；平台规则会调整，开工前建议核对 `cover.weixin.qq.com`。

## 安装

把整个目录放进技能目录即可：

```bash
cp -R wechat-red-envelope-cover ~/DoubaoWork/skills/
```

脚本依赖 `sharp`，首次使用在 `scripts/` 下安装。直连 GitHub 拉 libvips 会超时，走镜像：

```bash
cd scripts
export npm_config_sharp_binary_host="https://npmmirror.com/mirrors/sharp"
export npm_config_sharp_libvips_binary_host="https://npmmirror.com/mirrors/sharp-libvips"
npm install --registry=https://registry.npmmirror.com
```

## 用法

流程：需求确认 → 风格定调 → 出图 → 挂件处理 → 裁压 → 自检 → 交付。详见 `SKILL.md`。

```bash
# 裁尺寸压体积（封面/挂件/故事，或一次出全套）
node resize_cover.js <原图> cover
node resize_cover.js <原图> hang
node resize_cover.js <原图> bubble
node resize_cover.js <原图> story
node resize_cover.js <原图> all <输出目录>

# 挂件分带重排（模型出图越界时必用）
node compose_pendant.js <带 alpha 的通栏原图> hang
node compose_pendant.js <带 alpha 的通栏原图> bubble

# 白底素材去背景
node remove_bg_enhanced.js <原图>
```

## 目录结构

```
├── SKILL.md                  # 主流程：三条铁律 + 六步 + 自检 gate + 路由
├── ATTRIBUTION.md            # 上游来源与许可状态
├── references/
│   ├── dimension-specs.md    # 尺寸/体积/可编辑区（唯一事实源）
│   ├── audit-standards.md    # 平台审核口径与禁止项
│   ├── prompt-templates.md   # 四类素材提示词模板
│   ├── festival-prompts.md   # 节日节点起稿骨架
│   └── styles.md             # 创意风格引擎库
└── scripts/
    ├── resize_cover.js       # 裁尺寸 + 逐级降质压体积 + 强制安全区透明
    ├── compose_pendant.js    # 挂件按 alpha 分带重排，内置安全区自检
    ├── remove_bg_enhanced.js # 增强版去背景
    ├── generate_image.js     # 备选出图通路（依赖上游接口）
    └── README.md             # 脚本说明
```

## 三个容易翻车的地方

1. **顶部 25% 是头像与祝福语区**：主视觉别压进去，白色文字要能读。数字、标题尽量落在 26%–45% 高度。
2. **挂件不能靠模型一次出准**：按平台比例出图时彩旗、丝带下缘常垂到 30%+，越过可编辑区。先用 `compose_pendant.js` 重排，再 `resize_cover.js` 压体积。
3. **「開」按钮圆区**（约 70%–82% 高度中间）只放云、雾、天际线这类装饰，别放脸和字。

## 来源与署名

| 部分 | 上游 |
|---|---|
| 规格、审核要点、提示词模板、裁剪压缩与去背景脚本 | [`wuchubuzai2018/expert-skills-hub`](https://github.com/wuchubuzai2018/expert-skills-hub) → `wechat-red-envelope-cover-designer` |
| 创意风格引擎库（`references/styles.md`） | [`huzhicheng/moonkite-skills`](https://github.com/huzhicheng/moonkite-skills) → `moonkite-wechat-hongbao` |

两个上游仓库均未附 LICENSE 文件，属"未明确授权"状态，署名与来源已保留；是否对外分发或商用由使用者自行判断，详见 `ATTRIBUTION.md`。

规格数字本身是微信官方公开规则，不受版权限制；脚本与创意库文本的使用请自行确认授权。
