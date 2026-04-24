<script lang="ts">
  interface Props {
    kind?: 'note' | 'warn' | 'aside';
    title?: string;
    children?: import('svelte').Snippet;
  }
  let { kind = 'note', title = '', children }: Props = $props();
  const kindLabel: Record<string, string> = {
    note: 'NOTE',
    warn: 'CAUTION',
    aside: 'ASIDE'
  };
</script>

<aside class="callout callout--{kind}">
  <div class="callout__head">
    <span class="callout__kind">{kindLabel[kind]}</span>
    {#if title}<span class="callout__title">{title}</span>{/if}
  </div>
  <div class="callout__body">
    {@render children?.()}
  </div>
</aside>

<style>
  .callout {
    border: 1px solid var(--rule);
    padding: var(--space-4);
    margin: var(--space-4) 0;
    background: var(--bg);
  }
  .callout--note { border-left: 3px solid var(--accent); }
  .callout--warn { border-left: 3px solid var(--danger); }
  .callout--aside { border-left: 3px solid var(--ink-muted); }

  .callout__head {
    display: flex;
    align-items: baseline;
    gap: var(--space-3);
    margin-bottom: var(--space-2);
  }
  .callout__kind {
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    letter-spacing: 0.1em;
    color: var(--accent);
  }
  .callout--warn .callout__kind { color: var(--danger); }
  .callout--aside .callout__kind { color: var(--ink-muted); }
  .callout__title {
    font-family: var(--font-sans);
    font-weight: 600;
    font-size: var(--fs-sm);
  }
  .callout__body :global(p:last-child) { margin-bottom: 0; }
</style>
