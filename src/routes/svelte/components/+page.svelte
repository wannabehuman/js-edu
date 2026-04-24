<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  // 데모용 로컬 상태
  let name = $state('월드');
  let items = $state(['하나', '둘']);
  let newItem = $state('');

  onMount(() => markChapterRead('svelte/components'));
</script>

<Chapter title="컴포넌트와 props / 슬롯" track="SV · CH. 02">
  <div class="prose">
    <p>
      Svelte 컴포넌트는 <code>.svelte</code> 파일 하나다. 그 안에 <code>&lt;script&gt;</code>, 마크업, <code>&lt;style&gt;</code> 이
      함께 있다. 컴포넌트 간 경계는 세 가지로 묶인다: <strong>props</strong>,
      <strong>snippets (slots 후속)</strong>, <strong>콜백 prop / 양방향 바인딩</strong>.
    </p>

    <h2>props — $props()</h2>
    <p>
      Svelte 5 에서는 <code>$props()</code> 룬이 이전 <code>export let</code> 을 대체한다.
      구조 분해로 기본값을 준다.
    </p>
    <pre><code>{`<script lang="ts">
  interface Props { label: string; count?: number; }
  let { label, count = 0 }: Props = $props();
</script>
<button>{label} · {count}</button>`}</code></pre>

    <h2>children snippet — 슬롯 대체</h2>
    <p>
      자식 내용은 <code>children</code> 이라는 특수 snippet 으로 전달된다.
      <code>&#123;@render children?.()&#125;</code> 로 렌더링한다.
      이름 있는 슬롯은 <code>&#123;#snippet foo()&#125;...&#123;/snippet&#125;</code> 로 정의하고 prop 으로 넘긴다.
    </p>

    <Callout kind="note" title="slot 은 어디로 갔나">
      <p>
        Svelte 5 의 snippet 이 slot 을 대체한다. 4 와의 호환을 위해 slot 이 아직 남아있지만,
        새 코드에서는 snippet 을 쓰는 것을 권장한다. 타입이 잡히고, 인자를 넘기기도 쉽고, 컴파일러가 더 최적화할 수 있다.
      </p>
    </Callout>

    <h2>이벤트는 콜백 prop 으로</h2>
    <p>
      Svelte 5 는 <code>createEventDispatcher</code> 대신 <strong>함수 prop</strong> 을 쓰는 것을 권장한다.
      예: <code>&lt;Child onchange=&#123;v =&gt; ...&#125; /&gt;</code>. 이름에 제약이 없고, 타입도 자연스럽게 잡힌다.
    </p>

    <h2>양방향 바인딩 — $bindable</h2>
    <p>
      자식이 부모 값을 직접 쓰고 싶을 때, 자식 쪽 prop 을 <code>$bindable()</code> 로 열어두면
      부모에서 <code>bind:value</code> 로 연결할 수 있다. 양방향이 꼭 필요할 때만 쓴다 &mdash;
      대부분은 "부모가 값을 주고 자식이 콜백으로 변경 요청" 쪽이 추론하기 쉽다.
    </p>

    <h2>살아있는 데모</h2>
    <div class="demo">
      <label class="row">
        <span class="label">NAME</span>
        <input bind:value={name} />
      </label>
      <p class="greet">안녕, <strong>{name}</strong>.</p>

      <div class="row">
        <span class="label">ITEMS</span>
        <div class="chips">
          {#each items as it, i}
            <span class="chip">{it} <button class="chip__x" onclick={() => (items = items.toSpliced(i, 1))} aria-label="remove">×</button></span>
          {/each}
        </div>
      </div>

      <form class="addform" onsubmit={(e) => { e.preventDefault(); if (!newItem) return; items = [...items, newItem]; newItem = ''; }}>
        <input bind:value={newItem} placeholder="새 항목" />
        <button type="submit" class="btn btn--primary">추가</button>
      </form>
    </div>
  </div>

  <Figure label="FIG" number="01" caption="props · children snippet · 콜백 prop 이 만드는 데이터 흐름">
    <svg viewBox="0 0 360 280" aria-hidden="true">
      <defs>
        <pattern id="gridSC" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arrSC" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="360" height="280" fill="url(#gridSC)"/>

      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <rect x="110" y="20" width="140" height="60"/>
        <text x="180" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">Parent</text>
        <text x="180" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">&lt;Child label .. /&gt;</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <rect x="110" y="190" width="140" height="60"/>
        <text x="180" y="215" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">Child</text>
        <text x="180" y="232" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">$props() · render children</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 150 80 L 150 190" marker-end="url(#arrSC)"/>
        <path d="M 210 190 L 210 80" marker-end="url(#arrSC)"/>
      </g>
      <text x="90" y="135" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">props</text>
      <text x="90" y="150" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">children snippet</text>
      <text x="220" y="140" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">callback prop</text>
      <text x="220" y="155" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">(bind:value)</text>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/svelte/components/quiz">확인 퀴즈 풀기 →</a>
  </div>
</Chapter>

<style>
  .prose :global(strong) { font-weight: 700; }
  .prose :global(em) { font-style: italic; color: var(--accent); }

  .demo {
    border: 1px solid var(--rule);
    padding: var(--space-4);
    margin: var(--space-4) 0;
    background: var(--bg);
  }
  .row {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    margin-bottom: var(--space-3);
  }
  input {
    font: inherit;
    font-family: var(--font-mono);
    padding: 6px 10px;
    border: 1px solid var(--rule);
    background: var(--bg);
    flex: 1;
  }
  input:focus { outline: none; border-color: var(--accent); }

  .greet { font-family: var(--font-sans); font-size: var(--fs-md); margin: var(--space-2) 0 var(--space-3); }
  .chips { display: flex; gap: var(--space-2); flex-wrap: wrap; flex: 1; }
  .chip { display: inline-flex; gap: 6px; align-items: center; padding: 4px 10px; border: 1px solid var(--accent); color: var(--accent); font-family: var(--font-mono); font-size: var(--fs-sm); }
  .chip__x { background: none; border: none; color: inherit; cursor: pointer; font: inherit; padding: 0 2px; line-height: 1; }
  .chip__x:hover { color: var(--danger); }
  .addform { display: flex; gap: var(--space-2); margin-top: var(--space-3); }
  .btn {
    font: inherit;
    padding: 6px 14px;
    border: 1px solid var(--rule);
    background: var(--bg);
    cursor: pointer;
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
  }
  .btn--primary { background: var(--accent); color: var(--bg); border-color: var(--accent); }
  .btn--primary:hover { background: #1f3ad9; }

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
