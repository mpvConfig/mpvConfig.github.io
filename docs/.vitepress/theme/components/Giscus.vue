<script setup lang="ts">
import { onMounted, onBeforeUnmount, watch, computed } from "vue";
import { useData, useRoute } from "vitepress";

const route = useRoute();
const { lang } = useData();
const repo = "mpvconfig/mpvconfig.github.io";
const repoId = "R_kgDOVMlZDA";
const category = "Announcements";
const categoryId = "DIC_kwDOVMlZDM4DOpzw";
// 隐藏评论组件的条件
const hide = computed(() => {
  const path = route.path.replace(/\/+$/, "");
  return path === "/docs" || path === "/docs/en";
});
let script: HTMLScriptElement | null = null;

function updateGiscus() {
  const iframe = document.querySelector<HTMLIFrameElement>(
    "iframe.giscus-frame",
  );

  const term = route.path.replace(/^\/en(?=\/|$)/, "") || "/";

  iframe?.contentWindow?.postMessage(
    {
      giscus: {
        setConfig: {
          term: term,
          lang: lang.value || "en",
        },
      },
    },
    "https://giscus.app",
  );
}

onMounted(() => {
  script = document.createElement("script");

  script.src = "https://giscus.app/client.js";
  script.async = true;
  script.crossOrigin = "anonymous";

  script.setAttribute("data-repo", repo);
  script.setAttribute("data-repo-id", repoId);
  script.setAttribute("data-category", category);
  script.setAttribute("data-category-id", categoryId);
  script.setAttribute("data-mapping", "specific");
  script.setAttribute(
    "data-term",
    route.path.replace(/^\/en(?=\/|$)/, "") || "/",
  );
  script.setAttribute("data-strict", "1");
  script.setAttribute("data-reactions-enabled", "1");
  script.setAttribute("data-emit-metadata", "0");
  script.setAttribute("data-input-position", "top");
  script.setAttribute("data-theme", "preferred_color_scheme");
  script.setAttribute("data-lang", lang.value || "en");
  script.setAttribute("data-loading", "lazy");

  document.getElementById("giscus-container")?.appendChild(script);
});

watch(
  () => route.path,
  () => {
    updateGiscus();
  },
);

onBeforeUnmount(() => {
  script?.remove();
});
</script>

<template>
  <div v-if="!hide" class="giscus-wrapper">
    <div id="giscus-container"></div>
  </div>
</template>

<style scoped>
.giscus-wrapper {
  width: 720px;
  margin: 0 auto;
  margin-bottom: 8rem;
  padding: 10px;
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-divider);
}

@media screen and (min-width: 961px) and (max-width: 1280px) {
  .giscus-wrapper {
    width: 100%;
    padding-left: 20rem;
    padding-right: 3rem;
    margin-bottom: 4rem;
  }
}

/* 移动端适配 */
@media (max-width: 640px) {
  .giscus-wrapper,
  #giscus-container {
    width: 100%;
    padding: 10px 0 0;
    margin-top: 10px;
  }
}
</style>
