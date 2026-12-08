<script>
  let { data } = $props();
</script>

<svelte:head>
  <title>DoneDash - Completed {data.category.name}</title>
</svelte:head>

<h1>Completed: {data.category.name}</h1>

<p>Hello, {data.user.name}!</p>

<p>Completed tasks in this category.</p>

<p>
  <a href="/todos">Active Tasks</a> |
  <a href="/done">All Completed Tasks</a>
</p>

{#if data.todos.length === 0}
  <p>No completed tasks in this category yet.</p>
{:else}
  {#each data.todos as todo}
    <div>
      <span><s>{todo.title}</s></span>

      <form method="POST" action="/done?/toggle">
        <input type="hidden" name="todoId" value={todo._id} />
        <button type="submit">Move to Active</button>
      </form>

      <form method="POST" action="/done?/delete">
        <input type="hidden" name="todoId" value={todo._id} />
        <button type="submit">Delete</button>
      </form>
    </div>
  {/each}
{/if}