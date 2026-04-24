<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { jsClosuresQuiz } from '$lib/quiz/data/js-closures';
</script>
<div class="wrap"><Quiz quiz={jsClosuresQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
