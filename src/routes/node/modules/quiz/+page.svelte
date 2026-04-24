<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { nodeModulesQuiz } from '$lib/quiz/data/node-modules';
</script>
<div class="wrap"><Quiz quiz={nodeModulesQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
