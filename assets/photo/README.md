# PHOTO 素材说明

图库索引位于 `manifest.json`。每条记录必须包含 `id`、`era`、`member`、`title`、`src`、`source`、`sourceUrl`。单人照片的 `member` 填写六位成员之一；多人/团体照片使用 `member: "GROUP"`，并用 `members` 数组列出画面中出现的成员，例如 `['SULLYOON', 'BAE']`。

页面优先通过 `/api/photo` 同源代理加载外部图片，失败时回退原图直链。`sourceUrl` 保留来源页面。成员筛选采用 OR 逻辑：选择成员时，会显示该成员的单人照片及 `members` 数组中包含该成员的多人照片；选择“多人 / 团体”则显示全部多人照片。

当前图库 81 张，11 个时期；本轮成员核对已完成，ID 59 因图片未显示已移除。

本轮修正：移除无法访问的 ID 32 与内容不符的 ID 36；保留 ID 31 与 ID 35。
