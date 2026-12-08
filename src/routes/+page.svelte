
<script>
  import { authClient } from '#lib/auth-client.js';

  async function signInWithGoogle() {
    await authClient.signIn.social({
      provider: 'google',
      callbackURL: '/todos'
    });
  }
</script>

<svelte:head>
  <title>DoneDash - Sign In</title>
</svelte:head>

<h1>Welcome to DoneDash</h1>

<p>Organise your tasks and get things done.</p>

<button onclick={signInWithGoogle}>
  Continue with Google
</button>
