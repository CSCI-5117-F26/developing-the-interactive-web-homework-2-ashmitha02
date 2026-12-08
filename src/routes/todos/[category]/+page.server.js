
import { redirect, error, fail } from '@sveltejs/kit';
import clientPromise from '#lib/mongodb.js';
import { getTodos, createTodo } from '#lib/db/todos.js';

export async function load({ locals, params }) {
  if (!locals.user) {
    redirect(302, '/');
  }

  const client = await clientPromise;
  const db = client.db();

  const category = await db.collection('categories').findOne({
    name: params.category,
    userId: locals.user.id
  });

  if (!category) {
    error(404, 'Category not found.');
  }

  const todos = await getTodos(
    locals.user.id,
    false,
    category._id.toString()
  );

  return {
    user: locals.user,
    category: {
      ...category,
      _id: category._id.toString()
    },
    todos: todos.map((todo) => ({
      ...todo,
      _id: todo._id.toString(),
      categoryId: todo.categoryId?.toString() ?? null
    }))
  };
}

export const actions = {
  create: async ({ request, locals, params }) => {
    if (!locals.user) {
      redirect(302, '/');
    }

    const client = await clientPromise;
    const db = client.db();

    const category = await db.collection('categories').findOne({
      name: params.category,
      userId: locals.user.id
    });

    if (!category) {
      error(404, 'Category not found.');
    }

    const formData = await request.formData();
    const title = formData.get('title')?.trim();

    if (!title) {
      return fail(400, {
        message: 'Please enter a task.'
      });
    }

    await createTodo(
      locals.user.id,
      title,
      category._id.toString()
    );

    return { success: true };
  }
};
