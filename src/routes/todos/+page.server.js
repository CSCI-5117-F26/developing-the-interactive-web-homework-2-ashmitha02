
import { redirect, fail } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';

import {
  getTodos,
  createTodo,
  updateTodoStatus,
  updateTodoCategory,
  deleteTodo
} from '#lib/db/todos.js';

import {
  getCategories,
  createCategory,
  deleteCategory
} from '#lib/db/categories.js';

import clientPromise from '#lib/mongodb.js';

export async function load({ locals }) {
  if (!locals.user) {
    redirect(302, '/');
  }

  const todos = await getTodos(locals.user.id, false);
  const categories = await getCategories(locals.user.id);

  return {
    user: locals.user,
    todos: todos.map((todo) => ({
      ...todo,
      _id: todo._id.toString(),
      categoryId: todo.categoryId?.toString() ?? null
    })),
    categories: categories.map((category) => ({
      ...category,
      _id: category._id.toString()
    }))
  };
}

export const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user) redirect(302, '/');

    const formData = await request.formData();
    const title = formData.get('title')?.trim();
    const categoryId = formData.get('categoryId');

    if (!title) {
      return fail(400, { message: 'Please enter a task.' });
    }

    if (categoryId) {
      if (!ObjectId.isValid(categoryId)) {
        return fail(400, { message: 'Invalid category.' });
      }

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

    await createTodo(locals.user.id, title, categoryId || null);

    return { success: true };
  },

  toggle: async ({ request, locals }) => {
    if (!locals.user) redirect(302, '/');

    const formData = await request.formData();
    const todoId = formData.get('todoId');
    const completed = formData.get('completed') === 'true';

    if (!ObjectId.isValid(todoId)) {
      return fail(400, { message: 'Invalid task.' });
    }

    await updateTodoStatus(locals.user.id, todoId, completed);

    return { success: true };
  },

  changeCategory: async ({ request, locals }) => {
    if (!locals.user) redirect(302, '/');

    const formData = await request.formData();
    const todoId = formData.get('todoId');
    const categoryId = formData.get('categoryId');

    if (!ObjectId.isValid(todoId)) {
      return fail(400, { message: 'Invalid task.' });
    }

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

    await updateTodoCategory(
      locals.user.id,
      todoId,
      categoryId || null
    );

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
  },

  createCategory: async ({ request, locals }) => {
    if (!locals.user) redirect(302, '/');

    const formData = await request.formData();
    const name = formData.get('name')?.trim();

    if (!name) {
      return fail(400, { message: 'Please enter a category name.' });
    }

    await createCategory(locals.user.id, name);

    return { success: true };
  },

  deleteCategory: async ({ request, locals }) => {
    if (!locals.user) redirect(302, '/');

    const formData = await request.formData();
    const categoryId = formData.get('categoryId');

    if (!ObjectId.isValid(categoryId)) {
      return fail(400, { message: 'Invalid category.' });
    }

    await deleteCategory(locals.user.id, categoryId);

    return { success: true };
  }
};
