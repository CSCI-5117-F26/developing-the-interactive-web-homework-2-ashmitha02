
<script>
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>DoneDash - Page Not Found</title>
</svelte:head>

<div class="error-page">
  <div class="error-card">
    <div class="error-icon">!</div>

    <h1>Oops!</h1>

    {#if page.status === 404}
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist or may have been moved.</p>
    {:else}
      <h2>Something went wrong</h2>
      <p>We couldn't load this page. Please try again.</p>
    {/if}

    <a href="/todos" class="pure-button pure-button-primary">
      Back to My Tasks
    </a>
  </div>
</div>
