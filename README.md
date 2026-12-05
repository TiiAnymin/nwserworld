# NSWERworld — Vercel 部署准备版 0.4.0

这是一个无需前端构建步骤的静态网站项目，并包含三个 Vercel Serverless Functions：

- `/api/health`：部署检查。
- `/api/bilibili?bvid=BV...`：通过 B 站公开视频详情接口读取标题、封面、UP 主等元数据。
- `/api/download?url=...&name=...`：通过同源服务端代理下载允许列表中的原图，限制 HTTPS 主机、重定向目标和 20 MB 文件大小。

## 一、先在电脑本地预览

直接双击 `index.html` 可以查看页面布局、PHOTO 筛选、VIDEO 搜索和导航。但本地文件模式没有服务端接口，因此：

- B 站动态封面可能因浏览器跨域策略而无法加载。
- 下载按钮会尝试直接获取图片；源站禁止跨域时会打开原图页面。

要测试完整接口，请使用 Vercel 部署后的网址。

## 二、通过 Vercel 网页部署（推荐新手）

1. 将整个 `nswerworld` 文件夹解压到电脑上。**上传时选择这个文件夹里的全部内容**，不要只上传 `index.html`。
2. 登录 Vercel，选择 `Add New...` → `Project`。
3. 将项目导入 GitHub 仓库（需要先把本文件夹上传到你自己的 GitHub 仓库）。
4. 在 Vercel 项目配置中，Framework Preset 选择 `Other`。
5. Root Directory 选择项目根目录（应能直接看到 `index.html`、`styles.css`、`script.js`、`api/`、`vercel.json`）。
6. Build Command 留空，Output Directory 留空，Install Command 留空。
7. 点击 Deploy，等待部署完成。
8. 打开部署网址，在浏览器地址栏访问 `https://你的域名/api/health`。如果返回 `{"ok":true,...}`，说明服务端函数已经运行。

## 三、部署后检查

- 首页：导航动画、公告栏和页面切换正常。
- PHOTO：DICE / DASH 时期筛选、成员多选、多人/团体筛选、图片大图和收藏交互。
- PHOTO 下载：选择一张图，点击下载；浏览器应收到图片文件。如果某张图片源站失效、拒绝请求或不在安全主机允许列表中，接口会明确报错。
- VIDEO：搜索视频；点击每张卡片应进入其独立 B 站视频地址。
- VIDEO 封面：应通过 `/api/bilibili` 读取 B 站详情中的原始封面。B 站接口可能限流或调整，失败时卡片仍保留视频链接。

## 四、B 站视频数据说明

当前使用的公开详情接口为 `https://api.bilibili.com/x/web-interface/view?bvid=...`。它属于 B 站网页端公开接口，并非承诺长期稳定的开放平台 API；B 站可能调整访问策略或限流。项目仅读取公开视频元数据，不下载视频内容。

## 五、重要限制

当前版本仍然是前端展示原型，不包含真正的用户系统或持久化数据：

- 注册、登录、密码安全、封禁和管理员权限尚未接入。
- 收藏目前只在当前页面交互，不会跨设备保存。
- 用户图片上传、审核、数据库和通知尚未接入。
- GAME 仍为占位页面；SHOPPING 为待开发区。
- PHOTO 当前素材是外部公开图片预览，不代表已取得再发布授权。正式公开前应逐张核对授权/许可，或替换为有授权的图片。

## 文件结构

```text
nswerworld/
├── index.html
├── styles.css
├── script.js
├── package.json
├── vercel.json
└── api/
    ├── health.js
    ├── bilibili.js
    └── download.js
```
