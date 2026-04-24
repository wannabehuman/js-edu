<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import NodePlayground from '$lib/components/NodePlayground.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  onMount(() => markChapterRead('node/streams'));

  const streamFiles = [
    {
      name: 'package.json',
      contents: `{ "name": "stream-demo", "type": "module" }\n`
    },
    {
      name: 'index.js',
      contents: `import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

// 1. 1..5 를 한 청크씩 흘려보내는 Readable
const src = Readable.from(['one', 'two', 'three', 'four', 'five']);

// 2. 각 청크를 대문자+번호로 바꾸는 Transform
let n = 0;
const upper = new Transform({
  objectMode: true,
  transform(chunk, _enc, cb) {
    n++;
    cb(null, \`[\${n}] \${String(chunk).toUpperCase()}\\n\`);
  }
});

// 3. 그 결과를 process.stdout 에 기록 (Writable)
await pipeline(src, upper, process.stdout);
console.log('--- done, processed', n, 'chunks ---');
`
    }
  ];
</script>

<Chapter title="스트림과 백프레셔" track="ND · CH. 03">
  <div class="prose">
    <p>
      <strong>스트림</strong>은 "한 번에 다 읽어서 메모리에 올리지 말고, 흐르게 처리하자" 는 추상이다.
      네 가지 종류가 있다: <strong>Readable</strong>(읽기 전용), <strong>Writable</strong>(쓰기 전용),
      <strong>Duplex</strong>(양쪽), <strong>Transform</strong>(입력을 받아 변환해서 출력).
    </p>

    <h2>왜 필요한가</h2>
    <p>
      10GB 로그 파일을 처리한다고 해보자. 전부 메모리에 올리면 터진다. 스트림은 작은 조각(chunk) 단위로
      읽고, 처리하고, 버린다. 처리 속도보다 읽는 속도가 빠르면 중간 버퍼가 쌓이는데, 이것을 막는 장치가
      <strong>백프레셔(backpressure)</strong> 다.
    </p>

    <h2>백프레셔의 두 신호</h2>
    <ul>
      <li><code>writable.write(chunk)</code> 가 <code>false</code> 를 반환 &mdash; "내가 처리 중이니 잠깐 멈춰" 신호.</li>
      <li><code>'drain'</code> 이벤트 &mdash; "이제 다시 받아도 돼" 신호.</li>
    </ul>

    <Callout kind="note" title="pipe 와 pipeline 을 쓰는 이유">
      <p>
        <code>src.pipe(dst)</code> 는 위의 <code>write / drain</code> 을 자동으로 처리한다.
        직접 연결하면 에러 전파와 정리가 까다롭다. 더 안전한 것은 <code>stream.pipeline</code>
        (Promise 버전도 있음) &mdash; 중간 단계 중 어디서 실패하든 모두 정리해 준다.
      </p>
    </Callout>

    <h2>Transform 한 줄 예시</h2>
    <pre><code>{`import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';

await pipeline(
  createReadStream('big.log'),
  createGzip(),                 // Transform: 압축
  createWriteStream('big.log.gz')
);`}</code></pre>
    <p>
      <code>pipeline</code> 이 각 단계 사이의 백프레셔와 에러 정리를 맡는다. 사용자는 읽기·쓰기의 <em>속도 불균형</em> 을
      직접 신경 쓰지 않아도 된다.
    </p>

    <h2>직접 실행해 보기</h2>
    <p>
      Readable → Transform → Writable 파이프라인. Transform 을 수정해서 청크를 어떻게 바꿀지 실험해 보자.
    </p>
    <NodePlayground files={streamFiles} command="node index.js" title="Readable → Transform → stdout" />
  </div>

  <Figure label="FIG" number="01" caption="Readable → Transform → Writable 과 백프레셔 방향">
    <svg viewBox="0 0 400 220" aria-hidden="true">
      <defs>
        <pattern id="gridST" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arrST" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="400" height="220" fill="url(#gridST)"/>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="#FAFAF5">
        <rect x="20" y="70" width="90" height="70"/>
        <text x="65" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">Readable</text>
        <text x="65" y="115" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">fs.createReadStream</text>

        <rect x="155" y="70" width="90" height="70"/>
        <text x="200" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">Transform</text>
        <text x="200" y="115" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">createGzip</text>

        <rect x="290" y="70" width="90" height="70"/>
        <text x="335" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">Writable</text>
        <text x="335" y="115" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">createWriteStream</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 110 95 L 155 95" marker-end="url(#arrST)"/>
        <path d="M 245 95 L 290 95" marker-end="url(#arrST)"/>
      </g>
      <text x="132" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7" fill="#6b6a63">chunk</text>
      <text x="267" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7" fill="#6b6a63">chunk</text>

      <g stroke="#B8322A" stroke-width="1" stroke-dasharray="3,3" fill="none">
        <path d="M 290 120 L 245 120" marker-end="url(#arrST)"/>
        <path d="M 155 120 L 110 120" marker-end="url(#arrST)"/>
      </g>
      <text x="200" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#B8322A">backpressure (write === false → pause)</text>
      <text x="200" y="185" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#6b6a63">'drain' 이벤트로 재개</text>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/node/streams/quiz">확인 퀴즈 풀기 →</a>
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
