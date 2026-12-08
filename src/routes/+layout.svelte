
<script>
  import favicon from '#lib/assets/favicon.svg';
  import { page } from '$app/state';
  import Sidebar from '#lib/components/Sidebar.svelte';
  import 'purecss/build/pure-min.css';
  import './app.css';

  let { children } = $props();

  let showSidebar = $derived(
    page.url.pathname.startsWith('/todos') ||
    page.url.pathname.startsWith('/done') ||
    page.url.pathname.startsWith('/todo/') ||
    page.url.pathname.startsWith('/categories')
  );
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>DoneDash</title>
</svelte:head>

{#if showSidebar}
  <div class="app-layout">
    <Sidebar />
    {@render children()}
  </div>
{:else}
  {@render children()}
{/if}
