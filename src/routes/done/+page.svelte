
<script>
  import Logout from '#lib/components/Logout.svelte';

  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - {data.category.name} Completed Tasks</title>
</svelte:head>

<div class="page-container">
  <header class="dashboard-header">
    <div>
      <h1>{data.category.name}</h1>
      <p>Hello, {data.user.name}!</p>
    </div>

    <Logout />
  </header>

  <section class="dashboard-section">
    <div class="section-heading">
      <h2>Completed Tasks</h2>
      <a href={`/todos/${encodeURIComponent(data.category.name)}`}>
        Active Tasks in {data.category.name}
      </a>
    </div>

    <p>Here are your completed tasks in this category. Great work!</p>

    <p>
      <a href="/todos">All Active Tasks</a> |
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
