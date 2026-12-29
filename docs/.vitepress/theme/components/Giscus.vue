<script setup lang="ts">
import { onMounted, onBeforeUnmount, watch, computed, nextTick } from "vue";
import { useData, useRoute } from "vitepress";

const route = useRoute();
const { lang, isDark } = useData();

const repo = "mpvconfig/mpvconfig.github.io";
const repoId = "R_kgDOVMlZDA";
const category = "Announcements";
const categoryId = "DIC_kwDOVMlZDM4DOpzw";

let script: HTMLScriptElement | null = null;

// 统一中英文页面的讨论标识
function getGiscusTerm(path: string) {
  let normalized = path.replace(/^\/docs(?=\/|$)/, "");
  normalized = normalized.replace(/^\/en(?=\/|$)/, "");
  normalized = normalized.replace(/\/+$/, "") || "/";

  return normalized;
}

// 首页不显示评论
const hide = computed(() => {
  return getGiscusTerm(route.path) === "/";
});

// 初始化 Giscus
function initGiscus() {
  const container = document.getElementById("giscus-container");

  if (!container || hide.value) return;

  // 清除之前的 script 和 iframe
  container.replaceChildren();
  script = document.createElement("script");

  script.src = "https://giscus.app/client.js";
  script.async = true;
  script.crossOrigin = "anonymous";

  script.setAttribute("data-repo", repo);
  script.setAttribute("data-repo-id", repoId);
  script.setAttribute("data-category", category);
  script.setAttribute("data-category-id", categoryId);

  script.setAttribute("data-mapping", "specific");
  script.setAttribute("data-term", getGiscusTerm(route.path));

  script.setAttribute("data-strict", "1");
  script.setAttribute("data-reactions-enabled", "1");
  script.setAttribute("data-emit-metadata", "0");
  script.setAttribute("data-input-position", "top");
  script.setAttribute("data-theme", isDark.value ? "dark" : "light");
  script.setAttribute("data-lang", lang.value || "en");
  script.setAttribute("data-loading", "lazy");

  container.appendChild(script);
}

// 首次加载
onMounted(() => {
  initGiscus();
});

// 路由或语言变化时，重新初始化 Giscus
watch(
  () => [route.path, lang.value],
  async () => {
    await nextTick();
    initGiscus();
  },
  { flush: "post" },
);

watch(isDark, (dark) => {
  const iframe = document.querySelector<HTMLIFrameElement>(
    "iframe.giscus-frame",
  );

  iframe?.contentWindow?.postMessage(
    {
      giscus: {
        setConfig: {
          theme: dark ? "dark" : "light",
        },
      },
    },
    "https://giscus.app",
  );
});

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
