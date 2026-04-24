<script lang="ts">
  import { progress } from '$lib/stores/progress';
  import { CHAPTERS, chapterId, chapterUrl, quizUrl } from '$lib/content/chapters';

  const sections = [
    {
      code: 'JS',
      href: '/js',
      title: 'JavaScript',
      blurb: '브라우저/서버의 공통 언어. 값, 실행 컨텍스트, 스코프, 클로저, 이벤트 루프, 프로토타입, 비동기, 모듈까지.'
    },
    {
      code: 'ND',
      href: '/node',
      title: 'Node.js',
      blurb: 'V8 위에 올라간 서버 런타임. 이벤트 루프, libuv, 모듈 해석, 스트림, HTTP, 파일시스템.'
    },
    {
      code: 'SV',
      href: '/svelte',
      title: 'Svelte',
      blurb: '런타임이 아닌 컴파일러 프레임워크. 반응성 모델, 런즈(runes), 스토어, SvelteKit 라우팅.'
    }
  ];

  const hasProgress = $derived(
    Object.keys($progress.chaptersRead).length > 0 || Object.keys($progress.quizzes).length > 0
  );
  const readCount = $derived(Object.keys($progress.chaptersRead).length);
  const quizCount = $derived(Object.keys($progress.quizzes).length);
  const scoreSum = $derived(
    Object.values($progress.quizzes).reduce((acc, r) => acc + r.score, 0)
  );
  const totalPoints = $derived(
    CHAPTERS.reduce((acc, c) => acc + (c.hasQuiz ? 4 : 0), 0)
  );
  const nextUp = $derived.by(() => {
    for (const c of CHAPTERS) {
      if (!$progress.chaptersRead[chapterId(c)]) return { kind: 'read' as const, c };
    }
    for (const c of CHAPTERS) {
      if (c.hasQuiz && !$progress.quizzes[chapterId(c)]) return { kind: 'quiz' as const, c };
    }
    return null;
  });
</script>

