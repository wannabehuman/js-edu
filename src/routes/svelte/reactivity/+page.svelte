<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  // 실제 반응성 데모
  let count = $state(0);
  const doubled = $derived(count * 2);
  const parity = $derived(count % 2 === 0 ? '짝수' : '홀수');

  onMount(() => markChapterRead('svelte/reactivity'));
</script>

<Chapter title="반응성과 런즈(runes)" track="SV · CH. 01">
  <div class="prose">
    <p>
      Svelte 5 의 반응성은 <strong>컴파일 타임에</strong> 결정된다.
      <code>$state</code>, <code>$derived</code>, <code>$effect</code> 같은 표식(runes)을 본 컴파일러가
      값이 바뀌었을 때 어느 지점을 다시 계산할지 그래프를 엮어 둔다.
      React 의 훅처럼 런타임에 추적하는 방식과는 다르다.
    </p>

    <h2>세 가지 기본 룬</h2>
    <ul>
      <li><code>$state</code> — 변경 가능한 반응성 값. 값이 바뀌면 의존하는 곳이 자동 갱신된다.</li>
      <li><code>$derived</code> — 다른 반응성 값으로부터 파생되는 계산. 자동으로 메모된다.</li>
      <li><code>$effect</code> — 반응성 값이 바뀔 때 실행되는 부수 효과. 구독/정리를 반환할 수 있다.</li>
    </ul>

    <Callout kind="note" title="왜 Svelte 가 '컴파일러 프레임워크' 로 불리나">
      <p>
        런타임 라이브러리가 가상 DOM을 diff 하는 대신, 컴파일러가 <em>어느 DOM 조각을 갱신해야 하는지</em>
        미리 계산해서 코드로 새겨 둔다. 그래서 런타임 코드가 작고, 리렌더가 "컴포넌트 전체" 가 아니라
        "해당 텍스트 노드" 수준으로 좁다.
      </p>
    </Callout>

    <h2>살아있는 예제</h2>
    <p>
      아래 버튼을 눌러보자. <code>count</code> 는 <code>$state</code>, <code>doubled</code> 와
      <code>parity</code> 는 <code>$derived</code> 다.
    </p>

    <div class="demo">
      <div class="demo__row">
        <span class="label">COUNT</span>
        <strong class="demo__val">{count}</strong>
      </div>
      <div class="demo__row">
        <span class="label">DOUBLED ($derived)</span>
        <strong class="demo__val">{doubled}</strong>
      </div>
      <div class="demo__row">
        <span class="label">PARITY ($derived)</span>
        <strong class="demo__val">{parity}</strong>
      </div>
      <div class="demo__actions">
        <button class="btn" onclick={() => count--}>−</button>
        <button class="btn btn--primary" onclick={() => count++}>+</button>
        <button class="btn" onclick={() => (count = 0)}>reset</button>
      </div>
    </div>
  </div>

  <Figure label="FIG" number="01" caption="반응성 그래프 — $state 의 변화가 $derived 로 전파된다">
    <svg viewBox="0 0 360 300" aria-hidden="true">
      <defs>
        <pattern id="grid4" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arr3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="360" height="300" fill="url(#grid4)"/>

      <!-- $state node -->
      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <circle cx="80" cy="150" r="36"/>
        <text x="80" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#2B4BFF">$state</text>
        <text x="80" y="163" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">count</text>
      </g>

      <!-- $derived nodes -->
      <g stroke="#2B4BFF" stroke-width="1.2" fill="#FAFAF5">
        <rect x="210" y="60" width="120" height="50"/>
        <text x="270" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">$derived</text>
        <text x="270" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">doubled</text>

        <rect x="210" y="130" width="120" height="50"/>
        <text x="270" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">$derived</text>
        <text x="270" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">parity</text>

        <rect x="210" y="200" width="120" height="50"/>
        <text x="270" y="220" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">$effect</text>
        <text x="270" y="236" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">render</text>
      </g>

      <!-- Arrows -->
      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 116 140 L 210 85" marker-end="url(#arr3)"/>
        <path d="M 116 150 L 210 155" marker-end="url(#arr3)"/>
        <path d="M 116 160 L 210 225" marker-end="url(#arr3)"/>
      </g>

      <!-- Labels -->
      <text x="155" y="108" font-family="IBM Plex Mono, monospace" font-size="7" fill="#6b6a63">depends on</text>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/svelte/reactivity/quiz">확인 퀴즈 풀기 →</a>
  </div>
</Chapter>

<style>
  .prose :global(strong) { font-weight: 700; }
  .prose :global(em) { font-style: italic; color: var(--accent); }

  .demo {
    border: 1px solid var(--rule);
    padding: var(--space-4) var(--space-5);
    margin: var(--space-4) 0;
    background: var(--bg);
  }
  .demo__row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: var(--space-2) 0;
    border-bottom: 1px dashed var(--rule-soft);
  }
  .demo__row:last-of-type { border-bottom: none; }
  .demo__val {
    font-family: var(--font-mono);
    font-size: var(--fs-lg);
    color: var(--accent);
  }
  .demo__actions {
    display: flex;
    gap: var(--space-2);
    margin-top: var(--space-3);
    padding-top: var(--space-3);
    border-top: 1px solid var(--rule);
  }
  .btn {
    font: inherit;
    padding: var(--space-2) var(--space-4);
    border: 1px solid var(--rule);
    background: var(--bg);
    cursor: pointer;
    font-family: var(--font-mono);
  }
  .btn:hover { border-color: var(--accent); color: var(--accent); }
  .btn--primary { background: var(--accent); color: var(--bg); border-color: var(--accent); }
  .btn--primary:hover { background: #1f3ad9; color: var(--bg); }

  .cta {
    margin-top: var(--space-6);
    padding-top: var(--space-5);
    border-top: 1px solid var(--rule);
  }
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
