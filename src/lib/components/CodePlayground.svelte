<script lang="ts">
  import { onMount } from 'svelte';

  interface LogEntry { type: string; text: string; }

  interface Props {
    code: string;
    title?: string;
    height?: number;
    autorun?: boolean;
  }

  let { code, title = '실행해 보기', height = 200, autorun = false }: Props = $props();

  let source = $state(code);
  let output = $state<LogEntry[]>([]);
  let running = $state(false);
  let iframe: HTMLIFrameElement;
  let ready = $state(false);
  const nonce = $state(crypto.randomUUID());

  const bootHtml = `<!doctype html>
<html><head><meta charset="utf-8"></head><body><script>
(function(){
  const N = ${JSON.stringify(nonce)};
  const send = (type, args) => {
    const text = args.map(a => {
      if (a instanceof Error) return a.stack || String(a);
      if (typeof a === 'string') return a;
      try { return JSON.stringify(a, (_, v) => typeof v === 'function' ? String(v) : v, 2); }
      catch { return String(a); }
    }).join(' ');
    parent.postMessage({__pg: N, type, text}, '*');
  };
  ['log','info','warn','error','debug'].forEach(k => {
    const orig = console[k];
    console[k] = (...a) => { send(k, a); orig.apply(console, a); };
  });
  window.addEventListener('error', e => send('error', [e.message]));
  window.addEventListener('unhandledrejection', e => send('error', ['Unhandled: ' + (e.reason && e.reason.stack || e.reason)]));
  window.addEventListener('message', async (e) => {
    if (!e.data || e.data.__exec !== N) return;
    try {
      const fn = new Function(e.data.code);
      const r = fn();
      if (r && typeof r.then === 'function') { try { await r; } catch (err) { send('error', [err]); } }
    } catch (err) { send('error', [err]); }
    parent.postMessage({__pg: N, type: 'done'}, '*');
  });
  parent.postMessage({__pg: N, type: 'ready'}, '*');
})();
<\/script></body></html>`;

  function run() {
    if (running) return;
    output = [];
    running = true;
    const msg = { __exec: nonce, code: source };
    iframe.contentWindow?.postMessage(msg, '*');
  }

  function reset() {
    source = code;
    output = [];
  }

  function onMessage(e: MessageEvent) {
    const d = e.data;
    if (!d || d.__pg !== nonce) return;
    if (d.type === 'ready') {
      ready = true;
      if (autorun) run();
      return;
    }
    if (d.type === 'done') { running = false; return; }
    output = [...output, { type: d.type, text: d.text }];
  }

  onMount(() => {
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  });
</script>

<div class="pg full">
  <header class="pg__head">
    <span class="label">TRY · {title}</span>
    <div class="pg__actions">
      <button class="btn" onclick={reset} type="button">reset</button>
      <button class="btn btn--primary" onclick={run} disabled={running || !ready} type="button">
        {running ? '실행 중…' : '▶ 실행'}
      </button>
    </div>
  </header>
  <div class="pg__body">
    <textarea
      class="pg__editor"
      bind:value={source}
      spellcheck="false"
      style:min-height={`${height}px`}
    ></textarea>
    <div class="pg__console" style:min-height={`${height}px`}>
      {#if output.length === 0}
        <span class="pg__hint">{ready ? '▶ 실행 버튼으로 console 출력을 여기에서 확인.' : '샌드박스 준비 중…'}</span>
      {:else}
        {#each output as line}
          <div class="pg__line pg__line--{line.type}">
            <span class="pg__lvl">{line.type}</span>
            <pre class="pg__txt">{line.text}</pre>
          </div>
        {/each}
      {/if}
    </div>
  </div>
  <iframe
    bind:this={iframe}
    srcdoc={bootHtml}
    sandbox="allow-scripts"
    title="playground sandbox"
    aria-hidden="true"
  ></iframe>
</div>

<style>
  .pg {
    border: 1px solid var(--rule);
    margin: var(--space-4) 0;
    background: var(--bg);
  }
  .pg__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--rule);
    background: var(--bg-alt);
  }
  .pg__actions { display: flex; gap: var(--space-2); }
  .btn {
    font: inherit;
    padding: 4px 12px;
    border: 1px solid var(--rule);
    background: var(--bg);
    cursor: pointer;
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    letter-spacing: 0.04em;
  }
  .btn:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .btn--primary { background: var(--accent); color: var(--bg); border-color: var(--accent); }
  .btn--primary:hover:not(:disabled) { background: #1f3ad9; color: var(--bg); }

  .pg__body {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .pg__editor {
    border: none;
    outline: none;
    resize: vertical;
    padding: var(--space-3);
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    line-height: 1.55;
    background: var(--bg);
    color: var(--ink);
    border-right: 1px solid var(--rule);
  }
  .pg__editor:focus { background: #FDFDF7; }
  .pg__console {
    padding: var(--space-3);
    background: #111111;
    color: #e9e7d8;
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    line-height: 1.55;
    overflow: auto;
  }
  .pg__hint {
    color: #6b6a63;
    font-size: var(--fs-xs);
  }
  .pg__line {
    display: flex;
    gap: var(--space-3);
    padding: 2px 0;
    border-bottom: 1px dashed #2a2a2a;
  }
  .pg__lvl {
    min-width: 44px;
    font-size: var(--fs-xs);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6b6a63;
  }
  .pg__line--error .pg__lvl { color: #ff7a70; }
  .pg__line--warn .pg__lvl { color: #f0c674; }
  .pg__line--info .pg__lvl { color: #7aa2ff; }
  .pg__txt {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    color: inherit;
    background: transparent;
    padding: 0;
    border: none;
  }

  iframe {
    display: none;
  }

  @media (max-width: 720px) {
    .pg__body { grid-template-columns: 1fr; }
    .pg__editor { border-right: none; border-bottom: 1px solid var(--rule); }
  }
</style>
