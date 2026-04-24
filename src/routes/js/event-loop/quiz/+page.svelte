<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { jsEventLoopQuiz } from '$lib/quiz/data/js-event-loop';
</script>

<div class="wrap">
  <Quiz quiz={jsEventLoopQuiz} />
</div>

<style>
  .wrap {
    padding: var(--space-6) var(--space-6);
  }
</style>
