<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import NodePlayground from '$lib/components/NodePlayground.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  onMount(() => markChapterRead('node/runtime'));

  const helloFiles = [
    {
      name: 'package.json',
      contents: `{
  "name": "node-demo",
  "type": "module",
  "version": "0.0.1"
}
`
    },
    {
      name: 'index.js',
      contents: `// 이 코드는 당신의 브라우저 안에서 실제 Node.js 로 실행됩니다.
import os from 'node:os';
import { performance } from 'node:perf_hooks';

console.log('Node version :', process.version);
console.log('Platform     :', process.platform, '·', os.arch());
console.log('CWD          :', process.cwd());
console.log('argv         :', process.argv);

// 이벤트 루프 단계를 눈으로
setTimeout(()  => console.log('[timers]    setTimeout'), 0);
setImmediate(() => console.log('[check]     setImmediate'));
process.nextTick(() => console.log('[nextTick]  process.nextTick'));
Promise.resolve().then(() => console.log('[micro]     Promise.then'));
console.log('[sync]      top-level');

console.log('uptime       :', performance.now().toFixed(2), 'ms');
`
    }
  ];
</script>

<Chapter title="Node 런타임의 구조" track="ND · CH. 01">
  <div class="prose">
    <p>
      Node.js 는 "서버에서 JS 를 실행하는 것" 이 전부가 아니다.
      그것은 <strong>V8 자바스크립트 엔진</strong>, <strong>libuv</strong> (비동기 I/O 라이브러리),
      그리고 표준 라이브러리를 이루는 <strong>C++ 바인딩</strong> 의 조립체다.
    </p>

    <h2>층위</h2>
    <ul>
      <li><strong>JavaScript 층</strong> — 우리가 쓰는 <code>fs</code>, <code>http</code>, <code>stream</code> 등의 코어 모듈.</li>
      <li><strong>C++ 바인딩 층</strong> — JS 호출을 받아 V8 밖 세상과 연결한다.</li>
      <li><strong>V8</strong> — JS 코드를 기계어로 JIT 컴파일하고 힙을 관리한다.</li>
      <li><strong>libuv</strong> — 이벤트 루프, 스레드 풀, 논블로킹 파일 I/O, 네트워크, 타이머.</li>
    </ul>

    <h2>libuv 가 하는 일</h2>
    <p>
      브라우저에서는 이벤트 루프가 호스트(브라우저)의 구현이다. Node 에서는 libuv 가 그 역할을 한다.
      libuv 는 하나의 이벤트 루프와, <strong>기본 4개</strong>(변경 가능)의 스레드 풀로 구성된다.
      파일 시스템처럼 진짜로 블로킹되는 작업은 스레드 풀에 위임되고, 끝나면 콜백이 루프에 다시 올라온다.
    </p>

    <Callout kind="note" title="브라우저와 다른 점">
      <p>
        브라우저의 이벤트 루프는 <em>태스크/마이크로태스크</em> 두 큐 구분이 핵심이라면,
        Node 의 libuv 는 그 위에 <strong>단계(phase)</strong> 개념이 있다: timers → pending callbacks → idle/prepare →
        poll → check → close. 이 단계마다 큐가 따로 있고, 한 단계를 다 처리한 뒤 다음 단계로 넘어간다.
      </p>
    </Callout>

    <h2>왜 알아야 하나</h2>
    <p>
      <code>setImmediate</code> 과 <code>setTimeout(fn, 0)</code> 의 실행 순서 차이, <code>fs.readFile</code> 여러 개를
      동시에 호출했을 때의 동시성 한도, <code>process.nextTick</code> 이 <em>왜</em> 마이크로태스크보다 먼저 도는지는
      모두 이 구조에서 나온다.
    </p>

    <h2>브라우저 안의 Node 로 직접 실행</h2>
    <p>
      아래는 <strong>WebContainer</strong> 로 부팅된 진짜 Node.js 다. 서버에 올린 코드가 아니라
      당신의 브라우저 탭 안에서 돈다. 파일을 수정하고 ▶ run 을 누르면 결과가 오른쪽 터미널에 뜬다.
      처음 Boot 은 몇 초 걸린다.
    </p>
    <NodePlayground files={helloFiles} command="node index.js" title="hello + event loop" />
  </div>

  <Figure label="FIG" number="01" caption="Node.js 런타임의 구성 레이어">
    <svg viewBox="0 0 380 320" aria-hidden="true">
      <defs>
        <pattern id="grid3" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
      </defs>
      <rect width="380" height="320" fill="url(#grid3)"/>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="30" y="30" width="320" height="50"/>
        <text x="190" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">Your code · npm packages · core modules (fs/http/...)</text>
        <text x="190" y="22" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">JAVASCRIPT LAYER</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="30" y="100" width="320" height="50"/>
        <text x="190" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">node::fs_wrap · node::http_parser · …</text>
        <text x="190" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">C++ BINDINGS</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="30" y="170" width="150" height="120"/>
        <text x="105" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">V8</text>
        <text x="105" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">JS → machine code</text>
        <text x="105" y="220" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">Heap · GC</text>
        <text x="105" y="240" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">Call stack</text>
        <text x="105" y="270" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">(Ignition · TurboFan)</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <rect x="200" y="170" width="150" height="120"/>
        <text x="275" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">libuv</text>
        <text x="275" y="195" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">Event loop</text>
        <text x="275" y="215" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">Thread pool (×4)</text>
        <text x="275" y="235" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111">FS · net · timers</text>
        <text x="275" y="270" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">(epoll · kqueue · IOCP)</text>
      </g>

      <text x="190" y="310" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">OS kernel</text>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/node/runtime/quiz">확인 퀴즈 풀기 →</a>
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
  }
  .cta__btn:hover { background: var(--accent); color: var(--bg); }
</style>
