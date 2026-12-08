
import { redirect, error, fail } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';

import {
  getTodoById,
  updateTodo,
  updateTodoStatus,
  updateTodoCategory
} from '#lib/db/todos.js';

import { getCategories } from '#lib/db/categories.js';
import clientPromise from '#lib/mongodb.js';

export async function load({ locals, params }) {
  if (!locals.user) {
    redirect(302, '/');
  }

  if (!ObjectId.isValid(params.id)) {
    error(404, 'Task not found.');
  }

  const todo = await getTodoById(locals.user.id, params.id);

  if (!todo) {
    error(404, 'Task not found.');
  }

  const categories = await getCategories(locals.user.id);

  return {
    user: locals.user,
    todo: {
      ...todo,
      _id: todo._id.toString(),
      categoryId: todo.categoryId?.toString() ?? null
    },
    categories: categories.map((category) => ({
      ...category,
      _id: category._id.toString()
    }))
  };
}

export const actions = {
  save: async ({ request, locals, params }) => {
    if (!locals.user) redirect(302, '/');

    if (!ObjectId.isValid(params.id)) {
      return fail(404, { message: 'Task not found.' });
    }

    const formData = await request.formData();
    const title = formData.get('title')?.trim();

    if (!title) {
      return fail(400, { message: 'Task title cannot be empty.' });
    }

    const result = await updateTodo(locals.user.id, params.id, title);

    if (result.matchedCount === 0) {
      return fail(404, { message: 'Task not found.' });
    }

    return { success: true };
  },

  toggle: async ({ locals, params }) => {
    if (!locals.user) redirect(302, '/');

    if (!ObjectId.isValid(params.id)) {
      return fail(404, { message: 'Task not found.' });
    }

    const todo = await getTodoById(locals.user.id, params.id);

    if (!todo) {
      return fail(404, { message: 'Task not found.' });
    }

    await updateTodoStatus(locals.user.id, params.id, !todo.completed);

    return { success: true };
  },

  changeCategory: async ({ request, locals, params }) => {
    if (!locals.user) redirect(302, '/');

    if (!ObjectId.isValid(params.id)) {
      return fail(404, { message: 'Task not found.' });
    }

    const formData = await request.formData();
    const categoryId = formData.get('categoryId');

    if (categoryId && !ObjectId.isValid(categoryId)) {
      return fail(400, { message: 'Invalid category.' });
    }

    if (categoryId) {
      const client = await clientPromise;
      const db = client.db();

      const category = await db.collection('categories').findOne({
        _id: new ObjectId(categoryId),
        userId: locals.user.id
      });

      if (!category) {
        return fail(400, { message: 'Category not found.' });
      }
    }

    const result = await updateTodoCategory(
      locals.user.id,
      params.id,
      categoryId || null
    );

    if (result.matchedCount === 0) {
      return fail(404, { message: 'Task not found.' });
    }

    return { success: true };
  }
};
