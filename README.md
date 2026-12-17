# 小众中国 · Niche China

这是一个中英双语的地方文化静态站，从具体问题进入城市。首篇是上海铁路博物馆参观指南，文章事实来自中文公开资料。

## 在电脑上打开

双击 `index.html` 打开首页。首页和文章均采用中英同页对照，英文在上，中文紧随其后。浏览本站无需联网或安装软件，打开外部来源需要联网。

从首页的「选择城市」直接点上海，也可从每页左上角的「城市指南」进入。上海页提供「景点与故事」「开放时间与交通」「出发前常见问题」三个免费入口。读完可从页尾返回上海指南或城市目录。

## 免费发布到 GitHub Pages

1. 在 GitHub 创建公开仓库，例如 xiaozhong-china。将这个目录里的代码上传到 main 分支，包括 .github/workflows/pages.yml。若用网页上传，检查隐藏的 .github 目录是否已提交。
2. 打开仓库的 Settings → Pages → Build and deployment → Source，选择 GitHub Actions。
3. 进入 Actions → Publish website，选择 Run workflow。如果设置 Pages 时已自动触发并成功，直接打开工作流显示的网址。
4. 用家里网络和手机流量点开线上首页及指南。检查双语正文和样式，并打开 `<站点网址>/sitemap.xml`。
5. 在百度搜索资源平台和 Bing Webmaster Tools 尝试验证正式站址。验证后按后台开放的方式提交首页、指南或站点地图。360 搜索与 Google 可访问时补测。

发布时会根据实际站址填写每页的首选网址和分享网址，并生成包含所有公开页面的站点地图。公开仓库可免费使用 GitHub Pages。站点在仓库子目录下时，爬虫从域名根目录读取 `robots.txt`。生成的 `_site` 目录无需提交。

## 加入下一篇

复制首篇的 `index.html` 作为模板，例如 `shanghai/train-souvenirs/index.html`。修改标题、页面描述、文章结构化数据和正文，保留 `site-url` 注释。在同一页放入英文和中文，中文段落保留 `lang="zh-Hans"`，并从对应的城市目录链接到指南。高铁文创购买篇需要可核实的标价和购买入口。

## 首篇搜索验证

| 入口 | 验证操作 | 记录数据 |
| --- | --- | --- |
| [百度搜索资源平台](https://ziyuan.baidu.com/) | 提交双语首页和文章，然后搜索「小众中国」「上海铁路博物馆 怎么去」 | 验证、提交、收录状态与实际搜索结果 |
| [360 站长平台](https://zhanzhang.so.com/) | 用同样两个词，在可验证时提交页面 | 收录及是否出现本站链接 |
| 国内 AI 联网搜索 | 固定问题「上海铁路博物馆怎么去？几点停止入馆？」 | 日期、平台和回答中的来源 URL |
| [Bing](https://www.bing.com/webmasters/) 与 [Google](https://search.google.com/search-console/) | 提交站点地图，检查双语首页与文章 | 收录、展示和点击 |
| ChatGPT、Perplexity 与 Copilot 联网搜索 | 固定问句“Where is the Shanghai Railway Museum, and when is last admission?”（上海铁路博物馆在哪，几点停止入馆？） | 日期、平台和回答中的来源 URL |

建议上线当天做基线，之后每周使用相同问题复测。只有回答的来源链接指向本站，才计作一次引用。站长平台未验证、尚未被收录以及没有可用数据分别记录。小红书、微信等站内搜索需要单独发布平台内容，平台文章的曝光单独记录。
