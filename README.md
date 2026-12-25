# 个人主页

用 [Astro](https://astro.build) 做的静态网站，中英双语，日夜间自动切换。

```bash
npm install
npm run dev
```

然后打开 http://localhost:4321 。改动保存后页面会自动刷新。

## 写一篇文章

每篇文章一个文件夹，文件夹名就是网址：

```
src/content/blog/lapland/
├── zh.md        中文版 → /zh/blog/lapland/
├── en.md        英文版 → /blog/lapland/（可以不写）
└── snow/        一个图集，照片按文件名排序
    ├── 01.jpg
    └── 02.jpg
```

只写一种语言也可以，另一种语言的列表里会照样列出，并标明是中文还是英文。

文章开头写：

```yaml
---
title: 拉普兰的雪
date: 2027-01-10
description: 一句话简介，可以不写
draft: true
---
```

`draft: true` 的文章只在本地能看到，不会发布。写完删掉这一行。

有了第一篇正式文章之后，首页会自动出现“最近的文章”。

仓库是公开的，所以草稿虽然不在网站上，传上去之后别人仍然能看到它的源文件。不想提前公开的，写完再提交。以 `sample-` 开头的示例文章只留在本机，不会传上去。

## 可以打开的词

| 写法 | 效果 |
| :--- | :--- |
| `[一路的雪](gallery:snow)` | `snow` 文件夹里的全部照片 |
| `[那只驯鹿](gallery:snow/02.jpg)` | 只有这一张 |
| `[Café Engel](map:Café Engel, Helsinki)` | Google 地图。地名写得越完整越准 |
| `[Café Engel](map:)` | 直接用文字本身当地名 |
| `[极光](video:https://youtu.be/...)` | YouTube 或 Bilibili 视频 |

从浏览器地址栏复制的 `https://www.google.com/maps/place/...` 也能直接当链接用，会自动变成地图卡片。手机分享的 `maps.app.goo.gl` 短链接不行，它只是普通链接。

数学公式用 `$...$` 和 `$$...$$`，代码块、表格、脚注用普通的 Markdown 写法。

## 放照片

```bash
npm run photos -- ~/Desktop/lapland src/content/blog/lapland/snow
```

它把照片缩小到 2400 像素，把 iPhone 的 HEIC 转成 JPG（需要 macOS），并删掉拍摄位置等信息。原图不会动。公开仓库里的文件谁都能下载，所以别把手机原图直接放进来。

## 改其他内容

| 内容 | 文件 |
| :--- | :--- |
| 首页介绍 | `src/content/home/zh.md`、`en.md` |
| 首页照片 | `src/assets/portrait.webp`。气泡里的字是 `src/content/home/zh.md`、`en.md` 开头的 `photoPlace` 和 `photoDate` |
| 名字 | `src/lib/i18n.ts` 里的 `name` 和 `otherName` |
| 名字下面的图标 | `src/data/links.ts`，`url` 留空的不显示 |
| 论文 | `src/data/publications.ts`，`selected: true` 的会出现在首页 |
| 首页的教育和经历 | `src/data/background.ts`，中英文写在一起。简历另有一份更详细的，要分别改 |
| 机构 logo | `src/assets/logos/`，用透明底的 SVG 或 PNG。颜色在 `src/data/background.ts` 里：写了 `color` 就整个涂成那个颜色，不写就显示原图 |
| 简历 | `cv/resume.yml`，改完运行 `npm run cv` |
| 颜色和字体 | `src/styles/global.css` 开头 |
| 网址 | `astro.config.mjs` 里的 `site` |

## 简历

简历暂时不放在网站上。`cv/` 文件夹只留在本机，不会传到 GitHub。

```bash
npm run cv
```

它用 [yamlresume](https://yamlresume.dev) 的 `moderncv-banking` 模板，从 `cv/resume.yml` 生成 `cv/cv.pdf`，论文直接取自 `src/data/publications.ts`。需要先装 tectonic：`brew install tectonic`。

现在导航里的“简历”打开的是一页“还在准备中”。准备好之后，把 `cv/cv.pdf` 复制到 `public/cv.pdf`，它就会直接打开 PDF。

## 发布

推送到 GitHub 的 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布到 GitHub Pages。第一次要在仓库的 Settings → Pages 里把 Source 选成 GitHub Actions。
