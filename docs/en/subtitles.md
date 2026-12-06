# Subtitles

> [!TIP]
> Sorry, currently only supports online downloading of Chinese subtitles. If you need to localize online subtitles, please add the corresponding plug-in extension by yourself.

## Subtitle size, color style, and font

- Can be set in the player
- Permanently valid settings
  Open the `mpv.conf` file for editing

```conf
# Custom subtitle font file, place the font file (.ttf, .otf, .ttc, .woff, .woff2...) in the fonts folder under the configuration folder directory. If it does not exist, create one.
sub-fonts-dir=~~/fonts
# Font name (needs to match the font file name)
sub-font="custom-font-name"
# Force override subtitle styles
sub-ass-override=force
# Font color
sub-color="#dadee3"
# Font size
sub-font-size=36
# Font border size
sub-border-size=2
# Font border color
sub-border-color="#000000"
# Font shadow size (offset)
sub-shadow-offset=1
# Font shadow color
sub-shadow-color="#000000"
```

- [mpv subtitles](https://mpv.io/manual/master/#subtitles)
