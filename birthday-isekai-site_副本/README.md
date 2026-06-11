# 给昏昏宝的夏日异世界

一个可直接部署到 Vercel / Cloudflare Pages 的静态生日纪念网站。

这一版使用全屏传送门转场：页面不再是长屏滑动，滚轮、触摸、方向键和右侧按钮会切换整幕场景。当前流程是：入口答题 → 生日车票 → 灯笼留言 → 照片烟火 → 生日抽签 → 终幕放映。

## 本地预览

直接双击 `index.html` 即可打开。也可以用 VS Code 的 Live Server 预览。

## 替换素材

- 主视觉：`assets/isekai-festival-hero-bustling.png`。旧版安静主视觉还保留在 `assets/isekai-festival-hero.png`。
- 背景音乐：把你的音乐文件命名为 `bgm.mp3`，放进 `assets/`
- 照片：第一版用 CSS 占位图。后续可以把照片放进 `assets/`，再在 `styles.css` 里替换 `.photo-card__image--one` 等背景。
- 结尾照片烟火：把照片放进 `assets/`，命名为 `firework-photo-01.jpg` 到 `firework-photo-08.jpg`。每点一次烟火会随机抽一张，抽完一轮会重新洗牌。想增加照片时，在 `script.js` 的 `fireworkPhotos` 数组里继续追加 `{ src, caption }`。
- 终幕图：`assets/finale-anime-pig-v1-hydrangea-light.png`，基于最开始的 v1 版本，只把周围花朵换成绣球花，并把肤色稍微提亮。历史版本都保留在 `assets/`。终幕按钮点击后会显示这张图和“爱你小猪”。

## Vercel 部署

如果把这个文件夹作为仓库根目录：

- Framework Preset: `Other`
- Build Command: 留空
- Output Directory: 留空或 `.`

如果这个文件夹在仓库子目录里，导入项目时把 Root Directory 设置为 `outputs/birthday-isekai-site`。
