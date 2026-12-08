
<script>
  import Logout from '#lib/components/Logout.svelte';

  let { data, form } = $props();
</script>

<svelte:head>
  <title>DoneDash - Edit Task</title>
</svelte:head>

<h1>Task Details</h1>

<p>Hello, {data.user.name}!</p>

<Logout />

<p>
  <a href="/todos">Back to Active Tasks</a>
</p>

<form method="POST" action="?/save">
  <label for="title">Task</label>

  <textarea
    id="title"
    name="title"
    rows="5"
    required
  >{form?.values?.title ?? data.todo.title}</textarea>

  <button type="submit">Save Changes</button>
</form>

{#if form?.message}
  <p>{form.message}</p>
{/if}

{#if form?.success}
  <p>Task saved successfully!</p>
{/if}

<h2>Category</h2>

<form method="POST" action="?/changeCategory">
  <select name="categoryId">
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

  <button type="submit">Change Category</button>
</form>

<h2>Status</h2>

<p>
  Current status: {data.todo.completed ? 'Completed' : 'Active'}
</p>

<form method="POST" action="?/toggle">
  <button type="submit">
    {data.todo.completed ? 'Move to Active' : 'Mark as Done'}
  </button>
</form>
