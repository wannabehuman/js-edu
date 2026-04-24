<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import NodePlayground from '$lib/components/NodePlayground.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  onMount(() => markChapterRead('node/modules'));

  // ESM live binding vs CJS snapshot 비교
  const esmFiles = [
    {
      name: 'package.json',
      contents: `{ "name": "esm-demo", "type": "module" }\n`
    },
    {
      name: 'counter.js',
      contents: `export let count = 0;
export function inc() { count++; }
`
    },
    {
      name: 'index.js',
      contents: `import { count, inc } from './counter.js';
console.log('before:', count);
inc(); inc(); inc();
// ESM 의 live binding 덕분에 바뀐 값이 보인다.
import { count as c2 } from './counter.js';
console.log('after :', c2);
`
    }
  ];
</script>

<Chapter title="CommonJS와 ES 모듈" track="ND · CH. 02">
  <div class="prose">
    <p>
      Node 는 두 가지 모듈 시스템을 공존시킨다. 오래된 <strong>CommonJS</strong> (<code>require</code>, <code>module.exports</code>) 와
      표준 <strong>ES 모듈</strong> (<code>import</code>, <code>export</code>). 동일 파일이 어느 쪽으로 읽힐지는
      확장자와 <code>package.json</code> 의 <code>type</code> 필드로 결정된다.
    </p>

    <h2>무엇이 어떻게 결정되나</h2>
    <ul>
      <li><code>.cjs</code> → 무조건 CommonJS</li>
      <li><code>.mjs</code> → 무조건 ES 모듈</li>
      <li><code>.js</code> → 가장 가까운 <code>package.json</code> 의 <code>type</code> 값에 따른다 (기본 <code>commonjs</code>, <code>"type": "module"</code> 이면 ESM)</li>
    </ul>

    <h2>동작의 본질적 차이</h2>
    <table class="cmp">
      <thead><tr><th></th><th>CommonJS</th><th>ES Modules</th></tr></thead>
      <tbody>
        <tr><td>로딩</td><td>동기, 실행 시점에 평가</td><td>비동기, 정적 그래프 먼저 해석</td></tr>
        <tr><td>바인딩</td><td>값의 복사 (스냅샷)</td><td>살아있는 바인딩 (live binding)</td></tr>
        <tr><td>this</td><td>module.exports</td><td>undefined</td></tr>
        <tr><td>최상위 await</td><td>불가</td><td>가능</td></tr>
        <tr><td>순환 참조</td><td>부분 로드된 객체</td><td>정적 해석으로 대부분 해결</td></tr>
      </tbody>
    </table>

    <Callout kind="note" title="live binding 이란">
      <p>
        ESM 의 <code>export let x</code> 는 모듈 <em>자체의 x</em> 를 구독한다.
        모듈이 내부에서 x 를 바꾸면 import 한 쪽에서도 바뀐 값이 보인다. CommonJS 의
        <code>module.exports = &#123; x &#125;</code> 는 그 순간의 값만 복사해 주는 것이라 이후 내부 변경이 반영되지 않는다.
      </p>
    </Callout>

    <h2>라이브 바인딩 직접 실행</h2>
    <p>
      두 개의 파일로 테스트한다. <code>counter.js</code> 가 내부에서 <code>count</code> 를 증가시키면,
      <code>index.js</code> 에서 import 한 값도 따라 바뀐다.
    </p>
    <NodePlayground files={esmFiles} command="node index.js" title="ESM live binding" />

    <h2>require 해석 알고리즘 (요약)</h2>
    <ol>
      <li>상대/절대 경로면 그대로 파일을 찾는다.</li>
      <li>핵심 모듈(<code>fs</code> 등)이면 그걸 로드한다.</li>
      <li>아니면 가장 가까운 <code>node_modules</code> 에서 찾고, 없으면 상위 디렉토리로 올라간다.</li>
      <li>패키지면 그 패키지의 <code>main</code> / <code>exports</code> 필드로 진입점을 결정한다.</li>
    </ol>
  </div>

  <Figure label="FIG" number="01" caption="파일 확장자와 package.json type 필드로 결정되는 모듈 시스템">
    <svg viewBox="0 0 380 320" aria-hidden="true">
      <defs>
        <pattern id="gridNM" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arrNM" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="380" height="320" fill="url(#gridNM)"/>

      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <rect x="140" y="20" width="100" height="40"/>
        <text x="190" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">import foo</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 190 60 L 190 85" marker-end="url(#arrNM)"/>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="#FAFAF5">
        <rect x="100" y="90" width="180" height="50"/>
        <text x="190" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">파일 확장자 검사</text>
        <text x="190" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">.cjs / .mjs / .js</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 140 140 L 80 180" marker-end="url(#arrNM)"/>
        <path d="M 240 140 L 300 180" marker-end="url(#arrNM)"/>
        <path d="M 190 140 L 190 180" marker-end="url(#arrNM)"/>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="#FAFAF5">
        <rect x="20" y="185" width="120" height="50"/>
        <text x="80" y="205" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">.cjs</text>
        <text x="80" y="223" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">CommonJS</text>

        <rect x="150" y="185" width="80" height="50"/>
        <text x="190" y="205" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">.js</text>
        <text x="190" y="223" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">type ↓</text>

        <rect x="240" y="185" width="120" height="50"/>
        <text x="300" y="205" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">.mjs</text>
        <text x="300" y="223" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">ES Module</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 190 235 L 190 260" marker-end="url(#arrNM)"/>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="#FAFAF5">
        <rect x="80" y="265" width="220" height="45"/>
        <text x="190" y="285" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">package.json · "type" 결정</text>
        <text x="190" y="301" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">"module" → ESM · default → CJS</text>
      </g>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/node/modules/quiz">확인 퀴즈 풀기 →</a>
  </div>
</Chapter>

<style>
  .prose :global(strong) { font-weight: 700; }
  .prose :global(em) { font-style: italic; color: var(--accent); }
  .cmp {
    width: 100%;
    border-collapse: collapse;
    margin: var(--space-4) 0;
    font-size: var(--fs-sm);
  }
  .cmp th, .cmp td {
    border: 1px solid var(--rule-soft);
    padding: var(--space-2) var(--space-3);
    text-align: left;
    vertical-align: top;
  }
  .cmp th {
    background: var(--bg-alt);
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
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
