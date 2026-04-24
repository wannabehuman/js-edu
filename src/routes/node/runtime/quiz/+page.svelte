<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { nodeRuntimeQuiz } from '$lib/quiz/data/node-runtime';
</script>
<div class="wrap"><Quiz quiz={nodeRuntimeQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
