<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { svelteReactivityQuiz } from '$lib/quiz/data/svelte-reactivity';
</script>
<div class="wrap"><Quiz quiz={svelteReactivityQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
