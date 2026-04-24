<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { svelteKitRoutingQuiz } from '$lib/quiz/data/svelte-kit-routing';
</script>
<div class="wrap"><Quiz quiz={svelteKitRoutingQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
