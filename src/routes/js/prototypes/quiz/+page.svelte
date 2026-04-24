<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { jsPrototypesQuiz } from '$lib/quiz/data/js-prototypes';
</script>
<div class="wrap"><Quiz quiz={jsPrototypesQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
