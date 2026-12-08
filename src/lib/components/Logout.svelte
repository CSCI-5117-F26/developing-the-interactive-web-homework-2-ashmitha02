
<script>
  import { authClient } from '#lib/auth-client.js';

  async function logout() {
    await authClient.signOut();
    window.location.href = '/';
  }
</script>

<button onclick={logout}>
  Log Out
</button>
