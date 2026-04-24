<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { nodeStreamsQuiz } from '$lib/quiz/data/node-streams';
</script>
<div class="wrap"><Quiz quiz={nodeStreamsQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
