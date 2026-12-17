# 李珂 · 个人主页

极简风格的个人主页（单页简历式），版式参考 [ethan-yi-outlook.github.io](https://ethan-yi-outlook.github.io/)。

- 纯静态站点：`index.html` + `style.css` + `script.js`，无任何构建依赖
- 左侧固定栏（头像 / 名称 / 导航 / 邮箱与 GitHub 图标）
- 支持浅色、深色、跟随系统三种主题，选择保存在浏览器本地
- 滚动时导航自动高亮；适配移动端；支持打印 / 导出 PDF

## 本地预览

直接用浏览器打开 `index.html` 即可。

## 发布

已推送至仓库 `Lvvvvvk/Lvvvvvk.github.io`，通过 GitHub Pages 发布：

https://lvvvvvk.github.io

## 修改指引

| 想改什么 | 改哪里 |
| --- | --- |
| 头像 | 替换 `images/avatar.svg`（换成 `avatar.jpg` 时同步修改 `index.html` 里的两处 `src`） |
| 文字内容 | `index.html` 中对应 `<section>` 板块 |
| 颜色 / 字号 / 间距 | `style.css` 顶部 `:root` 变量与各板块样式 |
