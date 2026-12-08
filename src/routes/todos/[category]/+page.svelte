
<script>
  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - {data.category.name}</title>
</svelte:head>

<div class="page-container">
  <header class="dashboard-header">
    <div>
      <h1>{data.category.name}</h1>
      <p>Hello, {data.user.name}! Here are your tasks in this category.</p>
    </div>
  </header>

  <section class="dashboard-section">
    <div class="section-heading">
      <h2>Active Tasks</h2>
      <a href="/todos">Back to Dashboard</a>
    </div>

    <p>Manage the tasks organised under {data.category.name}.</p>

    <form method="POST" action="?/create" class="pure-form pure-form-stacked">
      <div class="form-row">
        <input
          type="text"
          name="title"
          placeholder="What do you need to do?"
          required
        />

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
        No active tasks in this category yet. Add one above!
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

              <span class="category-label">{data.category.name}</span>
            </div>

            <div class="task-actions">
              <form method="POST" action="/todos?/toggle">
                <input type="hidden" name="todoId" value={todo._id} />
                <input type="hidden" name="completed" value="true" />

                <button type="submit" class="pure-button pure-button-primary">
                  Mark as Done
                </button>
              </form>

              <form method="POST" action="/todos?/delete">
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
