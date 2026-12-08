
<script>
  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - Completed {data.category.name}</title>
</svelte:head>

<div class="page-container">
  <header class="dashboard-header">
    <div>
      <h1>{data.category.name}</h1>
      <p>Hello, {data.user.name}! Look at what you've accomplished.</p>
    </div>
  </header>

  <section class="dashboard-section">
    <div class="section-heading">
      <h2>Completed Tasks</h2>
      <a href={`/todos/${encodeURIComponent(data.category.name)}`}>
        View Active Tasks
      </a>
    </div>

    <p>Here are your completed tasks in {data.category.name}.</p>

    <p>
      <a href="/todos">All Active Tasks</a>
      <span> · </span>
      <a href="/done">All Completed Tasks</a>
    </p>

    {#if form?.message}
      <p class="status-message">{form.message}</p>
    {/if}

    {#if data.todos.length === 0}
      <p class="empty-message">
        No completed tasks in this category yet.
      </p>
    {:else}
      <ul class="task-list">
        {#each data.todos as todo}
          <li class="task-item">
            <div class="task-details">
              <span class="task-title completed-task">
                {todo.title}
              </span>

              <span class="category-label">Completed</span>
            </div>

            <div class="task-actions">
              <form method="POST" action="/done?/toggle">
                <input type="hidden" name="todoId" value={todo._id} />

                <button type="submit" class="pure-button pure-button-primary">
                  Move to Active
                </button>
              </form>

              <form method="POST" action="/done?/delete">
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
