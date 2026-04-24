<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  onMount(() => markChapterRead('svelte/kit-routing'));
</script>

<Chapter title="SvelteKit 라우팅과 load" track="SV · CH. 03">
  <div class="prose">
    <p>
      SvelteKit 은 <strong>파일 기반 라우팅</strong> 이다. <code>src/routes</code> 아래의 폴더 구조가 그대로 URL 이 되고,
      각 폴더의 특수 파일들이 라우트의 동작을 결정한다.
    </p>

    <h2>특수 파일 명명 규칙</h2>
    <ul>
      <li><code>+page.svelte</code> — 해당 URL 의 페이지 UI</li>
      <li><code>+page.ts</code> / <code>+page.server.ts</code> — 클라이언트 또는 서버에서 돌 <code>load</code></li>
      <li><code>+layout.svelte</code> — 하위 모든 라우트를 감싸는 레이아웃</li>
      <li><code>+server.ts</code> — JSON API 엔드포인트 (GET/POST 등)</li>
      <li><code>+error.svelte</code> — 해당 범위의 에러 처리 UI</li>
    </ul>

    <h2>동적 세그먼트</h2>
    <pre><code>{`src/routes/
  blog/
    +page.svelte            // /blog
    [slug]/
      +page.svelte          // /blog/hello
      +page.ts              // load({ params }) — params.slug 사용
  docs/
    [...rest]/
      +page.svelte          // /docs/a/b/c — rest = ['a','b','c']
`}</code></pre>

    <h2>load — 서버/클라이언트 경계</h2>
    <p>
      <code>+page.ts</code> 의 <code>load</code> 는 서버에서 한 번(SSR), 이후 클라이언트 이동 시 그쪽에서 실행된다.
      <code>+page.server.ts</code> 의 <code>load</code> 는 <strong>언제나 서버에서만</strong> 실행된다 &mdash;
      DB 쿠키/시크릿처럼 클라이언트로 새어나가면 안 되는 코드 자리다.
    </p>

    <Callout kind="warn" title="둘을 섞어 쓸 때">
      <p>
        같은 라우트에 <code>+page.ts</code> 와 <code>+page.server.ts</code> 를 모두 두면, 서버가 먼저 돌고 그 결과가
        클라이언트의 <code>load</code> 에 <code>data</code> 로 전달된다. "민감한 작업은 서버에 두고, UI 상태에
        가까운 변환은 클라이언트" 식으로 나눠 쓴다.
      </p>
    </Callout>

    <h2>폼 액션 — progressive enhancement</h2>
    <p>
      <code>+page.server.ts</code> 에 <code>actions</code> 객체를 내보내면, <code>&lt;form method="POST"&gt;</code> 제출이
      JS 없이도 동작한다. <code>use:enhance</code> 를 붙이면 같은 UX 가 JS 로 매끄럽게 이어진다.
      "JS 꺼져도 돌아가는 앱" 을 기본값으로 두는 설계다.
    </p>
  </div>

  <Figure label="FIG" number="01" caption="라우트 파일과 요청 흐름 (SSR · CSR · 서버 액션)">
    <svg viewBox="0 0 380 320" aria-hidden="true">
      <defs>
        <pattern id="gridSK" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arrSK" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="380" height="320" fill="url(#gridSK)"/>

      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <rect x="20" y="30" width="140" height="50"/>
        <text x="90" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">Browser</text>
        <text x="90" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">GET /blog/hello</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <rect x="220" y="30" width="140" height="50"/>
        <text x="290" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">Server</text>
        <text x="290" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">SvelteKit handler</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 160 55 L 220 55" marker-end="url(#arrSK)"/>
        <path d="M 220 70 L 160 70" marker-end="url(#arrSK)"/>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="#FAFAF5">
        <rect x="140" y="110" width="220" height="180"/>
        <text x="250" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">route: /blog/[slug]</text>

        <line x1="140" y1="140" x2="360" y2="140"/>
        <text x="160" y="131" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">+layout.server.ts</text>

        <line x1="140" y1="170" x2="360" y2="170"/>
        <text x="160" y="161" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">+page.server.ts · load()</text>

        <line x1="140" y1="200" x2="360" y2="200"/>
        <text x="160" y="191" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">+page.ts · load()</text>

        <line x1="140" y1="240" x2="360" y2="240"/>
        <text x="160" y="221" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">+page.svelte</text>
        <text x="160" y="234" font-family="IBM Plex Mono, monospace" font-size="7" fill="#6b6a63">SSR → HTML, 이후 hydrate</text>

        <text x="160" y="261" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">+error.svelte</text>
        <text x="160" y="274" font-family="IBM Plex Mono, monospace" font-size="7" fill="#6b6a63">경계 에러 처리</text>
      </g>

      <text x="30" y="170" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">파일별</text>
      <text x="30" y="182" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">실행 영역</text>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/svelte/kit-routing/quiz">확인 퀴즈 풀기 →</a>
  </div>
</Chapter>

<style>
  .prose :global(strong) { font-weight: 700; }
  .prose :global(em) { font-style: italic; color: var(--accent); }
  .cta { margin-top: var(--space-6); padding-top: var(--space-5); border-top: 1px solid var(--rule); }
  .cta__btn {
    display: inline-block;
    padding: var(--space-3) var(--space-5);
    border: 1px solid var(--accent);
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
  }
  .cta__btn:hover { background: var(--accent); color: var(--bg); }
</style>
