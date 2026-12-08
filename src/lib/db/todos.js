import clientPromise from '#lib/mongodb.js';

export async function getTodos(userId) {
  const client = await clientPromise;
  const db = client.db();

  return db.collection('todos')
    .find({ userId })
    .sort({ createdAt: -1 })
    .toArray();
}

export async function createTodo(userId, title) {
  const client = await clientPromise;
  const db = client.db();

  const todo = {
    title,
    completed: false,
    categoryId: null,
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

export async function updateTodoStatus(userId, todoId, completed) {
  const client = await clientPromise;
  const db = client.db();
  const { ObjectId } = await import('mongodb');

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

export async function deleteTodo(userId, todoId) {
  const client = await clientPromise;
  const db = client.db();
  const { ObjectId } = await import('mongodb');

  return db.collection('todos').deleteOne({
    _id: new ObjectId(todoId),
    userId
  });
}