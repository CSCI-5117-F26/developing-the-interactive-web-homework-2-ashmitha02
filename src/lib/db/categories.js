import clientPromise from '#lib/mongodb.js';
import { ObjectId } from 'mongodb';

export async function getCategories(userId) {
  const client = await clientPromise;
  const db = client.db();

  return db.collection('categories')
    .find({ userId })
    .sort({ name: 1 })
    .toArray();
}

export async function createCategory(userId, name) {
  const client = await clientPromise;
  const db = client.db();

  const category = {
    name,
    userId,
    createdAt: new Date()
  };

  const result = await db.collection('categories').insertOne(category);

  return {
    ...category,
    _id: result.insertedId
  };
}

export async function deleteCategory(userId, categoryId) {
  const client = await clientPromise;
  const db = client.db();

  const id = new ObjectId(categoryId);

  await db.collection('todos').updateMany(
    { userId, categoryId: id },
    {
      $set: {
        categoryId: null,
        updatedAt: new Date()
      }
    }
  );

  return db.collection('categories').deleteOne({
    _id: id,
    userId
  });
}