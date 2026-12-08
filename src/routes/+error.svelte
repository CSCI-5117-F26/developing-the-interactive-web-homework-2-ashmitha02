
<script>
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>DoneDash - Page Not Found</title>
</svelte:head>

<h1>Oops! Page Not Found</h1>

<p>The page you're looking for doesn't exist.</p>

{#if page.status === 404}
  <p>We couldn't find what you were looking for.</p>
{:else}
  <p>Something went wrong.</p>
{/if}

<a href="/todos">Back to My Tasks</a>
