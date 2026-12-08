
<script>
  import Logout from '#lib/components/Logout.svelte';

  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - Completed Tasks</title>
</svelte:head>

<h1>Completed Tasks</h1>

<p>Hello, {data.user.name}!</p>

<Logout />

<p>Here are the tasks you've completed.</p>

<p>
  <a href="/todos">Active Tasks</a>
</p>

{#if form?.message}
  <p>{form.message}</p>
{/if}

{#if data.todos.length === 0}
  <p>You haven't completed any tasks yet.</p>
{:else}
  {#each data.todos as todo}
    <div>
      <span><s>{todo.title}</s></span>

      <form method="POST" action="?/toggle">
        <input type="hidden" name="todoId" value={todo._id} />
        <button type="submit">Move to Active</button>
      </form>

      <form method="POST" action="?/delete">
        <input type="hidden" name="todoId" value={todo._id} />
        <button type="submit">Delete</button>
      </form>
    </div>
  {/each}
{/if}
