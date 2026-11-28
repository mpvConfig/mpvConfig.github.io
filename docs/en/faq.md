# FAQ & Recommendations

- **How do I update to the latest version?** [Update Guide](./update.md)
- **How to modify and add shortcuts?**  
  The shortcut settings file is located at `input.conf`. You can open and edit it to see the settings, and refer to them (if you don't understand, you can ask AI).
- **What are the video enhancement options, and how do I use them?** [Shader Guide](./shaders.md) · [Frame Interpolation](./Interpolation.md)
- **How can I add other frame interpolation methods?** [Frame Interpolation](./Interpolation.md)
- **How do I adjust the UI size? It's too small or too large.** [Configuration Guide](./conf.md)
- **How do I change the danmaku size? It's too small or too large.** [Configuration Guide](./conf.md)
- **How to set a shortcut key to enable a combined configuration with one press, for example enabling multiple video filters together + turning on frame interpolation?** [Link](./custom.md#combined-quick-configuration)
- **Danmaku won't load?** See [Related Issues](https://github.com/Tony15246/uosc_danmaku/issues).
- **Danmaku playback smoothness:** My current display is 4K at 60 Hz. Enabling video frame synchronization (`display-resample`) makes danmaku smoother on my system. However, on some devices, enabling this setting may cause audio stuttering during playback at increased speeds, so it is disabled by default. To enable it, go to **Right-click Menu > Danmaku > Sync Video Frames**.

- **Where is the mpv configuration file located (directory path)?**
  ⇣ ⇣

  Windows：`~/portable_config/`

  macOS、Linux 、Windows Global Config Paths:

  ```
  macOS:   ~/Library/Application Support/mpv/
  Linux:   ~/.config/mpv/
  Windows: C:/Users/%username%/AppData/Roaming/mpv/
  ```

  Note: In this project document, `~config/xxx` all represent `configuration folder/xxx`

- **Some configurations/settings are not effective?** [Link](./behavior.md)
- **How do I know if an HDR video has HDR enabled?**
  1. In the Windows system settings, under the display settings, ensure that HDR is enabled.
  2. Open the video and press the `i` key to view video information. If there is an `HDR` label, it indicates that the video is in HDR format. If there is no `HDR` label, it means the video is in SDR format.
  3. As shown in the image, the red box highlights the area:  
     Video: With an `HDR` label, Transfer: pq, Color Space: BT.2020 indicates an HDR video  
     Display: With fields such as Transfer: pq, BT.2020 indicates successful HDR display activation; if it shows Transfer: bt.709, srgb, bt.601 etc., it means that HDR is not enabled or the monitor does not support HDR or the system settings have not enabled HDR.
  4. After successfully enabling HDR display, you can switch between different HDR mapping curves to adjust brightness and perception via the right-click menu > Video > HDR > Tone Mapping Curve or use the shortcut key `H`.

     ![HDR](../images/HDR.jpg)

---

- **Play Bilibili, YouTube, and other online videos by pasting a URL:** Install [yt-dlp](https://github.com/yt-dlp/yt-dlp/releases), download `yt-dlp.exe`, and place it in the same directory as `mpv.exe` (the player installation directory). Restart the player, and you can paste video-page URLs directly into MPV. However, the browser extension below is recommended for a better experience.
- **Recommended:** Tampermonkey users can install [play-with-mpv — Play Web Videos in MPV](https://github.com/akFace/play-with-mpv).
