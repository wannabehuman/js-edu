<script lang="ts">
  import { progress, clearProgress } from '$lib/stores/progress';
  import {
    CHAPTERS, TRACKS, chaptersOf, chapterId, chapterUrl, quizUrl
  } from '$lib/content/chapters';

  const tracks = ['js', 'node', 'svelte'] as const;

  const stats = $derived.by(() => {
    return tracks.map((t) => {
      const list = chaptersOf(t);
      const total = list.length;
      const read = list.filter((c) => $progress.chaptersRead[chapterId(c)]).length;
      const quizzed = list.filter((c) => $progress.quizzes[chapterId(c)]).length;
      const scoreSum = list.reduce((acc, c) => {
        const r = $progress.quizzes[chapterId(c)];
        return acc + (r ? r.score : 0);
      }, 0);
      const totalPoints = list.reduce((acc, c) => acc + (c.hasQuiz ? 4 : 0), 0);
      return { track: TRACKS[t], total, read, quizzed, scoreSum, totalPoints, chapters: list };
    });
  });

  const overall = $derived.by(() => {
    const total = CHAPTERS.length;
    const read = CHAPTERS.filter((c) => $progress.chaptersRead[chapterId(c)]).length;
    const quizzed = CHAPTERS.filter((c) => $progress.quizzes[chapterId(c)]).length;
    const scoreSum = CHAPTERS.reduce((acc, c) => {
      const r = $progress.quizzes[chapterId(c)];
      return acc + (r ? r.score : 0);
    }, 0);
    const totalPoints = CHAPTERS.reduce((acc, c) => acc + (c.hasQuiz ? 4 : 0), 0);
    return { total, read, quizzed, scoreSum, totalPoints };
  });

  const nextUp = $derived.by(() => {
    for (const c of CHAPTERS) {
      const id = chapterId(c);
      if (!$progress.chaptersRead[id]) return { kind: 'read' as const, chapter: c };
    }
    for (const c of CHAPTERS) {
      const id = chapterId(c);
      if (c.hasQuiz && !$progress.quizzes[id]) return { kind: 'quiz' as const, chapter: c };
    }
    for (const c of CHAPTERS) {
      const id = chapterId(c);
      const r = $progress.quizzes[id];
      if (r && r.score < r.total) return { kind: 'retry' as const, chapter: c };
    }
    return null;
  });

  const recentQuizzes = $derived.by(() => {
    return Object.values($progress.quizzes)
      .sort((a, b) => (a.completedAt < b.completedAt ? 1 : -1))
      .slice(0, 6);
  });

  function fmtDate(iso: string): string {
    try { return new Date(iso).toLocaleString('ko-KR', { dateStyle: 'short', timeStyle: 'short' }); }
    catch { return iso; }
  }

  function chapterByQuizId(qid: string) {
    return CHAPTERS.find((c) => chapterId(c) === qid);
  }

  function resetAll() {
    if (confirm('정말로 진도를 초기화하시겠습니까? 읽음 표시와 퀴즈 결과가 모두 지워집니다.')) {
      clearProgress();
    }
  }
</script>

