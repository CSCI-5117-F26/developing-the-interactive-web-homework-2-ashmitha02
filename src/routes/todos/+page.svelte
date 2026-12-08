
<script>
  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - Dashboard</title>
</svelte:head>

<div class="page-container">
  <header class="dashboard-header">
    <div>
      <h1>Dashboard</h1>
      <p>Hello, {data.user.name}! Ready to get things done?</p>
    </div>
  </header>

  <section class="dashboard-section">
    <div class="section-heading">
      <h2>My Active Tasks</h2>
      <a href="/done">View Completed Tasks</a>
    </div>

    <form method="POST" action="?/create" class="pure-form pure-form-stacked">
      <div class="form-row">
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

        <button type="submit" class="pure-button pure-button-primary">
          Add Task
        </button>
      </div>
    </form>

    {#if form?.message}
      <p class="status-message">{form.message}</p>
    {/if}

    {#if data.todos.length === 0}
      <p class="empty-message">
        You don't have any active tasks yet. Add one above to get started!
      </p>
    {:else}
      <ul class="task-list">
        {#each data.todos as todo}
          <li class="task-item">
            <div class="task-details">
             <div class="task-title-row">
  <span class="task-title">{todo.title}</span>

  <a
    class="edit-task-link"
    href={`/todo/${todo._id}`}
    aria-label={`Edit ${todo.title}`}
    title="Edit task"
  >
    ✎
  </a>
</div>

              <span class="category-label">
                {data.categories.find(
                  (category) => category._id === todo.categoryId
                )?.name ?? 'Uncategorised'}
              </span>
            </div>

            <div class="task-actions">
              <form method="POST" action="?/changeCategory" class="pure-form">
                <input type="hidden" name="todoId" value={todo._id} />

                <select name="categoryId">
                  <option value="">Uncategorised</option>
                  {#each data.categories as category}
                    <option
                      value={category._id}
                      selected={category._id === todo.categoryId}
                    >
                      {category.name}
                    </option>
                  {/each}
                </select>

                <button type="submit" class="pure-button">
                  Change
                </button>
              </form>

              <form method="POST" action="?/toggle">
                <input type="hidden" name="todoId" value={todo._id} />
                <input type="hidden" name="completed" value="true" />
                <button type="submit" class="pure-button pure-button-primary">
                  Mark Done
                </button>
              </form>

              <form method="POST" action="?/delete">
                <input type="hidden" name="todoId" value={todo._id} />
                <button type="submit" class="pure-button">
                  Delete
                </button>
              </form>
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </section>
</div>
