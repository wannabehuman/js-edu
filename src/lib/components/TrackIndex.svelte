<script lang="ts">
  import type { ChapterMeta, TrackMeta } from '$lib/content/chapters';
  import { chapterId, chapterUrl, quizUrl } from '$lib/content/chapters';
  import { progress } from '$lib/stores/progress';

  interface Props {
    track: TrackMeta;
    chapters: ChapterMeta[];
  }

  let { track, chapters }: Props = $props();

  const stats = $derived.by(() => {
    const total = chapters.length;
    const read = chapters.filter((c) => $progress.chaptersRead[chapterId(c)]).length;
    const quizzed = chapters.filter((c) => $progress.quizzes[chapterId(c)]).length;
    return { total, read, quizzed };
  });
</script>

<section class="index">
  <header class="index__head rule-bottom">
    <div class="index__meta">
      <span class="label">TRACK · {track.code}</span>
      <span class="label index__prog">읽음 {stats.read}/{stats.total} · 퀴즈 {stats.quizzed}/{stats.total}</span>
    </div>
    <h1 class="index__title">{track.name}</h1>
    <p class="index__intro">{track.intro}</p>
  </header>

  <ol class="chapters">
    {#each chapters as c}
      {@const cid = chapterId(c)}
      {@const readAt = $progress.chaptersRead[cid]}
      {@const result = $progress.quizzes[cid]}
      <li class="row">
        <a class="row__link" href={chapterUrl(c)}>
          <span class="row__num">{c.number}</span>
          <span class="row__body">
            <span class="row__title">
              {c.title}
              {#if readAt}<span class="badge badge--read">읽음</span>{/if}
            </span>
            <span class="row__blurb">{c.blurb}</span>
          </span>
          <span class="row__aside">
            {#if result}
              <span class="score" class:score--full={result.score === result.total}>
                {result.score}/{result.total}
              </span>
            {:else if c.hasQuiz}
              <span class="muted">퀴즈 미풀이</span>
            {/if}
            <span class="row__cta">읽기 →</span>
          </span>
        </a>
        {#if c.hasQuiz}
          <a class="row__quiz" href={quizUrl(c)}>Q →</a>
        {/if}
      </li>
    {/each}
  </ol>
</section>

<style>
  .index {
    max-width: var(--col-max);
    margin: 0 auto;
    padding: var(--space-6) var(--space-6) var(--space-9);
  }
  .index__head { padding-bottom: var(--space-5); margin-bottom: var(--space-6); }
  .index__meta {
    display: flex;
    gap: var(--space-5);
    margin-bottom: var(--space-3);
    flex-wrap: wrap;
  }
  .index__prog { color: var(--accent); }
  .index__title {
    font-size: var(--fs-3xl);
    line-height: 0.9;
    letter-spacing: -0.03em;
  }
  .index__intro {
    margin-top: var(--space-4);
    max-width: 60ch;
    font-size: var(--fs-md);
    color: var(--ink-soft);
  }

  .chapters { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--rule); }
  .row {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: stretch;
    border-bottom: 1px solid var(--rule-soft);
  }
  .row__link {
    display: grid;
    grid-template-columns: 80px 1fr 200px;
    align-items: baseline;
    gap: var(--space-5);
    padding: var(--space-4) 0;
    border-bottom: none;
  }
  .row__link:hover {
    color: var(--ink);
    background: var(--accent-soft);
    padding-inline: var(--space-3);
    transition: all 120ms ease;
  }
  .row__num {
    font-family: var(--font-mono);
    color: var(--accent);
    font-size: var(--fs-sm);
    letter-spacing: 0.08em;
  }
  .row__body { display: flex; flex-direction: column; gap: 4px; }
  .row__title {
    font-family: var(--font-sans);
    font-weight: 700;
    font-size: var(--fs-lg);
    display: inline-flex;
    align-items: baseline;
    gap: var(--space-2);
  }
  .row__blurb { font-size: var(--fs-sm); color: var(--ink-muted); max-width: 70ch; }
  .row__aside {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    color: var(--ink-muted);
  }
  .row__cta { letter-spacing: 0.08em; }
  .row__quiz {
    align-self: center;
    margin-inline: var(--space-4);
    padding: 6px 10px;
    border: 1px solid var(--accent);
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    letter-spacing: 0.08em;
    border-bottom: 1px solid var(--accent);
  }
  .row__quiz:hover { background: var(--accent); color: var(--bg); }

  .badge {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    padding: 1px 6px;
    border: 1px solid var(--accent);
    color: var(--accent);
  }

  .score {
    font-family: var(--font-mono);
    color: var(--accent);
    font-size: var(--fs-sm);
    font-weight: 600;
  }
  .score--full { color: var(--ok); }

  .muted { color: var(--ink-muted); }
</style>
