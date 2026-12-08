
import { redirect, fail } from '@sveltejs/kit';
import { getCategories, createCategory, deleteCategory } from '#lib/db/categories.js';
import { ObjectId } from 'mongodb';

export async function load({ locals }) {
  if (!locals.user) {
    redirect(302, '/');
  }

  const categories = await getCategories(locals.user.id);

  return {
    user: locals.user,
    categories: categories.map((category) => ({
      ...category,
      _id: category._id.toString()
    }))
  };
}

export const actions = {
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
