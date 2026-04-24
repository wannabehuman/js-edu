<script lang="ts">
  import { getContainer, isSupported } from '$lib/webcontainer/instance';
  import type { WebContainer, FileSystemTree } from '@webcontainer/api';
  import { onDestroy, onMount } from 'svelte';

  interface FileDef { name: string; contents: string; }

  interface Props {
    files: FileDef[];
    command?: string;
    title?: string;
  }

  let { files, command = 'node index.js', title = 'Node 실행해 보기' }: Props = $props();

  // 파일 상태 (편집 가능)
  let current = $state<FileDef[]>(files.map((f) => ({ ...f })));
  let activeName = $state(current[0]?.name ?? '');
  let cmd = $state(command);

  let supported = $state(true);
  let booted = $state(false);
  let booting = $state(false);
  let running = $state(false);
  let output = $state<string[]>([]);
  let wc: WebContainer | null = null;
  let runningProc: { kill: () => void } | null = null;

  onMount(() => {
    supported = isSupported();
  });

  async function boot() {
    if (booted || booting) return;
    booting = true;
    output = [banner('Booting WebContainer (Node.js in your browser)…')];
    try {
      wc = await getContainer();
      const tree: FileSystemTree = {};
      for (const f of current) {
        tree[f.name] = { file: { contents: f.contents } };
      }
      await wc.mount(tree);
      booted = true;
      output = [...output, banner('Ready. 커맨드를 실행할 수 있습니다.')];
    } catch (e) {
      output = [...output, banner('부팅 실패: ' + (e instanceof Error ? e.message : String(e)), 'err')];
    } finally {
      booting = false;
    }
  }

  async function syncFiles() {
    if (!wc) return;
    for (const f of current) {
      await wc.fs.writeFile(f.name, f.contents);
    }
  }

  async function run() {
    if (!booted || !wc || running) return;
    running = true;
    output = [...output, banner('$ ' + cmd, 'cmd')];
    try {
      await syncFiles();
      const parts = cmd.trim().split(/\s+/);
      const bin = parts[0];
      const args = parts.slice(1);
      const proc = await wc.spawn(bin, args);
      runningProc = proc;

      const dec = new TextDecoder();
      const reader = proc.output.getReader();
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          const text = typeof value === 'string' ? value : dec.decode(value as unknown as Uint8Array);
          output = [...output, text];
        }
      } finally {
        reader.releaseLock();
      }

      const exit = await proc.exit;
      output = [...output, banner(`(exit ${exit})`, exit === 0 ? 'ok' : 'err')];
    } catch (e) {
      output = [...output, banner((e instanceof Error ? e.message : String(e)), 'err')];
    } finally {
      running = false;
      runningProc = null;
    }
  }

  function stop() {
    if (runningProc) {
      try { runningProc.kill(); } catch { /* ignore */ }
    }
  }

  function banner(text: string, kind: 'info' | 'err' | 'ok' | 'cmd' = 'info'): string {
    const tag = { info: '::', err: '!!', ok: '==', cmd: '$ ' }[kind];
    return `\n${tag} ${text}\n`;
  }

  function clearOut() { output = []; }

  function setActive(name: string) { activeName = name; }

  function updateActiveFile(v: string) {
    current = current.map((f) => (f.name === activeName ? { ...f, contents: v } : f));
  }

  const active = $derived(current.find((f) => f.name === activeName));

  onDestroy(() => {
    stop();
  });
</script>

