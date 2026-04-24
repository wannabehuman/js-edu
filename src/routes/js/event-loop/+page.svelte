<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  onMount(() => markChapterRead('js/event-loop'));
</script>

<Chapter title="이벤트 루프와 태스크 큐" track="JS · CH. 01">
  <div class="prose">
    <p>
      JavaScript 엔진은 <strong>하나의 호출 스택</strong>만 가진 싱글 스레드로 동작한다.
      그러면서도 네트워크 요청이 오가고, 타이머가 울리고, UI가 멈추지 않는 것처럼 보이는 이유는
      엔진 <em>바깥</em>의 <strong>이벤트 루프</strong>와 <strong>태스크 큐</strong>가
      일을 넘겨주기 때문이다.
    </p>
    <p>
      브라우저와 Node.js 모두 이 그림을 따르지만, 세부 큐 구성은 다르다. 먼저 가장 단순한 모델을 본다.
    </p>

    <h2>구성 요소</h2>
    <ul>
      <li><strong>콜 스택 (Call Stack)</strong> — 현재 실행 중인 함수 프레임의 더미.</li>
      <li><strong>힙 (Heap)</strong> — 객체가 실제로 놓이는 메모리 영역.</li>
      <li><strong>태스크 큐 (Task Queue / Macrotask)</strong> — <code>setTimeout</code>, I/O 콜백 등.</li>
      <li><strong>마이크로태스크 큐 (Microtask Queue)</strong> — <code>Promise.then</code>, <code>queueMicrotask</code>.</li>
      <li><strong>이벤트 루프 (Event Loop)</strong> — 스택이 비었을 때 큐에서 꺼내 실행.</li>
    </ul>

    <h2>실행 규칙</h2>
    <p>
      이벤트 루프의 한 <em>틱</em>(tick)은 대략 다음 순서로 돈다:
    </p>
    <ol>
      <li>콜 스택의 동기 코드를 끝까지 실행한다.</li>
      <li>마이크로태스크 큐를 <strong>전부</strong> 비운다.</li>
      <li>태스크 큐에서 <strong>하나</strong>를 꺼내 스택에 올린다.</li>
      <li>렌더 기회가 있으면 렌더링한다 (브라우저).</li>
      <li>다시 1로.</li>
    </ol>

    <Callout kind="note" title="마이크로태스크는 왜 '전부'인가">
      <p>
        마이크로태스크 사이사이에 다른 태스크가 끼어들면 Promise 체인의 중간 상태가 UI에 노출될 수 있다.
        이를 막기 위해 마이크로태스크 큐는 <em>비워질 때까지</em> 계속 실행한다.
        따라서 <code>.then</code> 안에서 또 Promise 를 만들면 그것도 같은 틱에 처리된다.
      </p>
    </Callout>

    <h2>짧은 예제</h2>
    <pre><code>{`console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
// 출력: A D C B`}</code></pre>
    <p>
      <code>A</code>, <code>D</code> 는 동기라 먼저 나온다. 스택이 비면 먼저 마이크로태스크 큐를 비우므로
      <code>C</code> 가 나오고, 그 다음에 태스크 큐에서 <code>setTimeout</code> 콜백을 꺼내 <code>B</code> 를 찍는다.
    </p>
  </div>

  <Figure label="FIG" number="01" caption="브라우저 이벤트 루프의 구성 요소와 데이터 흐름">
    <svg viewBox="0 0 420 360" aria-hidden="true">
      <defs>
        <pattern id="grid2" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arr2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="420" height="360" fill="url(#grid2)"/>

      <!-- Engine box -->
      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="20" y="40" width="200" height="170"/>
        <text x="120" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">JS ENGINE</text>

        <!-- Call Stack -->
        <rect x="40" y="60" width="70" height="130"/>
        <text x="75" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">CALL STACK</text>
        <line x1="40" y1="90" x2="110" y2="90"/>
        <line x1="40" y1="120" x2="110" y2="120"/>
        <line x1="40" y1="150" x2="110" y2="150"/>
        <text x="75" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">main</text>
        <text x="75" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">f()</text>
        <text x="75" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">g()</text>

        <!-- Heap -->
        <rect x="130" y="60" width="70" height="130"/>
        <text x="165" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">HEAP</text>
        <circle cx="150" cy="90" r="8"/>
        <circle cx="180" cy="110" r="10"/>
        <circle cx="155" cy="140" r="6"/>
        <circle cx="185" cy="165" r="9"/>
      </g>

      <!-- Web APIs -->
      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="260" y="40" width="140" height="70"/>
        <text x="330" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">WEB APIs</text>
        <text x="330" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">setTimeout · fetch</text>
        <text x="330" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">DOM · I/O</text>
      </g>

      <!-- Microtask queue -->
      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="260" y="140" width="140" height="34"/>
        <line x1="295" y1="140" x2="295" y2="174"/>
        <line x1="330" y1="140" x2="330" y2="174"/>
        <line x1="365" y1="140" x2="365" y2="174"/>
        <text x="330" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">MICROTASK QUEUE</text>
        <text x="277" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7" fill="#111">.then</text>
      </g>

      <!-- Task queue -->
      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="260" y="210" width="140" height="34"/>
        <line x1="295" y1="210" x2="295" y2="244"/>
        <line x1="330" y1="210" x2="330" y2="244"/>
        <line x1="365" y1="210" x2="365" y2="244"/>
        <text x="330" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">TASK QUEUE</text>
        <text x="277" y="231" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7" fill="#111">cb</text>
      </g>

      <!-- Event loop arrows -->
      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 260 157 Q 230 157 230 125 Q 230 95 110 95" marker-end="url(#arr2)"/>
        <path d="M 260 227 Q 240 227 240 180 Q 240 150 110 150" marker-end="url(#arr2)"/>
      </g>

      <!-- Event loop label -->
      <g stroke="#2B4BFF" stroke-width="1" fill="none">
        <circle cx="220" cy="280" r="36"/>
        <path d="M 220 244 A 36 36 0 1 1 184 280" stroke-width="1.2" marker-end="url(#arr2)"/>
        <text x="220" y="285" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">EVENT LOOP</text>
      </g>

      <!-- Caption leader lines -->
      <g stroke="#111" stroke-width="0.5" fill="none">
        <line x1="110" y1="125" x2="150" y2="125" stroke-dasharray="2,2"/>
        <line x1="260" y1="75" x2="245" y2="75" stroke-dasharray="2,2"/>
      </g>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/js/event-loop/quiz">확인 퀴즈 풀기 →</a>
  </div>
</Chapter>

<style>
  .prose :global(strong) { font-weight: 700; }
  .prose :global(em) { font-style: italic; color: var(--accent); }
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
    letter-spacing: 0.04em;
  }
  .cta__btn:hover { background: var(--accent); color: var(--bg); }
</style>
