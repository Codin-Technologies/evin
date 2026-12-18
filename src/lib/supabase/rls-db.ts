import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "@/db/schema";
import { getPostgresPool, type DB } from "@/db";
import { createClient } from "@/lib/supabase/server";

type DbWork<T> = (db: DB) => Promise<T>;

async function withRole<T>(role: "anon" | "authenticated", userId: string | null, email: string | null, work: DbWork<T>): Promise<T> {
  const pool = await getPostgresPool();
  const connection = await pool.connect();
  try {
    await connection.query("begin");
    await connection.query(`set local role ${role}`);
    const claims = JSON.stringify({
      role,
      aud: role === "authenticated" ? "authenticated" : "anon",
      ...(userId ? { sub: userId } : {}),
      ...(email ? { email } : {}),
    });
    await connection.query(
      "select set_config('request.jwt.claim.sub', $1, true), set_config('request.jwt.claim.role', $2, true), set_config('request.jwt.claims', $3, true)",
      [userId ?? "", role, claims],
    );
    const result = await work(drizzle(connection, { schema }) as unknown as DB);
    await connection.query("commit");
    return result;
  } catch (error) {
    await connection.query("rollback");
    throw error;
  } finally {
    connection.release();
  }
}

export async function withUserDb<T>(userId: string, work: DbWork<T>): Promise<T> {
  const supabase = createClient();
  const [{ data: { user }, error: userError }, { data: { session }, error: sessionError }] = await Promise.all([
    supabase.auth.getUser(),
    supabase.auth.getSession(),
  ]);
  if (userError) throw userError;
  if (sessionError) throw sessionError;
  if (!user || !session || user.id !== userId || !user.email_confirmed_at) {
    throw new Error("A verified Supabase session is required for database access.");
  }
  return withRole("authenticated", user.id, user.email ?? null, work);
}

export function withAnonymousDb<T>(work: DbWork<T>): Promise<T> {
  return withRole("anon", null, null, work);
}
