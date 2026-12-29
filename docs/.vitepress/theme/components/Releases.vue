<script setup lang="ts">
import { ref, onMounted } from "vue";
import MarkdownIt from "markdown-it";

interface Release {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string;
  prerelease: boolean;
  draft: boolean;
}

const owner = "akFace";
const repo = "mpv.config";
const perPage = 10;

const releases = ref<Release[]>([]);
const page = ref(1);
const loading = ref(false);
const hasMore = ref(true);
const error = ref("");

const md = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: true,
});

async function loadReleases() {
  if (loading.value || !hasMore.value) return;

  loading.value = true;
  error.value = "";

  const cacheKey = `github-releases-${owner}-${repo}-${page.value}`;

  try {
    let data: Release[] | null = null;

    // 读取缓存
    const cached = sessionStorage.getItem(cacheKey);

    if (cached) {
      try {
        const cacheData = JSON.parse(cached);

        if (Date.now() - cacheData.time < 10 * 60 * 1000) {
          data = cacheData.data;
        } else {
          sessionStorage.removeItem(cacheKey);
        }
      } catch {
        sessionStorage.removeItem(cacheKey);
      }
    }

    // 缓存不存在或过期时请求 GitHub API
    if (data === null) {
      const url =
        `https://api.github.com/repos/${owner}/${repo}/releases` +
        `?per_page=${perPage}&page=${page.value}`;

      const response = await fetch(url);

      if (!response.ok) {
        const message = await response.text();

        let reason = message;

        try {
          reason = JSON.parse(message).message || message;
        } catch {
          // 保留原始错误信息
        }

        throw new Error(`GitHub API 请求失败 (${response.status}): ${reason}`);
      }

      // Response 只读取一次
      data = (await response.json()) as any[];

      // 保存缓存
      sessionStorage.setItem(
        cacheKey,
        JSON.stringify({
          time: Date.now(),
          data,
        }),
      );
    }

    releases.value.push(...data);

    hasMore.value = data.length === perPage;
    page.value++;
  } catch (e) {
    error.value = e instanceof Error ? e.message : "加载失败，请稍后重试。";
  } finally {
    loading.value = false;
  }
}

function formatDate(date: string) {
  const d = new Date(date);

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}/${month}/${day}`;
}

function renderMarkdown(body: string | null) {
  if (!body) return "*暂无更新说明*";

  // 查找 Update log: 标题
  const match = body.match(/^#{1,6}\s*Update\s*log\s*:?.*$/im);

  // 只保留 Update log 标题之后的内容
  if (!match || match.index === undefined) {
    return "*暂无 Update log 内容*";
  }

  const content = body.slice(match.index + match[0].length).trim();

  return md.render(content || "*暂无更新内容*");
}

onMounted(() => {
  loadReleases();
});
</script>

<template>
  <div class="releases-container">
    <div v-if="loading && releases.length === 0" class="status">
      Loading Releases...
    </div>

    <div v-if="error" class="error">
      {{ error }}
      <button @click="loadReleases">Retry</button>
    </div>

    <div v-for="release in releases" :key="release.id" class="release-item">
      <div class="release-header">
        <h1>{{ release.name || release.tag_name }}</h1>

        <div class="release-tags">
          <span v-if="release.prerelease" class="tag prerelease">
            Pre-release
          </span>

          <span v-else class="tag latest" v-if="release.id === releases[0]?.id">
            Latest
          </span>
        </div>
      </div>

      <div class="release-date">
        <span>Date: </span>
        {{ formatDate(release.published_at) }}
      </div>

      <div class="release-body" v-html="renderMarkdown(release.body)"></div>

      <a
        :href="release.html_url"
        target="_blank"
        rel="noopener noreferrer"
        class="github-link"
      >
        View on GitHub →
      </a>
    </div>

    <div v-if="!loading && releases.length === 0 && !error" class="status">
      No Releases
    </div>

    <div v-if="releases.length > 0" class="load-more">
      <button v-if="hasMore" :disabled="loading" @click="loadReleases">
        {{ loading ? "Loading..." : "Load More" }}
      </button>

      <span v-else>Already at the bottom</span>
    </div>
  </div>
</template>

<style scoped>
.release-item {
  padding: 24px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.release-header {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.release-header h2 {
  margin: 0;
  border: none;
  font-size: 1.5rem;
}

.release-tags {
  display: flex;
  gap: 8px;
}

.tag {
  padding: 3px 9px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
}

.version {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.latest {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.prerelease {
  background: var(--vp-c-warning-soft);
  color: var(--vp-c-warning-1);
}

.release-date {
  margin: 12px 0 20px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.release-body {
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.release-body :deep(h1),
.release-body :deep(h2),
.release-body :deep(h3) {
  border: none;
  margin-top: 20px;
}

.release-body :deep(pre) {
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  background: var(--vp-code-block-bg);
}

.release-body :deep(code) {
  font-family: var(--vp-font-family-mono);
}

.release-body :deep(blockquote) {
  padding: 0 16px;
  border-left: 4px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.release-body :deep(img) {
  max-width: 100%;
  border-radius: 8px;
}

.github-link {
  display: inline-block;
  margin-top: 16px;
  font-size: 14px;
  font-weight: 500;
}

.status {
  padding: 30px 0;
  color: var(--vp-c-text-2);
  text-align: center;
}

.error {
  padding: 16px;
  border-radius: 8px;
  background: var(--vp-c-danger-soft);
  color: var(--vp-c-danger-1);
}

.error button {
  margin-left: 12px;
  cursor: pointer;
}

.load-more {
  padding: 28px 0;
  text-align: center;
  color: var(--vp-c-text-2);
}

.load-more button {
  padding: 9px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.load-more button:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.load-more button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
