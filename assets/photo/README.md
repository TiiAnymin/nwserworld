# PHOTO 素材说明

图库索引位于 `manifest.json`。当前图片由各条记录的 `src` 指向原发布方图源，页面优先通过 `/api/photo` 同源代理加载并缓存，代理失败时回退原图直链。`sourceUrl` 是来源页面。新增记录时必须填写 `era`、`member`、`title`、`src`、`source`、`sourceUrl`；只有来源标题明确标注成员姓名时才能填写成员名，否则使用 `UNASSIGNED`。
