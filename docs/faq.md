# 常见问题&推荐

- **如何更新到最新版**：[Link](./update.md)
- **怎么修改和增加快捷键？**  
  快捷键设置文件 `input.conf` 打开编辑可看到，参考其中的设置即可（不懂可问 AI）
- **视频增强里边都是什么？怎么使用？**：[滤镜](./shaders.md)、[插帧模式](./Interpolation.md)
- **怎么增加别的插帧功能？**：[插帧模式](./Interpolation.md)
- **怎么设置界面，太小了或者太大了？**：[Link](./conf.md)
- **弹幕太小或者太大了怎么设置？**：[Link](./conf.md)
- **如何设置快捷键一键启用某个组合配置，比如多个视频滤镜一起启用 + 开启插帧/补帧？** [Link](./custom.md#组合式快捷配置)
- **弹幕没法加载？** [相关问题](https://github.com/Tony15246/uosc_danmaku/issues)
- **关于弹幕流畅度问题**，目前本人的设备屏幕是 4k60hz，要打开视频同步帧 `display-resample` 才流畅，但有些用户的设备打开此设置开倍速播放会导致声音卡问题，因此现在默认关闭，需要打开的：右键菜单 > 弹幕 > 同步视频帧 即可
- **mpv 配置文件在什么地方（目录路径）？**
  ⇣ ⇣

  Windows：`~/portable_config/`

  macOS、Linux 、Windows 全局配置文件夹路径：

  ```
  macOS:   ~/Library/Application Support/mpv/
  Linux:   ~/.config/mpv/
  Windows: C:/Users/%username%/AppData/Roaming/mpv/
  ```

  注：本项目文档中出现的 `~config/xxx` 均代表 `配置文件夹/xxx`

- **某些配置/设置不生效？**[Link](./behavior.md)

- **怎么知道 HDR 视频是否开启了 HDR？**
  1. windows 系统设置，显示器设置里边，HDR 设置为开启状态
  2. 打开视频，按 `i` 键，查看视频信息，若有 `HDR` 字样，则说明是 HDR 视频， 若没有 `HDR` 字样，则说明是 SDR 视频
  3. 如图所示划红线框区域：  
     Video: 带有 `HDR` 字样，Transfer: pq，色彩空间：BT.2020 说明是 HDR 视频  
     Display: 带有 Transfer: pq、BT.2020 等字段说明成功开启HDR显示，⇢ 如果显示 Transfer: bt.709、srgb、bt.601 等字样，则说明 HDR 没有开启或者显示器不支持 HDR 或者系统设置里边 HDR 没有开启
  4. 成功开启 HDR 显示后，可通过右键菜单 > 视频 > HDR > 切换HDR映射曲线调整亮度观感 或者 通过快捷键 `H` 切换

     ![HDR](./images/HDR.jpg)

---

## 推荐

- **直接粘贴播放 B 站、YouTube 视频或其他链接**：安装 [yt-dlp](https://github.com/yt-dlp/yt-dlp/releases) ，进入下载 yt-dlp.exe，放到 `mpv.exe` 同目录下，即：播放器安装目录。重启即可直接粘贴视频页面链接，不过更推荐下边的浏览器插件
- **推荐：** 油猴脚本 👉 [play-with-mpv 使用 mpv 播放网页中的视频](https://github.com/akFace/play-with-mpv)
