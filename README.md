# 李珂 · 个人主页

极简风格的个人主页（单页简历式），版式参考 [ethan-yi-outlook.github.io](https://ethan-yi-outlook.github.io/)。

- 纯静态站点：`index.html` + `style.css` + `script.js`，无任何构建依赖
- 左侧固定栏（头像 / 名称 / 导航 / 邮箱与 GitHub 图标）
- 支持浅色、深色、跟随系统三种主题，选择保存在浏览器本地
- 滚动时导航自动高亮；适配移动端；支持打印 / 导出 PDF
- 博客栏目：`blog.html` 列表页（标签筛选 + 关键词搜索）+ `posts` 文章详情页

## 文件结构

```
index.html                    首页（个人主页 + 博客板块）
blog.html                     文章列表页
post-humanoid-ee.html         示例文章 1
post-quadruped-control.html   示例文章 2
post-bcm-to-humanoid.html     示例文章 3
style.css / script.js         全站样式与交互
images/avatar.svg             头像
```

> 三篇文章目前是示例草稿（内容取自简历项目经历），发布前可替换为真实文章。

## 新增一篇文章

1. 复制任意 `post-*.html`，改标题、日期、标签和正文；
2. 在 `blog.html` 的 `#postList` 里加一张 `<article class="post-item" data-tags="标签1 标签2">` 卡片（`data-tags` 用空格分隔，和筛选按钮的 `data-tag` 对应）；
3. 在 `index.html` 的 `#blog` 板块和 `blog.html` 底部篇数里同步更新。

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
