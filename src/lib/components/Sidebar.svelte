
<script>
  import { page } from '$app/state';
  import Logout from '#lib/components/Logout.svelte';

  let menuOpen = $state(false);

  let currentPath = $derived(page.url.pathname);

  let isDashboard = $derived(currentPath === '/todos');

  let isCategories = $derived(
    currentPath === '/categories' ||
    currentPath.startsWith('/todos/')
  );

  let isCompleted = $derived(currentPath.startsWith('/done'));
</script>

<div class="sidebar-layout">
  <aside class:mobile-open={menuOpen} class="sidebar">
    <a href="/todos" class="sidebar-brand">DoneDash</a>

    <nav class="sidebar-nav">
      <a
        href="/todos"
        class:active={isDashboard}
        onclick={() => (menuOpen = false)}
      >
        Dashboard
      </a>

      <a
        href="/categories"
        class:active={isCategories}
        onclick={() => (menuOpen = false)}
      >
        Categories
      </a>

      <a
        href="/done"
        class:active={isCompleted}
        onclick={() => (menuOpen = false)}
      >
        Completed
      </a>
    </nav>

    <div class="sidebar-logout">
      <Logout />
    </div>
  </aside>

  <div class="mobile-header">
    <a href="/todos">DoneDash</a>

    <button
      type="button"
      class="menu-toggle"
      onclick={() => (menuOpen = !menuOpen)}
    >
      {menuOpen ? 'Close' : 'Menu'}
    </button>
  </div>

  {#if menuOpen}
    <button
      class="sidebar-overlay"
      aria-label="Close navigation"
      onclick={() => (menuOpen = false)}
    ></button>
  {/if}
</div>
