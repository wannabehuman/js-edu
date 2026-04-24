<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import CodePlayground from '$lib/components/CodePlayground.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  onMount(() => markChapterRead('js/closures'));

  const counterCode = `function makeCounter() {
  let count = 0;
  return {
    inc()  { count++; return count; },
    dec()  { count--; return count; },
    peek() { return count; }
  };
}

const a = makeCounter();
const b = makeCounter();
console.log(a.inc(), a.inc(), a.inc()); // 1 2 3
console.log(b.inc());                    // 1  (독립된 환경)
console.log(a.peek(), b.peek());         // 3  1`;

  const loopCode = `// 고전 문제: var 와 for 루프
const fns = [];
for (var i = 0; i < 3; i++) {
  fns.push(() => console.log('var', i));
}
fns.forEach(f => f()); // var 3, var 3, var 3

// let 은 루프마다 새 바인딩
const fns2 = [];
for (let j = 0; j < 3; j++) {
  fns2.push(() => console.log('let', j));
}
fns2.forEach(f => f()); // let 0, let 1, let 2`;
</script>

<Chapter title="스코프와 클로저" track="JS · CH. 02">
  <div class="prose">
    <p>
      <strong>클로저</strong>는 "함수 + 그 함수가 선언된 시점의 <em>렉시컬 환경</em>" 을 묶은 덩어리다.
      JS 의 모든 함수는 클로저다. 보통 이 이름을 입에 올릴 때는,
      <em>바깥 함수의 지역 변수를 안쪽 함수가 붙잡고 있을 때</em> 다.
    </p>

    <h2>렉시컬 스코프</h2>
    <p>
      JS 는 "함수가 어디서 <em>호출</em>됐느냐" 가 아니라 "어디서 <em>선언</em>됐느냐" 로 바깥 변수를 찾는다.
      이것이 <strong>렉시컬(lexical) 스코프</strong> 다. 이미 소스 코드의 중첩 관계만 보면
      스코프 체인이 결정된다.
    </p>

    <h2>카운터 만들기 — 고전 예제</h2>
    <CodePlayground code={counterCode} title="makeCounter" height={240} />
    <p>
      <code>count</code> 는 <code>makeCounter</code> 가 반환된 뒤에도 사라지지 않는다.
      반환된 세 함수가 <em>같은 환경</em>을 공유하며 붙잡고 있기 때문이다.
      <code>a</code> 와 <code>b</code> 는 각자 다른 환경을 가진다 — 그래서 독립적으로 센다.
    </p>

    <Callout kind="note" title="왜 '붙잡는다'가 중요한가">
      <p>
        클로저가 만든 환경은 GC(가비지 컬렉터) 가 수거하지 못한다.
        DOM 이벤트 핸들러에서 바깥 큰 객체를 참조하면 의도치 않게 메모리를 오래 쥐게 될 수 있다.
        "필요 없으면 참조를 끊어라" 는 이 맥락에서 나온다.
      </p>
    </Callout>

    <h2>var 와 let — 루프 문제</h2>
    <CodePlayground code={loopCode} title="var vs let in loops" height={260} />
    <p>
      <code>var</code> 는 함수 스코프라 루프 전체가 하나의 <code>i</code> 를 공유한다.
      루프가 끝난 뒤 실행된 콜백이 모두 최종 값을 본다. <code>let</code> 은 블록 스코프 &mdash;
      매 iteration마다 새로운 바인딩이 만들어져서 각 콜백은 그때의 <code>j</code> 를 붙잡는다.
    </p>
  </div>

  <Figure label="FIG" number="01" caption="스코프 체인 — 안쪽 함수가 바깥 환경을 체인으로 참조한다">
    <svg viewBox="0 0 360 320" aria-hidden="true">
      <defs>
        <pattern id="gridCL" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arrCL" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="360" height="320" fill="url(#gridCL)"/>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="30" y="30" width="300" height="80"/>
        <text x="180" y="22" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">GLOBAL ENVIRONMENT</text>
        <text x="60" y="60" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">makeCounter</text>
        <text x="60" y="78" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">a, b</text>
        <text x="60" y="96" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">console, ...</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="60" y="135" width="240" height="70"/>
        <text x="180" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">makeCounter() ENV</text>
        <text x="90" y="160" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">count = 0</text>
        <text x="90" y="178" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">inc, dec, peek</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="100" y="230" width="160" height="60"/>
        <text x="180" y="223" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">inc() ENV</text>
        <text x="180" y="258" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">(arguments)</text>
        <text x="180" y="276" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">[[outer]] → makeCounter</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 180 230 L 180 205" marker-end="url(#arrCL)"/>
        <path d="M 180 135 L 180 110" marker-end="url(#arrCL)"/>
      </g>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/js/closures/quiz">확인 퀴즈 풀기 →</a>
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
