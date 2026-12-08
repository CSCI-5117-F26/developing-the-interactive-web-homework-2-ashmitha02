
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

<div class="signin-page">
  <div class="signin-card">
    <div class="signin-icon">✓</div>

    <h1>DoneDash</h1>

    <h2>Welcome!</h2>

    <p>
      Keep your tasks organised, stay focused, and get things done.
    </p>

    <button
      class="pure-button pure-button-primary signin-button"
      onclick={signInWithGoogle}
    >
      Continue with Google
    </button>

    <p class="signin-footer">A simpler way to stay organised.</p>
  </div>
</div>
