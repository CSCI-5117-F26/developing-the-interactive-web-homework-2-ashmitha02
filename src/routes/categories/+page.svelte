
<script>
  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - Categories</title>
</svelte:head>

<div class="page-container">
  <header class="dashboard-header">
    <div>
      <h1>My Categories</h1>
      <p>Organise your tasks into collections.</p>
    </div>
  </header>

  <section class="dashboard-section">
    <div class="section-heading">
      <h2>Create a Category</h2>
    </div>

    <form method="POST" action="?/createCategory" class="form-row">
      <input
        type="text"
        name="name"
        placeholder="Enter category name..."
        required
      />
      <button type="submit" class="pure-button pure-button-primary">
        Add Category
      </button>
    </form>

    {#if form?.message}
      <p class="status-message">{form.message}</p>
    {/if}
  </section>

  <section class="dashboard-section">
    <div class="section-heading">
      <h2>Your Categories</h2>
      <span>{data.categories.length} categories</span>
    </div>

    {#if data.categories.length === 0}
      <p class="empty-message">
        You haven't created any categories yet. Create one to organise your tasks.
      </p>
    {:else}
      <div class="category-list">
        {#each data.categories as category}
          <div class="category-item">
            <a href="/todos/{encodeURIComponent(category.name)}">
              {category.name}
            </a>

            <form method="POST" action="?/deleteCategory">
              <input
                type="hidden"
                name="categoryId"
                value={category._id}
              />
              <button type="submit">Delete</button>
            </form>
          </div>
        {/each}
      </div>
    {/if}
  </section>
</div>
