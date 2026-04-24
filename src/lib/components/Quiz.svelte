<script lang="ts">
  import type { Quiz } from '$lib/quiz/types';
  import { saveQuizResult, getQuizResult } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  interface Props { quiz: Quiz; }
  let { quiz }: Props = $props();

  let answers = $state<Record<string, number>>({});
  let submitted = $state(false);
  let previousScore = $state<number | null>(null);

  onMount(() => {
    const prev = getQuizResult(quiz.id);
    if (prev) previousScore = prev.score;
  });

  const score = $derived.by(() => {
    if (!submitted) return 0;
    let s = 0;
    for (const q of quiz.questions) {
      if (answers[q.id] === q.answer) s++;
    }
    return s;
  });

  function submit() {
    submitted = true;
    saveQuizResult({
      quizId: quiz.id,
      score,
      total: quiz.questions.length,
      completedAt: new Date().toISOString(),
      answers
    });
  }

  function reset() {
    answers = {};
    submitted = false;
  }

  function select(qid: string, idx: number) {
    if (submitted) return;
    answers = { ...answers, [qid]: idx };
  }
</script>

<section class="quiz full">
  <header class="quiz__head rule-bottom">
    <span class="label">EXERCISE · {quiz.track}</span>
    <h2 class="quiz__title">{quiz.title}</h2>
    <p class="quiz__meta">
      {quiz.questions.length}문항
      {#if previousScore !== null && !submitted}
        <span class="quiz__prev">· 지난 결과 {previousScore}/{quiz.questions.length}</span>
      {/if}
    </p>
  </header>

  <ol class="qs">
    {#each quiz.questions as q, i}
      <li class="q rule-bottom" class:q--correct={submitted && answers[q.id] === q.answer} class:q--wrong={submitted && answers[q.id] !== undefined && answers[q.id] !== q.answer}>
        <div class="q__head">
          <span class="q__num">Q{String(i + 1).padStart(2, '0')}</span>
          <span class="q__kind">{q.kind === 'output' ? '이 코드의 출력은?' : '객관식'}</span>
        </div>
        <p class="q__prompt">{q.prompt}</p>
        {#if q.code}
          <pre><code>{q.code}</code></pre>
        {/if}
        <ul class="choices">
          {#each q.choices as c, idx}
            {@const picked = answers[q.id] === idx}
            {@const correct = submitted && q.answer === idx}
            {@const wrong = submitted && picked && q.answer !== idx}
            <li>
              <button
                type="button"
                class="choice"
                class:is-picked={picked}
                class:is-correct={correct}
                class:is-wrong={wrong}
                disabled={submitted}
                onclick={() => select(q.id, idx)}
              >
                <span class="choice__mark">{String.fromCharCode(65 + idx)}</span>
                <span class="choice__body"><code>{c}</code></span>
                {#if correct}<span class="choice__tag">정답</span>{/if}
                {#if wrong}<span class="choice__tag choice__tag--wrong">오답</span>{/if}
              </button>
            </li>
          {/each}
        </ul>
        {#if submitted}
          <div class="q__explain">
            <span class="label">해설</span>
            <p>{q.explain}</p>
          </div>
        {/if}
      </li>
    {/each}
  </ol>

  <div class="quiz__foot">
    {#if !submitted}
      <button class="btn btn--primary" onclick={submit} disabled={Object.keys(answers).length !== quiz.questions.length}>
        제출 ({Object.keys(answers).length}/{quiz.questions.length})
      </button>
    {:else}
      <div class="result">
        <span class="label">RESULT</span>
        <strong>{score} / {quiz.questions.length}</strong>
        <button class="btn" onclick={reset}>다시 풀기</button>
      </div>
    {/if}
  </div>
</section>

<style>
  .quiz {
    max-width: var(--col-max);
    margin: 0 auto;
  }
  .quiz__head {
    padding-bottom: var(--space-4);
    margin-bottom: var(--space-5);
  }
  .quiz__title {
    font-size: var(--fs-xl);
    margin-top: var(--space-2);
  }
  .quiz__meta {
    font-size: var(--fs-sm);
    color: var(--ink-muted);
    margin: 0;
  }
  .quiz__prev { color: var(--accent); }

  .qs { list-style: none; padding: 0; margin: 0; }
  .q {
    padding: var(--space-5) 0;
  }
  .q__head {
    display: flex;
    gap: var(--space-4);
    align-items: baseline;
    margin-bottom: var(--space-3);
  }
  .q__num {
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    color: var(--accent);
    letter-spacing: 0.1em;
  }
  .q__kind {
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    color: var(--ink-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .q__prompt {
    font-family: var(--font-sans);
    font-weight: 600;
    font-size: var(--fs-md);
    margin-bottom: var(--space-3);
  }

  .choices {
    list-style: none;
    padding: 0;
    margin: var(--space-3) 0 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }
  .choice {
    width: 100%;
    display: flex;
    align-items: flex-start;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
    border: 1px solid var(--rule-soft);
    background: var(--bg);
    text-align: left;
    font: inherit;
    color: inherit;
    cursor: pointer;
    transition: all 100ms ease;
  }
  .choice:hover:not(:disabled) { border-color: var(--accent); background: var(--accent-soft); }
  .choice:disabled { cursor: default; }
  .choice.is-picked { border-color: var(--accent); background: var(--accent-soft); }
  .choice.is-correct { border-color: var(--ok); background: #EBF5EE; }
  .choice.is-wrong { border-color: var(--danger); background: #FBEDEB; }

  .choice__mark {
    font-family: var(--font-mono);
    font-weight: 600;
    color: var(--accent);
    min-width: 20px;
  }
  .choice__body { flex: 1; }
  .choice__body code {
    background: transparent;
    border: none;
    padding: 0;
    font-size: var(--fs-base);
  }
  .choice__tag {
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    color: var(--ok);
    letter-spacing: 0.08em;
  }
  .choice__tag--wrong { color: var(--danger); }

  .q__explain {
    margin-top: var(--space-3);
    padding: var(--space-3) var(--space-4);
    background: var(--bg-alt);
    border-left: 2px solid var(--accent);
  }
  .q__explain p { margin: var(--space-1) 0 0; }

  .quiz__foot {
    padding: var(--space-5) 0;
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }
  .btn {
    font: inherit;
    padding: var(--space-3) var(--space-5);
    border: 1px solid var(--rule);
    background: var(--bg);
    cursor: pointer;
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    letter-spacing: 0.04em;
  }
  .btn:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .btn--primary {
    background: var(--accent);
    color: var(--bg);
    border-color: var(--accent);
  }
  .btn--primary:hover:not(:disabled) { background: #1f3ad9; border-color: #1f3ad9; color: var(--bg); }

  .result {
    display: flex;
    align-items: baseline;
    gap: var(--space-4);
  }
  .result strong {
    font-family: var(--font-sans);
    font-size: var(--fs-xl);
    color: var(--accent);
  }
</style>
