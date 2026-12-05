import type { Pool, QueryResult, QueryResultRow } from 'pg'

export type SqlTag = <R extends QueryResultRow = QueryResultRow>(
  strings: TemplateStringsArray,
  ...values: unknown[]
) => Promise<QueryResult<R>>

/**
 * Tagged-template queries with bound parameters, like `sql` from
 * @vercel/postgres: interpolated values become $1, $2, … and never touch
 * the SQL text.
 */
export function createSql(pool: Pool): SqlTag {
  return <R extends QueryResultRow = QueryResultRow>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ) => pool.query<R>(strings.reduce((text, part, i) => `${text}$${i}${part}`), values)
}