<section class="cover">
  <div class="cover__grid">
    <div class="cover__text">
      <div class="cover__meta">
        <span class="label">EDITION 0.1 · 2026</span>
        <span class="label">자기주도 학습 매뉴얼</span>
      </div>
      <h1 class="cover__title">
        MAKING<br/>JAVASCRIPT
      </h1>
      <p class="cover__lead">
        브라우저와 서버에서 코드가 <em>실제로 무엇을 하는지</em> 그림과 이론으로 설명하고,
        직접 풀어보며 확인하는 학습용 매뉴얼.
      </p>
      <p class="cover__author">Written and drawn alongside Claude · illustrated with SVG</p>
    </div>

    <div class="cover__figure">
      <svg viewBox="0 0 360 300" class="isoplate" aria-hidden="true">
        <defs>
          <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
          </pattern>
        </defs>
        <rect width="360" height="300" fill="url(#grid)"/>

        <!-- Call Stack -->
        <g transform="translate(40, 60)" stroke="#2B4BFF" stroke-width="1.2" fill="none">
          <rect x="0" y="0" width="90" height="160"/>
          <line x1="0" y1="32" x2="90" y2="32"/>
          <line x1="0" y1="64" x2="90" y2="64"/>
          <line x1="0" y1="96" x2="90" y2="96"/>
          <line x1="0" y1="128" x2="90" y2="128"/>
          <text x="45" y="-8" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">CALL STACK</text>
          <text x="45" y="20" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">main()</text>
          <text x="45" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">run()</text>
          <text x="45" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">fetch()</text>
        </g>

        <!-- Heap -->
        <g transform="translate(160, 60)" stroke="#2B4BFF" stroke-width="1.2" fill="none">
          <rect x="0" y="0" width="70" height="70"/>
          <circle cx="20" cy="25" r="8"/>
          <circle cx="45" cy="40" r="10"/>
          <circle cx="25" cy="55" r="6"/>
          <text x="35" y="-8" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">HEAP</text>
        </g>

        <!-- Task Queue -->
        <g transform="translate(160, 160)" stroke="#2B4BFF" stroke-width="1.2" fill="none">
          <rect x="0" y="0" width="160" height="30"/>
          <line x1="40" y1="0" x2="40" y2="30"/>
          <line x1="80" y1="0" x2="80" y2="30"/>
          <line x1="120" y1="0" x2="120" y2="30"/>
          <text x="80" y="-8" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2B4BFF">TASK QUEUE</text>
          <text x="20" y="19" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">t1</text>
          <text x="60" y="19" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">t2</text>
          <text x="100" y="19" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#111">t3</text>
        </g>

        <!-- Event loop arrow -->
        <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
          <path d="M 160 175 Q 135 175 135 140 Q 135 110 130 110" marker-end="url(#arr)"/>
        </g>
        <defs>
          <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
          </marker>
        </defs>
        <text x="98" y="148" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">LOOP</text>
      </svg>
    </div>
  </div>

  {#if hasProgress}
    <div class="myprog rule-top">
      <span class="label">내 진도</span>
      <div class="myprog__row">
        <div class="myprog__stats">
          <div><strong>{readCount}</strong><span>/{CHAPTERS.length} 읽음</span></div>
          <div><strong>{quizCount}</strong><span>/{CHAPTERS.length} 퀴즈</span></div>
          <div><strong>{scoreSum}</strong><span>/{totalPoints} 점</span></div>
        </div>
        {#if nextUp}
          <a class="myprog__cta" href={nextUp.kind === 'read' ? chapterUrl(nextUp.c) : quizUrl(nextUp.c)}>
            {nextUp.kind === 'read' ? '이어서 읽기' : '다음 퀴즈'} · {nextUp.c.number} {nextUp.c.title} →
          </a>
        {:else}
          <a class="myprog__cta" href="/dashboard">전체 현황 보기 →</a>
        {/if}
      </div>
    </div>
  {/if}

  <div class="tracks rule-top">
    <span class="label tracks__title">CONTENTS</span>
    <div class="tracks__grid">
      {#each sections as s, i}
        <a class="track" href={s.href}>
          <div class="track__head">
            <span class="track__num">PART {String(i + 1).padStart(2, '0')}</span>
            <span class="track__code">{s.code}</span>
          </div>
          <h2 class="track__title">{s.title}</h2>
          <p class="track__blurb">{s.blurb}</p>
          <span class="track__cta">읽기 →</span>
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  .cover {
    max-width: var(--col-max);
    margin: 0 auto;
    padding: var(--space-7) var(--space-6) var(--space-9);
  }
  .cover__grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: var(--space-7);
    padding-bottom: var(--space-7);
    align-items: start;
  }
  .cover__meta {
    display: flex;
    gap: var(--space-5);
    margin-bottom: var(--space-4);
  }
  .cover__title {
    font-size: var(--fs-3xl);
    line-height: 0.88;
    letter-spacing: -0.03em;
    margin-bottom: var(--space-5);
  }
  .cover__lead {
    font-size: var(--fs-md);
    max-width: 50ch;
    color: var(--ink);
  }
  .cover__lead em {
    font-style: normal;
    color: var(--accent);
    font-weight: 600;
  }
  .cover__author {
    font-size: var(--fs-sm);
    color: var(--ink-muted);
    margin-top: var(--space-4);
  }
  .cover__figure {
    border: 1px solid var(--rule);
    padding: var(--space-4);
    background: var(--bg);
  }
  .isoplate { width: 100%; height: auto; display: block; }

  .myprog {
    padding-top: var(--space-5);
    padding-bottom: var(--space-5);
    margin-bottom: var(--space-2);
  }
  .myprog__row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--space-5);
    margin-top: var(--space-3);
    flex-wrap: wrap;
  }
  .myprog__stats {
    display: flex;
    gap: var(--space-6);
    font-family: var(--font-mono);
  }
  .myprog__stats strong {
    font-family: var(--font-sans);
    font-size: var(--fs-xl);
    color: var(--accent);
    margin-right: 6px;
  }
  .myprog__stats span { font-size: var(--fs-sm); color: var(--ink-muted); }
  .myprog__cta {
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    color: var(--accent);
    border-bottom: 1px solid var(--accent);
  }
  .myprog__cta:hover { color: #1f3ad9; border-bottom-color: #1f3ad9; }

  .tracks { padding-top: var(--space-6); }
  .tracks__title { display: block; margin-bottom: var(--space-4); }
  .tracks__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0;
    border: 1px solid var(--rule);
  }
  .track {
    padding: var(--space-5);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    border-bottom: none;
    border-right: 1px solid var(--rule);
    color: var(--ink);
  }
  .track:last-child { border-right: none; }
  .track:hover { background: var(--accent-soft); color: var(--ink); }
  .track:hover .track__cta { color: var(--accent); }
  .track__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    letter-spacing: 0.1em;
    color: var(--ink-muted);
  }
  .track__code { color: var(--accent); font-weight: 600; }
  .track__title {
    font-family: var(--font-sans);
    font-weight: 700;
    font-size: var(--fs-xl);
    margin: 0;
  }
  .track__blurb {
    font-size: var(--fs-sm);
    color: var(--ink-soft);
    margin: 0;
    flex: 1;
  }
  .track__cta {
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    color: var(--ink-muted);
    margin-top: var(--space-3);
  }

  @media (max-width: 960px) {
    .cover__grid { grid-template-columns: 1fr; }
    .tracks__grid { grid-template-columns: 1fr; }
    .track { border-right: none; border-bottom: 1px solid var(--rule); }
    .track:last-child { border-bottom: none; }
  }
</style>
