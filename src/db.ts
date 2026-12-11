/*
 * Database Schema
 *
 * ┌──────────────────────────┐       ┌──────────────────────────┐
 * │         desks            │       │        bookings          │
 * ├──────────────────────────┤       ├──────────────────────────┤
 * │ id          INTEGER   PK │◄──┐   │ id          INTEGER   PK │
 * │ name        TEXT         │   └───│ desk_id     INTEGER   FK │
 * │ floor       INTEGER      │       │ user_id     INTEGER      │
 * │ amenities   TEXT[]       │       │ date        DATE         │
 * │ is_enabled  BOOLEAN      │       │ created_at  TIMESTAMPTZ  │
 * └──────────────────────────┘       └──────────────────────────┘
 */

import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function query(text: string, params?: any[]) {
  const result = await pool.query(text, params);
  return result.rows;
}
