# UI Size & Appearance Settings

## Customize Your Interface

You can customize the appearance of the interface, including font sizes, colors, and various other styles.

> [!IMPORTANT]
>
> It is recommended to use these settings alongside the [Custom Configuration Guide](./custom.md), as some settings may be overwritten when switching theme color schemes.
>
> To make changes, open the relevant configuration files with a text editor or another editor of your choice.
>
> - **Where is the mpv configuration file located (directory path)?** ⇢ [Link >>](./faq.md)

- **uosc** — Theme customization guide: [uosc Options](https://github.com/tomasklaen/uosc#options)  
  File location: `script-opts/uosc.conf`

---

- **ModernZ** — Theme customization guide: [ModernZ Customization](https://github.com/Samillion/ModernZ/blob/main/docs/USER_OPTS.md)  
  File location: `script-opts/modernz.conf`

---

- **ModernGlass** — Theme customization guide: [ModernGlass User Options](https://github.com/Demetter/ModernGlass/blob/main/docs/USER_OPTS.md)  
  File location: `script-opts/modernz.conf`

---

- **Menu Styles** — Customization guide: [mpv-menu-plugin-next](https://github.com/mpvConfig/mpv-menu-plugin-next/blob/main/doc/README.md#menu_styleconf-%E9%85%8D%E7%BD%AE%E8%AF%B4%E6%98%8E)  
  File location: `script-opts/menu_style.conf`
- [Custom Configuration](./custom.md)

---

Prompt template example for asking AI:

- Example: Modifying modernz
- Upload the config file `modernz.conf` to the AI chat box
- After copying the prompt template example, be sure to update the corresponding file names.

```
# Based on this file `modernz.conf`, help me modify the following:
- Played progress bar color to pink
- Unplayed progress bar color to gray
- The small button on the progress bar to white
- Button color on mouse hover to green
- Button color on mouse click to dark green
- Title size to 30
```

> AI is not omnipotent; for key information you still need to consult the documentation yourself.

---

- **Subtitles** — See the [subtitles](https://mpv.io/manual/master/#subtitles)

---

- **Danmaku** — The default style is configured in `script-opts/uosc_danmaku.conf` inside the configuration folder.
- Danmaku configuration guide: [View Documentation](https://github.com/Tony15246/uosc_danmaku#%E7%9B%AE%E5%BD%95)

## Set the Default Window Size on Startup

- In the player, go to **Right-click Menu > Window > Window Size**.

## Switch Theme Colors

- In the player, go to **Right-click Menu > Tools > Switch Theme > Select a Theme**.

## UI Language Settings

- The prerequisite is that the language is already built in ⇢ [View already supported languages](https://github.com/akFace/mpv.config/tree/main/src) | [How to add a localized language?](https://github.com/akFace/mpv.config/issues/31)
- File location: `~config/mpv.conf` (Windows)

**Setup**

- 1. Open the `mpv.conf` file; you can see it on the first line. Just change the corresponding language code, for example, Traditional Chinese (Taiwan):

```conf
script-opts=logo-language="zh-TW",modernz-language="zh-TW",uosc-languages="zh-TW"
```

- 2. Download the corresponding language ⇢ [ input_xxx.conf ](https://github.com/akFace/mpv.config/tree/main/src) and rename it to `input.conf`, then overwrite it into the config folder (the same directory as `mpv.conf`)
