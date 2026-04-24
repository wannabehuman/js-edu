<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import CodePlayground from '$lib/components/CodePlayground.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  onMount(() => markChapterRead('js/promises'));

  const basicCode = `const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve(42), 200);
});

p.then(v => console.log('got', v))
 .then(() => console.log('next tick'));

console.log('sync first');`;

  const asyncCode = `// async/await 는 then 체인의 변환이다.
function delay(ms, v) {
  return new Promise(r => setTimeout(() => r(v), ms));
}

async function main() {
  const a = await delay(100, 'A');
  const b = await delay(100, 'B');
  return a + b;
}

main().then(v => console.log('result =', v));
console.log('main() returned a Promise, not a value');`;

  const concurrencyCode = `// Promise.all — 모두 성공해야 성공
// Promise.race — 첫 번째로 끝나는 것 하나
function delay(ms, v, fail) {
  return new Promise((res, rej) => setTimeout(() => fail ? rej(v) : res(v), ms));
}

Promise.all([delay(100, 'a'), delay(200, 'b'), delay(50, 'c')])
  .then(arr => console.log('all:', arr));

Promise.race([delay(100, 'slow'), delay(30, 'fast')])
  .then(v => console.log('race winner:', v));

Promise.allSettled([delay(50, 'ok'), delay(80, 'boom', true)])
  .then(results => console.log('settled:', results));`;
</script>

<Chapter title="프로미스와 async/await" track="JS · CH. 04">
  <div class="prose">
    <p>
      프로미스는 <strong>아직 없는 값</strong>을 <em>값처럼</em> 다루게 해주는 상태 기계다.
      세 가지 상태만 있다: <code>pending</code>, <code>fulfilled</code>, <code>rejected</code>.
      한 번 <code>fulfilled</code> 또는 <code>rejected</code> 가 되면 그 상태로 고정된다.
    </p>

    <h2>기본 동작</h2>
    <CodePlayground code={basicCode} title="Promise basics" height={220} />
    <p>
      콜백 <code>resolve(42)</code> 가 호출되면 <code>.then</code> 에 등록된 함수가 <strong>마이크로태스크 큐</strong>에
      예약된다. 그래서 "sync first" 가 먼저 찍힌다.
    </p>

    <h2>async/await 는 자동 변환</h2>
    <CodePlayground code={asyncCode} title="async / await" height={260} />
    <p>
      <code>async</code> 함수는 항상 Promise 를 반환한다. <code>await</code> 는 사실상 <code>.then</code> 으로
      이어 붙이는 편의 문법이다. 컴파일러(엔진)는 <code>await</code> 지점마다 함수 실행을 쪼개서
      나머지를 <code>.then</code> 콜백으로 묶어 둔다.
    </p>

    <Callout kind="note" title="await 는 마이크로태스크">
      <p>
        <code>await</code> 뒤의 코드는 해당 Promise 가 settle 될 때 <strong>마이크로태스크</strong> 로 실행된다.
        <code>setTimeout</code> 콜백(매크로태스크) 보다 먼저 돈다. 이 부분은 CH. 01 이벤트 루프와 같이 보면 선명하다.
      </p>
    </Callout>

    <h2>여러 개 동시에</h2>
    <CodePlayground code={concurrencyCode} title="all / race / allSettled" height={280} />
  </div>

  <Figure label="FIG" number="01" caption="프로미스의 상태 기계">
    <svg viewBox="0 0 360 280" aria-hidden="true">
      <defs>
        <pattern id="gridPR" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arrPR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="360" height="280" fill="url(#gridPR)"/>

      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <circle cx="180" cy="70" r="42"/>
        <text x="180" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">pending</text>
        <text x="180" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">초기 상태</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <circle cx="80" cy="200" r="42"/>
        <text x="80" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">fulfilled</text>
        <text x="80" y="212" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">resolve(v)</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.4" fill="#FAFAF5">
        <circle cx="280" cy="200" r="42"/>
        <text x="280" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">rejected</text>
        <text x="280" y="212" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">reject(err)</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 150 100 L 110 170" marker-end="url(#arrPR)"/>
        <path d="M 210 100 L 250 170" marker-end="url(#arrPR)"/>
      </g>

      <text x="120" y="150" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">resolve</text>
      <text x="220" y="150" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">reject / throw</text>
      <text x="180" y="260" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">한번 확정되면 돌이킬 수 없다 (settled)</text>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/js/promises/quiz">확인 퀴즈 풀기 →</a>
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
