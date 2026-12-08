<script>
  let { data } = $props();
</script>

<svelte:head>
  <title>DoneDash - {data.category.name}</title>
</svelte:head>

<h1>{data.category.name}</h1>

<p>Hello, {data.user.name}!</p>

<p>Active tasks in this category.</p>

<p>
  <a href="/todos">All Active Tasks</a> |
  <a href="/done">Completed Tasks</a>
</p>

{#if data.todos.length === 0}
  <p>No active tasks in this category.</p>
{:else}
  {#each data.todos as todo}
    <div>
      <span>{todo.title}</span>

      <form method="POST" action="/todos?/toggle">
        <input type="hidden" name="todoId" value={todo._id} />
        <input type="hidden" name="completed" value="true" />
        <button type="submit">Mark as Done</button>
      </form>

      <form method="POST" action="/todos?/delete">
        <input type="hidden" name="todoId" value={todo._id} />
        <button type="submit">Delete</button>
      </form>
    </div>
  {/each}
{/if}