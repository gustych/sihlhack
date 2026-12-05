import { Pool, type PoolClient, type PoolConfig } from 'pg'

type ConnectCallback = Parameters<Pool['connect']>[0]

/**
 * A pg Pool that connects only through DATABASE_URL. Plain pg falls back to
 * PG* variables or localhost:5432 when the URL is missing and could reach the
 * wrong database. The check runs on connect, which every query and transaction
 * goes through, so builds can still load this module without DATABASE_URL.
 */
export class DatabaseUrlPool extends Pool {
  constructor(config: Omit<PoolConfig, 'connectionString'> = {}) {
    super({ ...config, connectionString: process.env.DATABASE_URL })
  }

  connect(): Promise<PoolClient>
  connect(callback: ConnectCallback): void
  connect(callback?: ConnectCallback): Promise<PoolClient> | void {
    if (!this.options.connectionString) {
      const err = new Error('DATABASE_URL is not set; refusing to connect')
      if (!callback) return Promise.reject(err)
      queueMicrotask(() => callback(err, undefined, () => {}))
      return
    }
    return callback ? super.connect(callback) : super.connect()
  }
}
