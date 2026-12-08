
<script>
  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - Edit Task</title>
</svelte:head>

<div class="page-container">
  <header class="dashboard-header">
    <div>
      <h1>Task Details</h1>
      <p>View and manage your task.</p>
    </div>
  </header>

  <section class="dashboard-section">
    <div class="section-heading">
      <h2>Edit Task</h2>
      <a href="/todos">← Back to Dashboard</a>
    </div>

    <form method="POST" action="?/save" class="pure-form pure-form-stacked">
      <label for="title">Task description</label>

      <textarea
        id="title"
        name="title"
        rows="5"
        required
      >{form?.values?.title ?? data.todo.title}</textarea>

      <button type="submit" class="pure-button pure-button-primary">
        Save Changes
      </button>
    </form>

    {#if form?.message}
      <p class="status-message">{form.message}</p>
    {/if}

    {#if form?.success}
      <p class="status-message">Task saved successfully!</p>
    {/if}
  </section>

  <section class="dashboard-section">
    <h2>Task Category</h2>
    <p>Choose which category this task belongs to.</p>

    <form method="POST" action="?/changeCategory" class="pure-form pure-form-stacked">
      <label for="categoryId">Select category</label>

      <select id="categoryId" name="categoryId">
        <option value="">Uncategorised</option>

        {#each data.categories as category}
          <option
            value={category._id}
            selected={category._id === data.todo.categoryId}
          >
            {category.name}
          </option>
        {/each}
      </select>

      <button type="submit" class="pure-button">
        Update Category
      </button>
    </form>
  </section>

  <section class="dashboard-section">
    <h2>Task Status</h2>

    <p>
      Current status:
      <span class="category-label">
        {data.todo.completed ? 'Completed' : 'Active'}
      </span>
    </p>

    <form method="POST" action="?/toggle">
      <button type="submit" class="pure-button pure-button-primary">
        {data.todo.completed ? 'Move to Active' : 'Mark as Done'}
      </button>
    </form>
  </section>
</div>
