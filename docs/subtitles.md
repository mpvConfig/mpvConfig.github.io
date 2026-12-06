# 字幕相关

## 在线字幕

若遇到无法加载的情况，请 `~config/script-opts/` 目录下创建`sub_assrt.conf`文件，然后复制以下代码到文件中

```conf
# API token, 可以在 https://assrt.net 上注册账号后在个人界面API密钥获取
api_token=
# 设置是否使用https
use_https=no
# 代理设置
# proxy=""
```

务必填写 `API token`, 可以在 https://assrt.net 上注册账号后在[个人界面](https://secure.assrt.net/usercp.php)API 密钥获取

## 字幕大小、颜色

- 播放器内可设置，仅对当前播放有效
- 永久有效设置
  打开 `mpv.conf` 文件编辑

```conf
# 自定义字幕字体文件，将字体文件(.ttf, .otf, .ttc, .woff, .woff2...)放置到配置文件夹目录下的fonts文件夹中，若没有则创建一个
sub-fonts-dir=~~/fonts
# 字体名称 (需要和字体文件中的字体名称一致)
sub-font="custom-font-name"
# 强制复写字幕样式
sub-ass-override=force
# 字体颜色
sub-color="#dadee3"
# 字体大小
sub-font-size=36
# 字体边框大小
sub-border-size=2
# 字体边框颜色
sub-border-color="#000000"
# 字体阴影大小（偏移量）
sub-shadow-offset=1
# 字体阴影颜色
sub-shadow-color="#000000"
```

- 更多字幕设置请参考 ⇢ [mpv subtitles](https://mpv.io/manual/master/#subtitles)
