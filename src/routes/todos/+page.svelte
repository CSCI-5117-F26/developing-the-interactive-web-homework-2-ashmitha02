
<script>
  import Logout from '#lib/components/Logout.svelte';

  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - My Tasks</title>
</svelte:head>

<div class="page-container">
  <header class="dashboard-header">
    <div>
      <h1>DoneDash</h1>
      <p>Hello, {data.user.name}! Ready to get things done?</p>
    </div>
    <Logout />
  </header>

  <section class="dashboard-section">
    <h2>My Categories</h2>

    <form method="POST" action="?/createCategory" class="pure-form pure-form-stacked">
      <div class="form-row">
        <input
          type="text"
          name="name"
          placeholder="New category name"
          required
        />
        <button type="submit" class="pure-button pure-button-primary">
          Add Category
        </button>
      </div>
    </form>

    {#if data.categories.length === 0}
      <p class="muted-text">You haven't created any categories yet.</p>
    {:else}
      <div class="category-list">
        {#each data.categories as category}
          <div class="category-item">
            <a href={`/todos/${encodeURIComponent(category.name)}`}>
              {category.name}
            </a>

            <form method="POST" action="?/deleteCategory">
              <input type="hidden" name="categoryId" value={category._id} />
              <button type="submit" class="pure-button">Delete</button>
            </form>
          </div>
        {/each}
      </div>
    {/if}
  </section>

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
      <p class="empty-message">You don't have any active tasks yet. Add one above to get started!</p>
    {:else}
      <ul class="task-list">
        {#each data.todos as todo}
          <li class="task-item">
            <div class="task-details">
              <a class="task-title" href={`/todo/${todo._id}`}>
                {todo.title}
              </a>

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