<section class="dash">
  <header class="dash__head rule-bottom">
    <div class="dash__meta">
      <span class="label">DASHBOARD · 내 학습</span>
    </div>
    <h1 class="dash__title">진도</h1>
    <p class="dash__intro">
      읽은 챕터와 풀어본 퀴즈의 현재 상태. 진도 데이터는 이 브라우저의 localStorage 에만 저장된다.
    </p>
  </header>

  <div class="overall rule-bottom">
    <div class="stat">
      <span class="label">OVERALL</span>
      <strong class="stat__val">{overall.read} / {overall.total}</strong>
      <span class="stat__sub">챕터 읽음</span>
    </div>
    <div class="stat">
      <span class="label">QUIZZES</span>
      <strong class="stat__val">{overall.quizzed} / {overall.total}</strong>
      <span class="stat__sub">풀이 완료</span>
    </div>
    <div class="stat">
      <span class="label">POINTS</span>
      <strong class="stat__val">{overall.scoreSum} / {overall.totalPoints}</strong>
      <span class="stat__sub">누적 점수</span>
    </div>
    {#if nextUp}
      <div class="stat stat--cta">
        <span class="label">NEXT UP</span>
        <a
          class="stat__link"
          href={nextUp.kind === 'read' ? chapterUrl(nextUp.chapter) : quizUrl(nextUp.chapter)}
        >
          {nextUp.kind === 'read' ? '이어서 읽기' : nextUp.kind === 'quiz' ? '퀴즈 풀기' : '다시 풀기'} →
        </a>
        <span class="stat__sub">{nextUp.chapter.number} · {nextUp.chapter.title}</span>
      </div>
    {/if}
  </div>

  <div class="tracks">
    {#each stats as t}
      <section class="trackcard">
        <header class="trackcard__head">
          <span class="label">{t.track.code}</span>
          <h2 class="trackcard__title">{t.track.name}</h2>
          <span class="trackcard__ratio">{t.read}/{t.total} 읽음 · {t.quizzed}/{t.total} 퀴즈 · {t.scoreSum}/{t.totalPoints}점</span>
        </header>

        <div class="bar">
          <div class="bar__fill" style:width={`${(t.read / Math.max(t.total, 1)) * 100}%`}></div>
        </div>

        <ul class="chlist">
          {#each t.chapters as c}
            {@const cid = chapterId(c)}
            {@const readAt = $progress.chaptersRead[cid]}
            {@const r = $progress.quizzes[cid]}
            <li class="ch">
              <a class="ch__title" href={chapterUrl(c)}>
                <span class="ch__num">{c.number}</span>
                <span>{c.title}</span>
              </a>
              <span class="ch__tags">
                {#if readAt}
                  <span class="tag tag--ok">읽음 · {fmtDate(readAt)}</span>
                {:else}
                  <span class="tag tag--muted">미열람</span>
                {/if}
                {#if r}
                  <a class="tag tag--score" class:tag--full={r.score === r.total} href={quizUrl(c)}>
                    {r.score}/{r.total}
                  </a>
                {:else if c.hasQuiz}
                  <a class="tag tag--muted" href={quizUrl(c)}>퀴즈 풀기</a>
                {/if}
              </span>
            </li>
          {/each}
        </ul>
      </section>
    {/each}
  </div>

  {#if recentQuizzes.length > 0}
    <section class="recent rule-top">
      <span class="label">최근 제출한 퀴즈</span>
      <ul class="rlist">
        {#each recentQuizzes as r}
          {@const c = chapterByQuizId(r.quizId)}
          <li class="ritem">
            <span class="ritem__when">{fmtDate(r.completedAt)}</span>
            <span class="ritem__title">{c ? `${c.number} · ${c.title}` : r.quizId}</span>
            <span class="ritem__score" class:ritem__score--full={r.score === r.total}>
              {r.score}/{r.total}
            </span>
          </li>
        {/each}
      </ul>
    </section>
  {/if}

  <footer class="dash__foot">
    <button class="btn" onclick={resetAll}>진도 초기화</button>
  </footer>
</section>

<style>
  .dash {
    max-width: var(--col-max);
    margin: 0 auto;
    padding: var(--space-6) var(--space-6) var(--space-9);
  }
  .dash__head { padding-bottom: var(--space-5); margin-bottom: var(--space-6); }
  .dash__meta { margin-bottom: var(--space-3); }
  .dash__title { font-size: var(--fs-3xl); line-height: 0.9; letter-spacing: -0.03em; }
  .dash__intro { margin-top: var(--space-4); max-width: 60ch; color: var(--ink-soft); }

  .overall {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-5);
    padding-bottom: var(--space-6);
    margin-bottom: var(--space-6);
  }
  .stat {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    border-left: 1px solid var(--rule);
    padding-left: var(--space-4);
  }
  .stat:first-child { border-left: none; padding-left: 0; }
  .stat__val {
    font-family: var(--font-sans);
    font-size: var(--fs-2xl);
    line-height: 1;
    color: var(--ink);
  }
  .stat--cta .stat__val, .stat__link {
    font-family: var(--font-mono);
    font-size: var(--fs-lg);
    color: var(--accent);
    border-bottom: none;
  }
  .stat__link:hover { color: #1f3ad9; }
  .stat__sub { color: var(--ink-muted); font-size: var(--fs-sm); font-family: var(--font-mono); }

  .tracks {
    display: grid;
    gap: var(--space-6);
  }
  .trackcard {
    border: 1px solid var(--rule);
    padding: var(--space-5);
    background: var(--bg);
  }
  .trackcard__head {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: var(--space-4);
    align-items: baseline;
    margin-bottom: var(--space-3);
  }
  .trackcard__title {
    font-family: var(--font-sans);
    font-size: var(--fs-xl);
    margin: 0;
    text-transform: none;
    letter-spacing: 0;
  }
  .trackcard__ratio {
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    color: var(--ink-muted);
    letter-spacing: 0.04em;
  }

  .bar {
    height: 6px;
    background: var(--bg-alt);
    margin-bottom: var(--space-4);
    border: 1px solid var(--rule-soft);
  }
  .bar__fill {
    height: 100%;
    background: var(--accent);
    transition: width 200ms ease;
  }

  .chlist { list-style: none; padding: 0; margin: 0; }
  .ch {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: var(--space-3);
    padding: var(--space-2) 0;
    border-bottom: 1px dashed var(--rule-soft);
    align-items: center;
  }
  .ch:last-child { border-bottom: none; }
  .ch__title {
    display: flex;
    gap: var(--space-3);
    align-items: baseline;
    border-bottom: none;
  }
  .ch__title:hover { color: var(--accent); }
  .ch__num { color: var(--accent); font-family: var(--font-mono); font-size: var(--fs-xs); min-width: 56px; }
  .ch__tags { display: flex; gap: var(--space-2); flex-wrap: wrap; }

  .tag {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.05em;
    padding: 2px 8px;
    border: 1px solid var(--rule-soft);
    color: var(--ink-muted);
    border-bottom: 1px solid var(--rule-soft);
    white-space: nowrap;
  }
  .tag--ok { border-color: var(--accent); color: var(--accent); }
  .tag--score { border-color: var(--accent); color: var(--accent); border-bottom-color: var(--accent); }
  .tag--full { border-color: var(--ok); color: var(--ok); }
  .tag--muted { color: var(--ink-muted); }
  a.tag:hover { background: var(--accent); color: var(--bg); border-color: var(--accent); }
  a.tag--full:hover { background: var(--ok); border-color: var(--ok); }

  .recent { margin-top: var(--space-6); padding-top: var(--space-6); }
  .rlist { list-style: none; padding: 0; margin: var(--space-3) 0 0; }
  .ritem {
    display: grid;
    grid-template-columns: 180px 1fr auto;
    gap: var(--space-3);
    padding: var(--space-2) 0;
    border-bottom: 1px dashed var(--rule-soft);
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
  }
  .ritem__when { color: var(--ink-muted); font-size: var(--fs-xs); }
  .ritem__score { color: var(--accent); font-weight: 600; }
  .ritem__score--full { color: var(--ok); }

  .dash__foot {
    margin-top: var(--space-6);
    padding-top: var(--space-5);
    border-top: 1px solid var(--rule);
    display: flex;
    justify-content: flex-end;
  }
  .btn {
    font: inherit;
    padding: var(--space-2) var(--space-4);
    border: 1px solid var(--rule);
    background: var(--bg);
    cursor: pointer;
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
  }
  .btn:hover { border-color: var(--danger); color: var(--danger); }

  @media (max-width: 900px) {
    .overall { grid-template-columns: 1fr 1fr; }
    .stat { border-left: none; padding-left: 0; }
    .ritem { grid-template-columns: 1fr auto; }
    .ritem__when { grid-column: 1 / -1; }
  }
</style>
