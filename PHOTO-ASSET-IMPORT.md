# PHOTO 本地素材导入（可选）

当前图库默认使用 `assets/photo/manifest.json` 中的来源图片链接，并通过 `/api/photo` 同源代理加载。若你另有已获展示许可的本地图片，也可以额外导入；导入脚本会把本地图片追加到现有图库，不会清空当前 81 张来源记录。

1. 将你拥有版权或已获得展示许可的图片放入：`assets-source/photo/时期/成员/`。
2. 时期文件夹名使用：`AD MARE`、`ENTWURF`、`FGC`、`EXPERGO`、`PARTY O'CLOCK`、`FE3O4-BREAK`、`FE3O4-STICK OUT`、`FE3O4-FORWARD`、`BLUE VALENTINE`、`HEAVY SERENADE`、`STRANGE MUSE`。
3. 成员文件夹可使用 `GROUP`、`LILY`、`HAEWON`、`SULLYOON`、`BAE`、`JIWOO`、`KYUJIN`；若无法确认成员，使用 `UNASSIGNED`。
4. 可选：在成员文件夹里创建 `source.txt`，写入原图来源 URL。
5. 双击 `prepare_assets.bat`。新图片会复制到 `assets/photo/local/` 并追加进 manifest。
6. 提交整个项目到 GitHub，等待当前使用的平台部署。

支持 JPG/JPEG/PNG/WEBP/GIF。图片放大查看、收藏、时期和成员筛选均保留。
