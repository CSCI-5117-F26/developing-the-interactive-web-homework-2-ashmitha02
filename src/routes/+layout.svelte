
<script>
  import favicon from '#lib/assets/favicon.svg';
  import 'purecss/build/pure-min.css';
  import './app.css';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>DoneDash</title>
</svelte:head>

{@render children()}
