<script lang="ts">
  interface Props {
    label?: string;
    caption?: string;
    number?: string | number;
    children?: import('svelte').Snippet;
  }

  let { label = 'FIGURE', caption = '', number = '', children }: Props = $props();
</script>

<figure class="figure">
  <div class="figure__frame">
    {@render children?.()}
  </div>
  {#if caption || number}
    <figcaption class="figure__cap">
      <span class="label">{label}{number ? ` · ${number}` : ''}</span>
      {#if caption}<span class="figure__caption-text">{caption}</span>{/if}
    </figcaption>
  {/if}
</figure>

<style>
  .figure {
    margin: 0 0 var(--space-6);
    padding: 0;
    background: var(--bg);
    position: relative;
    z-index: 1;
  }
  .figure__frame {
    border: 1px solid var(--rule);
    background: var(--bg);
    padding: var(--space-5);
    position: relative;
  }
  .figure__frame :global(svg) {
    width: 100%;
    height: auto;
    display: block;
  }
  .figure__cap {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: var(--space-2) var(--space-2) var(--space-2) 0;
    border-top: none;
    background: var(--bg);
    position: relative;
  }
  .figure__caption-text {
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    color: var(--ink-soft);
  }
</style>
