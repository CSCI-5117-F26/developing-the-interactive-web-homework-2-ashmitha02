
<script>
  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - Completed Tasks</title>
</svelte:head>

<div class="page-container">
  <header class="dashboard-header">
    <div>
      <h1>Completed Tasks</h1>
      <p>Hello, {data.user.name}! Look at everything you've accomplished.</p>
    </div>
  </header>

  <section class="dashboard-section">
    <div class="section-heading">
      <h2>Your Completed Tasks</h2>
      <a href="/todos">Back to Dashboard</a>
    </div>

    <p>Here are all the tasks you've completed. Great work!</p>

    {#if form?.message}
      <p class="status-message">{form.message}</p>
    {/if}

    {#if data.todos.length === 0}
      <p class="empty-message">
        You haven't completed any tasks yet. Your completed tasks will appear here.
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
              <form method="POST" action="?/toggle">
                <input type="hidden" name="todoId" value={todo._id} />
                <button type="submit" class="pure-button pure-button-primary">
                  Move to Active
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
