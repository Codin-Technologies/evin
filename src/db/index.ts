import path from "node:path";
import type { PgDatabase } from "drizzle-orm/pg-core";
import { eq } from "drizzle-orm";
import * as schema from "./schema";
import { PROGRAMMES } from "@/lib/programmes";
import { DEFAULT_TEMPLATES } from "@/lib/mail-templates";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DB = PgDatabase<any, typeof schema>;
const migrationsFolder = path.join(process.cwd(), "drizzle");

/** PostgreSQL schemas are deployed through ordered Supabase SQL migrations, never at app startup. */
export async function createDb(url: string): Promise<DB> {
  if (/^postgres(ql)?:\/\//.test(url)) {
    const { Pool } = await import("pg");
    const { drizzle } = await import("drizzle-orm/node-postgres");
    return drizzle(new Pool({ connectionString: url }), { schema }) as unknown as DB;
  }

  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
  if (url !== "memory://") (await import("node:fs")).mkdirSync(url, { recursive: true });
  const db = drizzle(url === "memory://" ? new PGlite() : new PGlite(url), { schema }) as unknown as DB;
  await migrate(db, { migrationsFolder });
  await seed(db);
  return db;
}

export async function seed(db: DB) {
  for (const p of PROGRAMMES) {
    await db.insert(schema.programmesTable).values({ slug: p.slug, title: p.title, category: p.category, acceptsApplications: p.apply.kind === "application" })
      .onConflictDoUpdate({ target: schema.programmesTable.slug, set: { title: p.title, category: p.category, acceptsApplications: p.apply.kind === "application" } });
  }
  for (const [key, t] of Object.entries(DEFAULT_TEMPLATES)) {
    await db.insert(schema.emailTemplates).values({ key, subject: t.subject, body: t.body }).onConflictDoNothing();
  }
}

type PgPool = import("pg").Pool;
const g = globalThis as unknown as { __evinPool?: Promise<PgPool> };
export async function getPostgresPool(): Promise<PgPool> {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL must point to the Supabase PostgreSQL database.");
  if (!/^postgres(ql)?:\/\//.test(connectionString)) throw new Error("DATABASE_URL must be a PostgreSQL connection URI.");
  g.__evinPool ??= import("pg").then(({ Pool }) => new Pool({ connectionString, max: 10, idleTimeoutMillis: 30_000 }));
  g.__evinPool.catch(() => { g.__evinPool = undefined; });
  return g.__evinPool;
}
export { eq, schema };
