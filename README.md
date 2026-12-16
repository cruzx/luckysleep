# 解压玩具

iPhone 离线应用和网页预览共用 `Web/` 里的游戏文件。iOS 版通过 Core Haptics 根据音效起音时间、音量和播放速度触发震动。

## iPhone

用 Xcode 打开 `Toy.xcodeproj`，在 Signing & Capabilities 中选择自己的开发团队和可用的 Bundle Identifier。选择已连接的 iPhone 并运行 Toy。最低系统为 iOS 16。更换 Bundle Identifier 会创建独立安装，原应用存档不会自动转移。

## 网页预览

Mac 上安装 Python 3 后，双击根目录的 `双击启动.command`。也可以在仓库根目录运行以下命令，再打开 [本地预览](http://127.0.0.1:8931/)。

```sh
python3 -m http.server 8931 --bind 127.0.0.1 --directory Web
```

桌面预览尺寸为 402 × 874，较小窗口等比缩放。网页预览不包含 iPhone 原生触感。

## 来源

网页游戏基于已有网站的离线文件改编。第三方游戏代码、字体、图像、音视频及依赖的权利归各自权利人所有。相关许可声明见 `Web/game.html`。
