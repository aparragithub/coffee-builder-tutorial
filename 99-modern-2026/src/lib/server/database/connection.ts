import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { env } from '$env/dynamic/private';
import * as schema from './schema';

const client = new Database(env.DATABASE_URL ?? 'data/coffee.db');
client.pragma('foreign_keys = ON');

export const db = drizzle(client, { schema });
