
<script>
  let { data, form } = $props();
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

<h2>Add a task to {data.category.name}</h2>

<form method="POST" action="?/create">
  <input
    type="text"
    name="title"
    placeholder="What do you need to do?"
    required
  />

  <button type="submit">Add Task</button>
</form>

{#if form?.message}
  <p>{form.message}</p>
{/if}

{#if data.todos.length === 0}
  <p>No active tasks in this category.</p>
{:else}
  {#each data.todos as todo}
    <div>
      <a href={`/todo/${todo._id}`}>{todo.title}</a>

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
