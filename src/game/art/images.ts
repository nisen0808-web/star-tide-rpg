// 《星潮遗歌》美术 · 图片素材接入
// 把图片放进 src/assets/ 对应的子目录，重新构建后就会自动替换掉代码绘制的版本；
// 没放图片的部分继续用代码绘制，所以可以一张一张地换。规格见仓库根目录的 ASSETS.md。

import type { ArtProvider } from '../../engine/types';
import type { Dir } from '../../engine/util';

const files = import.meta.glob('../../assets/**/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const images = new Map<string, HTMLImageElement>();
const pending: Promise<void>[] = [];
for (const [path, url] of Object.entries(files)) {
  const m = /assets\/(.+)\.(png|jpe?g|webp)$/i.exec(path);
  if (!m) continue;
  const img = new Image();
  pending.push(
    new Promise((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve();
    }),
  );
  img.src = url;
  images.set(m[1], img);
}

/** 所有图片素材解码完成（或失败）后兑现。入口在它之后再启动游戏，避免开场闪一下占位图 */
export const assetsReady: Promise<void> = Promise.all(pending).then(() => undefined);

/** 已放入的图片素材的键，如 "portrait/lan_normal"。调试用 */
export const loadedAssets = () => [...images.keys()].filter((k) => get(k));

function get(key: string): HTMLImageElement | null {
  const img = images.get(key);
  return img && img.complete && img.naturalWidth > 0 ? img : null;
}

/** 等比铺满目标矩形，多出来的部分居中裁掉 */
function cover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / k,
    sh = h / k;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
}

const SPRITE_ROWS: Record<Dir, number> = { down: 0, left: 1, right: 2, up: 3 };

export function withImages(base: ArtProvider): ArtProvider {
  return {
    ...base,
    // portrait/<角色>_<表情>.png，缺表情时退回 <角色>_normal.png
    drawPortrait(ctx, id, expr, x, y, h, flip) {
      const img = get(`portrait/${id}_${expr}`) ?? get(`portrait/${id}_normal`) ?? get(`portrait/${id}`);
      if (!img) return base.drawPortrait(ctx, id, expr, x, y, h, flip);
      const w = (h * img.naturalWidth) / img.naturalHeight;
      ctx.save();
      ctx.translate(x, y);
      if (flip) ctx.scale(-1, 1);
      ctx.drawImage(img, -w / 2, -h, w, h);
      ctx.restore();
    },
    // enemy/<敌人>.png，透明底，脚底贴着图片下边
    drawEnemy(ctx, art, x, y, size, t) {
      const img = get(`enemy/${art}`);
      if (!img) return base.drawEnemy(ctx, art, x, y, size, t);
      const h = size,
        w = (h * img.naturalWidth) / img.naturalHeight;
      const bob = Math.sin(t * 2.2) * size * 0.015;
      ctx.drawImage(img, x - w / 2, y - h + bob, w, h);
    },
    // bg/<背景>.jpg
    drawBackground(ctx, id, t, w, h) {
      const img = get(`bg/${id}`);
      if (!img) return base.drawBackground(ctx, id, t, w, h);
      cover(ctx, img, 0, 0, w, h);
    },
    // panel/<分镜>.jpg
    drawPanel(ctx, id, x, y, w, h, t) {
      const img = get(`panel/${id}`);
      if (!img) return base.drawPanel(ctx, id, x, y, w, h, t);
      cover(ctx, img, x, y, w, h);
    },
    // tile/<图块>.png，动画图块用 tile/<图块>_0.png、_1.png……
    // 地面图块画成一格大小；物件图块按 2 倍逻辑像素（96px = 一格宽）、底边对齐格子底边
    tile(id, variant, frame) {
      return get(`tile/${id}_${frame}`) ?? get(`tile/${id}`) ?? base.tile(id, variant, frame);
    },
    // prop/<物件>.png：图片宽度对应占地宽度，底边对齐占地底边，高出来的部分向上延伸
    drawProp(ctx, id, x, y, w, h, t) {
      const img = get(`prop/${id}`);
      if (!img) return base.drawProp(ctx, id, x, y, w, h, t);
      const dh = (w * img.naturalHeight) / img.naturalWidth;
      ctx.drawImage(img, x, y + h - dh, w, dh);
    },
    // sprite/<角色>.png：3 列（站立、迈步 A、迈步 B）× 4 行（下、左、右、上）
    drawSprite(ctx, id, x, y, dir, frame, scale = 1) {
      const img = get(`sprite/${id}`);
      if (!img) return base.drawSprite(ctx, id, x, y, dir, frame, scale);
      const cw = img.naturalWidth / 3,
        ch = img.naturalHeight / 4;
      const dh = 76 * scale,
        dw = (dh * cw) / ch;
      ctx.drawImage(img, frame * cw, SPRITE_ROWS[dir] * ch, cw, ch, x - dw / 2, y - dh, dw, dh);
    },
  };
}
