import { redirect, error } from '@sveltejs/kit';
import clientPromise from '#lib/mongodb.js';
import { getTodos } from '#lib/db/todos.js';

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