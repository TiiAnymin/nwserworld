# NSWERworld — PHOTO / VIDEO 修订成品

本包基于当前 PHOTO / VIDEO 项目更新；首页、导航和其他页面不重做。

## 当前内容

### PHOTO
- 11 个时期，81 张图片。
- 本次新增 19 张 JYP 官方公告单人构图概念照，覆盖 AD MARE、FGC、EXPERGO、PARTY O'CLOCK、FE3O4:STICK OUT；成员标签已按官方公告文件名核对。
- 支持时期筛选、成员多选、团体/多人筛选、放大查看和收藏。
- 图片优先通过同源 `/api/photo` 代理加载，带缓存和原图直链回退；每张图保留原图与来源页链接。
- 成员核对已完成：多人照片记录成员组合，成员筛选也会显示包含该成员的多人照片；ID 59 因核对表中无法显示，已按用户要求移除。

### VIDEO
- 共 49 条正式 MV / Dance Practice / Stage Practice。
- 原有 31 条记录保持不变；本次追加 18 条官方账号视频。
- 排除 MV Behind、Making、Visualizer、Special Video、Performance Video、预告等非目标内容。
- YouTube 使用对应视频 ID 封面；Bilibili 条目通过现有 `/api/bilibili` 获取封面。

## 部署

### Vercel
- 将项目根目录内容上传到 GitHub 仓库根目录。
- 保留原有 `api/bilibili.js`、`api/health.js`，新增的 `api/photo.js` 也要上传。
- Vercel 会自动部署 `/api/photo`。

### 腾讯云 EdgeOne
- 保留原有 `edge-functions/api/bilibili.js`、`edge-functions/api/health.js`。
- 新增 `edge-functions/api/photo.js` 并随现有 EdgeOne API 一起部署。
- 两套 API 入口都已写入本包；只需部署你实际使用的那套平台。

## 图片加载说明

图片来源仍是官方公告 CDN 和公开媒体图源，本次通过本站同源 API 代理加载，避免浏览器直接请求多个第三方图床时受到部分跨站限制，并设置 CDN 缓存。代理失败时会自动尝试原图直链。若源站已经删除图片或永久失效，代理无法凭空恢复图片；这种情况会显示“原图源暂时不可用”，同时保留来源页链接。

## 重要文件

```text
index.html
styles.css
script.js
assets/photo/manifest.json
api/photo.js                  # Vercel 图片代理
edge-functions/api/photo.js   # EdgeOne 图片代理
api/bilibili.js
edge-functions/api/bilibili.js
PHOTO-SOURCES.md
PHOTO-REVIEW-QUEUE.md
VIDEO-SOURCES.md
PHOTO-VIDEO-SOURCES-DELIVERY.md
README.md
vercel.json
package.json
```

## 不要删除

- `api/` 和 `edge-functions/api/` 中已有的其他 API 文件。
- 原有首页、导航和其他页面文件。
- `assets/photo/manifest.json`。

## 本地预览

在项目根目录运行：

```bash
python -m http.server 8000
```

打开 `http://localhost:8000`。PHOTO manifest 通过 `fetch()` 加载，不要直接双击 `index.html` 使用 `file://`。


## 可选：导入本地授权图片

`PHOTO-ASSET-IMPORT.md` 说明了本地图片导入方式。导入脚本会把文件追加到现有 manifest，不会覆盖当前图库。


## HOME / GAME 更新（0.6.0）

### HOME
- 首页背景已替换为用户提供的 NMIXX 演唱会现场合照，保留原有品牌标题、公告栏、导航和布局。
- 背景使用项目内本地文件 `assets/home/nmixx-concert-home.webp`，不依赖第三方图床。

### GAME
- 新增 SUPERSTAR JYPNATION 官方游戏指引页。
- 提供全球版 iOS App Store 与 Android Google Play 官方商店入口。
- 介绍基础节奏玩法、卡牌收集、每周联赛与 NMIXX 相关内容。
- 明确说明地区商店可用性因账户地区和设备而异；不提供非官方 APK、第三方加速器、Google 服务安装包或绕行地区限制的教程。
- 页面所链接的全球版官方商店页面由 Dalcomsoft, Inc. 发布，并在艺人介绍中列有 NMIXX。来源及版本核对记录见 `GAME-SOURCES.md`。
- 本站为非官方粉丝网站，与 JYP Entertainment / Dalcomsoft 无隶属关系。

### 本次修改范围
- 修改：`index.html`、`styles.css`、`package.json`、`README.md`
- 新增：`assets/home/nmixx-concert-home.webp`、`GAME-SOURCES.md`
- 未修改：`script.js`、PHOTO 清单与图片、VIDEO 清单与封面、API、EdgeOne/Vercel 函数、导航结构和 SHOPPING 占位页。


### GAME guide card backgrounds

The four screenshots in `assets/game/` are used as the backgrounds for the four beginner guide cards, in order: song selection, rhythm gameplay, card collection, and league ranking.


## 账号系统（v0.7.0）

本版本新增邮箱验证码注册、用户名密码登录、个人中心、头像库、PHOTO / VIDEO 收藏同步与7天系统通知。接入步骤见 [`ACCOUNT-SETUP.md`](ACCOUNT-SETUP.md)。首次部署前必须在 CloudBase PG 环境中执行 [`database/schema.sql`](database/schema.sql)，并填写 `cloudbase-config.js`。
