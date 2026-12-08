// 挂件合成分带重排：把模型出的通栏透明图，按平台可编辑区重新排版
//
// 用法：
//   node compose_pendant.js <带 alpha 的原图> hang  [输出路径]
//   node compose_pendant.js <带 alpha 的原图> bubble [输出路径]
//
// hang   → 1053×1746，内容压进顶部 324px（留 8px 边距、16px 底部空气）
// bubble → 480×384，上组进 0–96px，下组贴底进 312–384px，中间保持全透明
//
// 设计意图：模型直接按平台比例出图时，彩旗/丝带的下缘通常会越过可编辑区（实测垂到 33%），
// 而 resize_cover.js 只会"强制透明"，不会把溢出部分挪回来，硬裁会把造型切坏。
// 所以先用 alpha 找边界，再分组缩放重排，最后交给 resize_cover.js 压体积与复核。
const sharp = require("sharp");

const CANVAS = {
  hang: { w: 1053, h: 1746, band: 324, padTop: 8, airBottom: 16, maxW: 1005 },
  bubble: { w: 480, h: 384, topBand: 96, botBand: 72, padTop: 1, airBottom: 4 },
};

async function alphaBBox(file, yFrom = 0, yTo = 1) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const y0 = Math.floor(H * yFrom);
  const y1 = Math.floor(H * yTo);
  let x0 = W, x1 = -1, top = H, bottom = -1;
  for (let y = y0; y < y1; y++) {
    for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * C + 3] > 6) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }
  if (x1 < 0) return null;
  return { left: x0, top, width: x1 - x0 + 1, height: bottom - top + 1 };
}

async function piece(file, bbox, maxW, maxH) {
  const f = Math.min(maxW / bbox.width, maxH / bbox.height);
  const w = Math.round(bbox.width * f);
  const h = Math.round(bbox.height * f);
  const buf = await sharp(file)
    .extract(bbox)
    .resize(w, h, { fit: "fill", kernel: "lanczos3" })
    .png()
    .toBuffer();
  return { buf, w, h };
}

async function main() {
  const [src, mode, outArg] = process.argv.slice(2);
  if (!src || !mode || !CANVAS[mode]) {
    console.error("用法：node compose_pendant.js <原图> <hang|bubble> [输出路径]");
    process.exit(1);
  }
  const spec = CANVAS[mode];
  const layers = [];

  if (mode === "hang") {
    const bbox = await alphaBBox(src);
    const maxH = spec.band - spec.padTop - spec.airBottom;
    const p = await piece(src, bbox, spec.maxW, maxH);
    layers.push({ input: p.buf, left: Math.round((spec.w - p.w) / 2), top: spec.padTop });
    console.log(`上组 ${p.w}×${p.h} → 顶部 ${spec.padTop}px，左右各留 ${Math.round((spec.w - p.w) / 2)}px`);
  } else {
    const topBox = await alphaBBox(src, 0, 0.5);
    const botBox = await alphaBBox(src, 0.55, 1);
    const maxTopH = spec.topBand - spec.padTop;
    const maxBotH = spec.botBand - spec.airBottom;
    if (topBox) {
      const p = await piece(src, topBox, spec.w - 10, maxTopH);
      layers.push({ input: p.buf, left: Math.round((spec.w - p.w) / 2), top: spec.padTop });
      console.log(`上组 ${p.w}×${p.h} → 0–${spec.topBand}px 带内`);
    }
    if (botBox) {
      const p = await piece(src, botBox, spec.w - 10, maxBotH);
      layers.push({ input: p.buf, left: Math.round((spec.w - p.w) / 2), top: spec.h - p.h });
      console.log(`下组 ${p.w}×${p.h} → 底部对齐，起于 ${spec.h - p.h}px`);
    }
  }

  const out = outArg || `${src.replace(/\.\w+$/, "")}_${mode}.png`;
  await sharp({ create: { width: spec.w, height: spec.h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(layers)
    .png()
    .toFile(out);

  // 自检：安全区必须零像素
  const { data, info } = await sharp(out).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const zones = mode === "hang"
    ? { "324px 以下": [spec.band, H] }
    : { "中间 96–312px": [96, 312] };
  let bad = 0;
  for (const [, [a, z]] of Object.entries(zones)) {
    for (let y = a; y < z; y++) {
      for (let x = 0; x < W; x++) if (data[(y * W + x) * C + 3] !== 0) bad++;
    }
  }
  console.log(`输出 ${out}  ${W}×${H}`);
  console.log(`安全区非透明像素：${bad}${bad === 0 ? " ✅" : " ❌ 需重排"}`);
  if (bad !== 0) process.exit(2);
}

main();
