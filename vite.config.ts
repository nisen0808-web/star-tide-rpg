import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// 两种打包方式：
//   npm run build        → dist/index.html 单文件，图片全部内联，双击就能玩
//   npm run build:multi  → dist-multi/，图片作为独立文件输出，素材很多时用它（需要放到静态服务器上）
export default defineConfig(({ mode }) => {
  const multi = mode === 'multi';
  return {
    base: './',
    plugins: multi ? [] : [viteSingleFile()],
    build: {
      target: 'es2020',
      assetsInlineLimit: multi ? 4096 : 100000000,
      chunkSizeWarningLimit: 50000,
    },
  };
});
