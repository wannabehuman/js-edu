<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { jsPromisesQuiz } from '$lib/quiz/data/js-promises';
</script>
<div class="wrap"><Quiz quiz={jsPromisesQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
