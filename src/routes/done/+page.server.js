import { redirect, fail } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import {
  getTodos,
  updateTodoStatus,
  deleteTodo
} from '#lib/db/todos.js';

export async function load({ locals }) {
  if (!locals.user) {
    redirect(302, '/');
  }

  const todos = await getTodos(locals.user.id, true);

  return {
    user: locals.user,
    todos: todos.map((todo) => ({
      ...todo,
      _id: todo._id.toString(),
      categoryId: todo.categoryId?.toString() ?? null
    }))
  };
}

export const actions = {
  toggle: async ({ request, locals }) => {
    if (!locals.user) redirect(302, '/');

    const formData = await request.formData();
    const todoId = formData.get('todoId');

    if (!ObjectId.isValid(todoId)) {
      return fail(400, { message: 'Invalid task.' });
    }

    await updateTodoStatus(locals.user.id, todoId, false);

    return { success: true };
  },

  delete: async ({ request, locals }) => {
    if (!locals.user) redirect(302, '/');

    const formData = await request.formData();
    const todoId = formData.get('todoId');

    if (!ObjectId.isValid(todoId)) {
      return fail(400, { message: 'Invalid task.' });
    }

    await deleteTodo(locals.user.id, todoId);

    return { success: true };
  }
};