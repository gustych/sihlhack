import type { Pool } from 'pg'
import { DatabaseUrlPool } from './pool'
import { createSql } from './sql'

const globalForPg = globalThis as typeof globalThis & { sihlhackPgPool?: Pool }

function createPool(): Pool {
  const pool = new DatabaseUrlPool({ max: 5 })
  // An idle client can fail (e.g. Postgres restarts); log it instead of crashing the server.
  pool.on('error', (err) => console.error('[db] idle client error', err))
  return pool
}

// One pool per server process, reused across dev hot reloads.
export const pool = globalForPg.sihlhackPgPool ?? createPool()
if (process.env.NODE_ENV !== 'production') globalForPg.sihlhackPgPool = pool

export const sql = createSql(pool)
