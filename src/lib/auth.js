import { betterAuth } from 'better-auth';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import {
  BETTER_AUTH_SECRET,
  BETTER_AUTH_URL,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET
} from '$app/env/private';
import clientPromise from './mongodb.js';

const client = await clientPromise;
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client
  }),

  secret: BETTER_AUTH_SECRET,

  baseURL: BETTER_AUTH_URL,

  trustedOrigins: [
  'http://localhost:5173',
  'https://developing-the-interactive-web-home-peach.vercel.app'
],

  socialProviders: {
    google: {
      clientId: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET
    }
  }
});