
import clientPromise from '#lib/mongodb.js';
import { ObjectId } from 'mongodb';

export async function getTodos(userId, completed = null, categoryId = null) {
  const client = await clientPromise;
  const db = client.db();

  const filter = { userId };

  if (completed !== null) {
    filter.completed = completed;
  }

  if (categoryId) {
    filter.categoryId = new ObjectId(categoryId);
  }

  return db.collection('todos')
    .find(filter)
    .sort({ createdAt: -1 })
    .toArray();
}

export async function getTodoById(userId, todoId) {
  const client = await clientPromise;
  const db = client.db();

  return db.collection('todos').findOne({
    _id: new ObjectId(todoId),
    userId
  });
}

export async function createTodo(userId, title, categoryId = null) {
  const client = await clientPromise;
  const db = client.db();

  const todo = {
    title,
    completed: false,
    categoryId: categoryId ? new ObjectId(categoryId) : null,
    userId,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const result = await db.collection('todos').insertOne(todo);

  return {
    ...todo,
    _id: result.insertedId
  };
}

export async function updateTodo(userId, todoId, title) {
  const client = await clientPromise;
  const db = client.db();

  return db.collection('todos').updateOne(
    {
      _id: new ObjectId(todoId),
      userId
    },
    {
      $set: {
        title,
        updatedAt: new Date()
      }
    }
  );
}

export async function updateTodoStatus(userId, todoId, completed) {
  const client = await clientPromise;
  const db = client.db();

  return db.collection('todos').updateOne(
    {
      _id: new ObjectId(todoId),
      userId
    },
    {
      $set: {
        completed,
        updatedAt: new Date()
      }
    }
  );
}

export async function updateTodoCategory(userId, todoId, categoryId) {
  const client = await clientPromise;
  const db = client.db();

  return db.collection('todos').updateOne(
    {
      _id: new ObjectId(todoId),
      userId
    },
    {
      $set: {
        categoryId: categoryId ? new ObjectId(categoryId) : null,
        updatedAt: new Date()
      }
    }
  );
}

export async function deleteTodo(userId, todoId) {
  const client = await clientPromise;
  const db = client.db();

  return db.collection('todos').deleteOne({
    _id: new ObjectId(todoId),
    userId
  });
}
