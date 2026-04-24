<script lang="ts">
  import Quiz from '$lib/components/Quiz.svelte';
  import { svelteComponentsQuiz } from '$lib/quiz/data/svelte-components';
</script>
<div class="wrap"><Quiz quiz={svelteComponentsQuiz} /></div>
<style>.wrap { padding: var(--space-6); }</style>
