---
tags:
  - 技能/红包封面
  - 状态/定稿
---

# wechat-red-envelope-cover

微信红包封面制作技能：一句话主题进去，成套合规素材出来。给出官方尺寸与体积规范，配裁剪压缩、挂件重排脚本，交付前按 gate 自检。

## 能力

| 素材 | 尺寸 | 体积 | 格式 | 可编辑区 |
|---|---|---|---|---|
| 封面图 | 957×1278 | ≤500KB | JPG/PNG | 全幅 |
| 封面挂件 | 1053×1746 | ≤300KB | PNG 透明 | 顶部 324px |
| 气泡挂件 | 480×384 | ≤300KB | PNG 透明 | 上 96px + 下 72px，中 216px 透明 |
| 封面故事 | 750×1250 | ≤300KB | JPG/PNG | 最多 5 张 |

## 安装

把整个目录放进技能目录即可，脚本另需装依赖：

```bash
cp -R wechat-red-envelope-cover ~/.agents/skills/
cd ~/.agents/skills/wechat-red-envelope-cover/scripts && npm install
```

脚本依赖 `sharp`。若安装时二进制拉取超时，配置 npm 镜像源后重试。

## 用法

```bash
node resize_cover.js <原图> cover           # 957×1278
node resize_cover.js <原图> hang            # 1053×1746 透明
node resize_cover.js <原图> bubble          # 480×384 透明
node resize_cover.js <原图> story           # 750×1250
node resize_cover.js <原图> all <输出目录>   # 一次出全套

node compose_pendant.js <原图> hang          # 挂件按 alpha 分带重排
node compose_pendant.js <原图> bubble

node remove_bg_enhanced.js <原图>            # 白底素材去背景
```

完整流程、构图规则与验收 gate 见 `SKILL.md`，尺寸细节见 `references/dimension-specs.md`。

## 目录结构

```
├── SKILL.md                  # 主流程与自检 gate
├── references/
│   ├── dimension-specs.md    # 尺寸、体积、可编辑区
│   ├── audit-standards.md    # 平台审核口径
│   ├── prompt-templates.md   # 四类素材提示词模板
│   ├── festival-prompts.md   # 节日节点起稿骨架
│   └── styles.md             # 创意风格引擎库
└── scripts/
    ├── resize_cover.js       # 裁尺寸、压体积、强制安全区透明
    ├── compose_pendant.js    # 挂件分带重排，内置安全区自检
    ├── remove_bg_enhanced.js # 去背景
    ├── generate_image.js     # 备选出图通路
    └── README.md             # 脚本说明
```