<div class="np full">
  <header class="np__head">
    <span class="label">NODE · {title}</span>
    <div class="np__actions">
      {#if !booted}
        <button class="btn btn--primary" onclick={boot} disabled={booting || !supported} type="button">
          {booting ? 'Boot 중…' : 'Boot Node'}
        </button>
      {:else}
        <button class="btn" onclick={clearOut} type="button">clear</button>
        {#if running}
          <button class="btn" onclick={stop} type="button">stop</button>
        {:else}
          <button class="btn btn--primary" onclick={run} type="button">▶ run</button>
        {/if}
      {/if}
    </div>
  </header>

  {#if !supported}
    <div class="np__warn">
      <strong>지원하지 않는 환경</strong> — 이 브라우저/컨텍스트에서는 SharedArrayBuffer 가 비활성화되어
      WebContainer 를 쓸 수 없습니다. dev 서버에 COOP/COEP 헤더가 적용됐는지 확인하세요.
    </div>
  {/if}

  <div class="np__body">
    <div class="np__editor">
      <div class="np__tabs">
        {#each current as f}
          <button
            type="button"
            class="np__tab"
            class:is-active={activeName === f.name}
            onclick={() => setActive(f.name)}
          >{f.name}</button>
        {/each}
      </div>
      <textarea
        class="np__ta"
        spellcheck="false"
        value={active?.contents ?? ''}
        oninput={(e) => updateActiveFile((e.target as HTMLTextAreaElement).value)}
      ></textarea>
      <div class="np__cmd">
        <span class="np__cmd-prompt">$</span>
        <input class="np__cmd-input" bind:value={cmd} spellcheck="false" />
      </div>
    </div>
    <div class="np__term">
      {#if output.length === 0}
        <span class="np__hint">{booted ? '▶ run 으로 출력을 여기에서 확인.' : 'Boot Node 를 눌러 시작.'}</span>
      {:else}
        <pre>{output.join('')}</pre>
      {/if}
    </div>
  </div>
</div>

<style>
  .np {
    border: 1px solid var(--rule);
    margin: var(--space-4) 0;
    background: var(--bg);
  }
  .np__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--rule);
    background: var(--bg-alt);
  }
  .np__actions { display: flex; gap: var(--space-2); }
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

  .np__warn {
    padding: var(--space-3) var(--space-4);
    background: #FBEDEB;
    border-bottom: 1px solid var(--danger);
    color: var(--ink);
    font-size: var(--fs-sm);
  }
  .np__warn strong { color: var(--danger); }

  .np__body {
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: 320px;
  }

  .np__editor { display: flex; flex-direction: column; border-right: 1px solid var(--rule); }
  .np__tabs {
    display: flex;
    border-bottom: 1px solid var(--rule-soft);
    background: var(--bg);
  }
  .np__tab {
    font: inherit;
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    padding: 6px 10px;
    background: transparent;
    border: none;
    border-right: 1px solid var(--rule-soft);
    border-bottom: 2px solid transparent;
    cursor: pointer;
    color: var(--ink-muted);
  }
  .np__tab:hover { color: var(--accent); }
  .np__tab.is-active { color: var(--accent); border-bottom-color: var(--accent); }

  .np__ta {
    flex: 1;
    border: none;
    outline: none;
    resize: vertical;
    padding: var(--space-3);
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    line-height: 1.55;
    background: var(--bg);
    color: var(--ink);
    min-height: 200px;
  }
  .np__ta:focus { background: #FDFDF7; }

  .np__cmd {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: 6px var(--space-3);
    border-top: 1px solid var(--rule-soft);
    background: var(--bg-alt);
  }
  .np__cmd-prompt {
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
  }
  .np__cmd-input {
    flex: 1;
    font: inherit;
    border: none;
    outline: none;
    background: transparent;
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    color: var(--ink);
  }

  .np__term {
    padding: var(--space-3);
    background: #111111;
    color: #e9e7d8;
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    overflow: auto;
  }
  .np__term pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    color: inherit;
    background: transparent;
    padding: 0;
    border: none;
    line-height: 1.55;
  }
  .np__hint {
    color: #6b6a63;
    font-size: var(--fs-xs);
  }

  @media (max-width: 900px) {
    .np__body { grid-template-columns: 1fr; }
    .np__editor { border-right: none; border-bottom: 1px solid var(--rule); }
  }
</style>
