<script>
  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - My Tasks</title>
</svelte:head>

<h1>Welcome to DoneDash!</h1>

<p>Hello, {data.user.name}!</p>

<h2>My Categories</h2>

<form method="POST" action="?/createCategory">
  <input
    type="text"
    name="name"
    placeholder="New category name"
    required
  />
  <button type="submit">Add Category</button>
</form>

{#each data.categories as category}
  <div>
    <strong>{category.name}</strong>

    <form method="POST" action="?/deleteCategory">
      <input
        type="hidden"
        name="categoryId"
        value={category._id}
      />
      <button type="submit">Delete Category</button>
    </form>
  </div>
{/each}

<h2>My Tasks</h2>

<form method="POST" action="?/create">
  <input
    type="text"
    name="title"
    placeholder="What do you need to do?"
    required
  />

  <select name="categoryId">
    <option value="">No category</option>
    {#each data.categories as category}
      <option value={category._id}>{category.name}</option>
    {/each}
  </select>

  <button type="submit">Add Task</button>
</form>

{#if form?.message}
  <p>{form.message}</p>
{/if}

{#if data.todos.length === 0}
  <p>You don't have any tasks yet. Add your first task!</p>
{:else}
  {#each data.todos as todo}
    <div>
      <form method="POST" action="?/toggle">
        <input type="hidden" name="todoId" value={todo._id} />
        <input
          type="hidden"
          name="completed"
          value={String(!todo.completed)}
        />

        <button type="submit">
          {todo.completed ? 'Mark as active' : 'Mark as done'}
        </button>
      </form>

      <span>
        {#if todo.completed}
          <s>{todo.title}</s>
        {:else}
          {todo.title}
        {/if}
      </span>

      {#if todo.categoryId}
        <span>
          {data.categories.find(
            (category) => category._id === todo.categoryId
          )?.name ?? 'Uncategorised'}
        </span>
      {:else}
        <span>Uncategorised</span>
      {/if}

      <form method="POST" action="?/delete">
        <input type="hidden" name="todoId" value={todo._id} />
        <button type="submit">Delete</button>
      </form>
    </div>
  {/each}
{/if}