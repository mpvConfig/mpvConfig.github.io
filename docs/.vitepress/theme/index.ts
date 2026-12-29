import { h } from "vue";
import DefaultTheme from "vitepress/theme";

import Releases from "./components/Releases.vue";
import Giscus from "./components/Giscus.vue";
import "./styles.css";

export default {
  extends: DefaultTheme,

  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      "layout-bottom": () => h(Giscus),
    });
  },

  enhanceApp({ app }) {
    app.component("Releases", Releases);
  },
};
