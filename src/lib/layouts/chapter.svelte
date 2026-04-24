<script lang="ts">
  interface Props {
    title?: string;
    track?: string;
    edition?: string;
    children?: import('svelte').Snippet;
  }

  let { title = '', track = '', edition = 'Ed. 0.1', children }: Props = $props();
</script>

<article class="chapter">
  <header class="chapter__head rule-bottom">
    <div class="chapter__meta">
      <span class="label">{track}</span>
      <span class="label">{edition}</span>
    </div>
    {#if title}
      <h1 class="chapter__title">{title}</h1>
    {/if}
  </header>

  <div class="chapter__body">
    {@render children?.()}
  </div>
</article>

<style>
  .chapter {
    max-width: var(--col-max);
    margin: 0 auto;
    padding: var(--space-6) var(--space-6) var(--space-9);
  }
  .chapter__head {
    padding-bottom: var(--space-5);
    margin-bottom: var(--space-6);
  }
  .chapter__meta {
    display: flex;
    gap: var(--space-5);
    margin-bottom: var(--space-4);
  }
  .chapter__title {
    font-size: var(--fs-2xl);
  }

  .chapter__body {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    gap: var(--space-7);
    align-items: start;
  }

  .chapter__body :global(> *) {
    min-width: 0;
  }

  .chapter__body :global(h2),
  .chapter__body :global(h3) {
    grid-column: 1 / -1;
  }

  .chapter__body :global(.full) {
    grid-column: 1 / -1;
  }

  .chapter__body :global(.figure) {
    grid-column: 2;
    position: sticky;
    top: calc(var(--space-8) + 12px);
    z-index: 2;
    background: var(--bg);
  }

  @media (max-width: 960px) {
    .chapter__body {
      grid-template-columns: 1fr;
    }
    .chapter__body :global(.figure) {
      grid-column: 1;
      position: static;
    }
  }
</style>
