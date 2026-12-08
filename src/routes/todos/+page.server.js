import { redirect, fail } from '@sveltejs/kit';
import {
  getTodos,
  createTodo,
  updateTodoStatus,
  deleteTodo
} from '#lib/db/todos.js';

export async function load({ locals }) {
  if (!locals.user) {
    redirect(302, '/');
  }

  const todos = await getTodos(locals.user.id);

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
  create: async ({ request, locals }) => {
    if (!locals.user) {
      redirect(302, '/');
    }

    const formData = await request.formData();
    const title = formData.get('title')?.trim();

    if (!title) {
      return fail(400, { message: 'Please enter a task.' });
    }

    await createTodo(locals.user.id, title);

    return { success: true };
  },

  toggle: async ({ request, locals }) => {
    if (!locals.user) {
      redirect(302, '/');
    }

    const formData = await request.formData();
    const todoId = formData.get('todoId');
    const completed = formData.get('completed') === 'true';

    await updateTodoStatus(locals.user.id, todoId, completed);

    return { success: true };
  },

  delete: async ({ request, locals }) => {
    if (!locals.user) {
      redirect(302, '/');
    }

    const formData = await request.formData();
    const todoId = formData.get('todoId');

    await deleteTodo(locals.user.id, todoId);

    return { success: true };
  }
};