<script>
  let { data } = $props();
</script>

<svelte:head>
  <title>DoneDash - My Tasks</title>
</svelte:head>

<h1>Welcome to DoneDash!</h1>

<p>Hello, {data.user.name}!</p>

<p>You are successfully logged in.</p>