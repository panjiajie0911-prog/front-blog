/*
 * @Author: 潘家杰 panjiajie@chexiao.co
 * @Date: 2025-09-12 10:35:11
 * @LastEditors: 潘家杰 panjiajie@chexiao.co
 * @LastEditTime: 2025-09-12 11:00:11
 * @FilePath: \blog-front\vite.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import md from "vite-plugin-markdown";
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
      },
    },
  },
  resolve: {
    alias: {
      "@": "/src", // 配置路径别名
    },
    extensions: [".js", ".jsx", ".ts", ".tsx", ".scss", ".md"],
  },
  css: {
    modules: {
      localsConvention: "camelCaseOnly",
      generateScopedName: "[local]_[hash:base64:5]",
    },
  },
  plugins: [
    react({
      include: [/\.tsx$/, /\.ts$/, /\.jsx$/, /\.js$/, /\.md$/],
    }),
    md({ mode: ["html", "md", "mdx", "react"] }),
  ],
  server: { open: true, port: 3000 },
  assetsInclude: ["**/*.md"], // 允许访问md文件
});
