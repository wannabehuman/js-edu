<script lang="ts">
  import '../app.css';
  import { page } from '$app/stores';

  let { children } = $props();

  const nav = [
    { href: '/js', label: 'JavaScript', code: 'JS' },
    { href: '/node', label: 'Node.js', code: 'ND' },
    { href: '/svelte', label: 'Svelte', code: 'SV' },
    { href: '/dashboard', label: '대시보드', code: '◉' }
  ];
</script>

<div class="shell">
  <header class="masthead rule-bottom">
    <div class="masthead__inner">
      <a class="brand" href="/" aria-label="home">
        <span class="brand__mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="28" height="28">
            <rect x="2" y="2" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" />
            <path d="M10 10 L10 22 Q10 24 12 24 L22 24" fill="none" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </span>
        <span class="brand__text">
          <span class="brand__name">MAKING JAVASCRIPT</span>
          <span class="brand__sub">A reference manual for the modern web runtime</span>
        </span>
      </a>
      <nav class="masthead__nav" aria-label="primary">
        {#each nav as item}
          <a
            href={item.href}
            class="nav-item"
            class:is-active={$page.url.pathname.startsWith(item.href)}
          >
            <span class="nav-item__code">{item.code}</span>
            <span class="nav-item__label">{item.label}</span>
          </a>
        {/each}
      </nav>
    </div>
  </header>

  <main>
    {@render children()}
  </main>

  <footer class="foot rule-top">
    <div class="foot__inner">
      <span class="label">© {new Date().getFullYear()} — Built with Svelte, studied with Svelte.</span>
      <span class="label">Ed. 0.1 · rev a</span>
    </div>
  </footer>
</div>

<style>
  .shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  main {
    flex: 1;
  }

  .masthead {
    background: var(--bg);
    position: sticky;
    top: 0;
    z-index: 10;
  }
  .masthead__inner {
    max-width: var(--col-max);
    margin: 0 auto;
    padding: var(--space-4) var(--space-6);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-5);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    border-bottom: none;
    color: var(--ink);
  }
  .brand:hover { color: var(--accent); }
  .brand__mark { color: var(--accent); display: inline-flex; }
  .brand__text { display: flex; flex-direction: column; line-height: 1; }
  .brand__name {
    font-family: var(--font-sans);
    font-weight: 700;
    letter-spacing: -0.01em;
    font-size: var(--fs-md);
    text-transform: uppercase;
  }
  .brand__sub {
    font-family: var(--font-mono);
    font-size: var(--fs-xs);
    color: var(--ink-muted);
    margin-top: 4px;
    letter-spacing: 0.02em;
  }

  .masthead__nav {
    display: flex;
    gap: var(--space-1);
  }
  .nav-item {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: 6px 10px;
    border: 1px solid var(--rule-soft);
    border-bottom: 1px solid var(--rule-soft);
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
    color: var(--ink);
    background: transparent;
  }
  .nav-item:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .nav-item.is-active {
    border-color: var(--accent);
    color: var(--accent);
    background: var(--accent-soft);
  }
  .nav-item__code {
    font-weight: 600;
    color: var(--accent);
    font-size: var(--fs-xs);
    letter-spacing: 0.08em;
  }
  .nav-item__label { letter-spacing: 0.02em; }

  .foot {
    background: var(--bg);
  }
  .foot__inner {
    max-width: var(--col-max);
    margin: 0 auto;
    padding: var(--space-4) var(--space-6);
    display: flex;
    justify-content: space-between;
    gap: var(--space-4);
  }

  @media (max-width: 720px) {
    .masthead__inner { flex-direction: column; align-items: flex-start; }
    .brand__name { font-size: var(--fs-sm); }
  }
</style>
