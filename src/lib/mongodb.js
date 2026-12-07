import { MongoClient } from 'mongodb';
import { MONGODB_URI } from '$app/env/private';

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is missing');
}

const client = new MongoClient(MONGODB_URI);

const clientPromise = client.connect();

export default clientPromise;