# NSWERworld — 清理版项目

这是 NSWERworld 的静态前端项目，保留首页、PHOTO 按11个专辑时期整理为 77 个图库入口；每个时期都有团体入口和六名成员的个人概念照入口；支持本地收藏，不复制或托管原图。

## 本版本调整

- PHOTO 页面保留 11 个时期和六名成员筛选。
- PHOTO 移除无法对应专辑时期的活动及媒体照片；只保留11个专辑时期分类，后续以海报图、概念照和宣传图为主逐步补充。
- 不提供用户图片上传功能，也不计划在后续版本加入用户上传、投稿审核或用户图片库。
- 不提供图片下载按钮或下载代理接口；PHOTO 仅支持收藏与查看原出处。
- 保留 Bilibili 视频信息接口和健康检查接口。
- 保留首页、导航、VIDEO 页面和现有视觉样式。

## API

- `/api/health`：部署健康检查。
- `/api/bilibili?bvid=BV...`：读取 B 站公开视频元数据（标题、封面、UP 主、时长）。

本项目不包含图片上传 API、用户投稿 API 或图片下载代理 API。

## GitHub 更新

1. 下载并解压完整项目 ZIP。
2. 打开解压后的 `nwserworld-main` 文件夹。
3. 将其中的根目录文件替换到 GitHub 仓库根目录：`index.html`、`script.js`、`styles.css`、`README.md`、`PHOTO-SOURCES.md`、`package.json`、`vercel.json`。
4. 保留 `api/health.js`、`api/bilibili.js`。
5. 保留 `edge-functions/api/health.js`、`edge-functions/api/bilibili.js`。
6. 删除旧仓库中的 `api/download.js` 和 `edge-functions/api/download.js`（如果存在）。
7. Commit changes，等待 EdgeOne 自动部署。

上传文件时不要多套一层 `nwserworld-main` 文件夹；文件应直接位于仓库根目录，API 文件应位于对应目录。

## 部署后检查

- 首页和导航可正常切换。
- PHOTO 显示“暂时没有已确认获得展示许可的图片”，11 个时期筛选仍可切换。
- VIDEO 页面可以搜索并跳转到对应 B 站视频。
- `/api/health` 返回健康检查 JSON。
- `/api/bilibili?bvid=BV1wa4y127nK` 返回视频信息。

## 内容与图片规则

- 只收录已取得明确网站展示许可的图片。
- 下载/再分发许可与展示许可分别核对。
- 无展示许可的图片不进入图库，也不以外链缩略图形式显示。
- 用户上传功能已从项目范围中排除，后续不开发。
- 未来图库素材由网站管理方统一核验授权后维护。

## 文件结构

```text
nwserworld-main/
├── index.html
├── styles.css
├── script.js
├── package.json
├── vercel.json
├── README.md
├── PHOTO-SOURCES.md
├── api/
│   ├── health.js
│   └── bilibili.js
└── edge-functions/
    └── api/
        ├── health.js
        └── bilibili.js
```


## VIDEO 页面更新

- 覆盖11个时期，仅展示正式 MV 与 Dance Practice / Stage Practice。
- 新增视频类型筛选、时期筛选、关键词搜索。
- 有已核实 BVID 的视频直接跳转并读取 Bilibili 原始封面；未核实到 BVID 的条目跳转至 NMIXX 官方账号主页，不伪造直达链接。
- 不收录幕后、采访、预告、Highlight Medley、Performance Video、Live 或音乐节目舞台。
- 详见 `VIDEO-SOURCES.md`。


## 图片封面更新

- PHOTO：77个入口改为直接展示真实时期概念照/宣传图，点击仍跳转到 JYP 官方原始页面；图片源失败时回退到该时期封面。
- VIDEO：所有卡片统一使用该时期正式 MV 封面，舞蹈练习室卡片不再显示渐变占位图。

- PHOTO 图片卡片通过原图地址直接显示，点击跳转 JYP 官方原始页面；图片外链失败时尝试备用图。
- VIDEO 所有视频条目（含练习室）统一使用所属时期正式 MV 封面。
