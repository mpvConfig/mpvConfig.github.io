# 使用方法

### 1. 下载主题配置

**不想折腾以下教程的 ⇢ 下载懒人整合安装包解压直接用 [📦 点击去下载整合包](./download.md)**

[📦 点击去下载](https://github.com/akFace/mpv.config/releases) 你需要的主题皮肤，目前提供：

- `modernz`
- `modern_glass`
- `uosc`

📣 [查看主题预览](./preview.md)

每个主题皮肤压缩包均包含完整功能的配置，选择其中一个，下载后解压备用。

### 2. 安装播放器

- **Windows：**
  - [每日构建版本-适配图标（推荐）](https://github.com/mpvconfig/mpv-build/releases/latest)
  - [官方构建版本（推荐）](https://github.com/mpv-player/mpv/releases)
  - [shinchiro 版本](https://github.com/shinchiro/mpv-winbuild-cmake/releases)
  - [mpv.net 版本](https://github.com/mpvnet-player/mpv.net/releases)
- **macOS、Linux：** [mpv 官网下载](https://mpv.io/installation/)

### 3. 配置播放器

**以下案例以 Windows 系统为例：**

- 解压/安装播放器后，在播放器根目录(`mpv.exe` 同目录)下新建名为 `portable_config` 文件夹，作为 **_配置文件夹_**
- 将解前面压出的全部主题配置文件复制到 `portable_config` 文件夹 (只能共存一个主题配置)，重启播放器即可

- **注意目录结构**

```
一般的目录结构如下:
~/mpv/portable_config
      ├── fonts
      ├── scripts
      ├── script-opts
      ├── mpv.conf
      └── input.conf
```

macOS、Linux 、Windows 全局配置文件夹路径：

```
macOS:   ~/Library/Application Support/mpv/
Linux:   ~/.config/mpv/
Windows: C:/Users/%username%/AppData/Roaming/mpv/
```

### 4. 设置 mpv 为默认播放器（可选）

> 目的：关联文件格式类型后，双击视频文件即可直接使用 mpv 播放器打开。

- 在根目录中(`mpv.exe` 同目录)下双击运行 `mpv-register.bat`，再去 Windows 设置默认应用，选择 **mpv** 作为默认播放器即可
- 或者：
  - 右键视频文件 > 打开方式 > 选择其他应用 > 更多应用 > 在此电脑上查找其他应用 > 选择 mpv.exe > 勾选“始终使用此应用打开 .xxx 文件” > 确定

> [!IMPORTANT]
>
> - macOS、Linux 用户操作方式类似，将解压出的全部配置文件放置到 **_配置文件夹_** 重启播放器即可
> - **mpv.net 播放器** 可直接右键>配置>打开配置文件夹或者`Ctrl + f`快捷键打开 **_配置文件夹_** 。若你使用的是 mpv.net 播放器，出现偶尔无法加载**缩略图**的情况，请修改`script-opts/thumbfast.conf`目录中的`mpv_path=mpv`改为`mpv_path=mpvnet`或者播放器安装目录可执行文件 例如：`mpv_path=C:\Program Files\mpv.net\mpvnet.exe`

- [How to add a localized language?](https://github.com/akFace/mpv.config/issues/31)
