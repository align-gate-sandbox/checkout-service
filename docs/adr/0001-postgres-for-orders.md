# ADR 0001: Use Postgres for orders

Date: 2026-01-12
Status: Accepted

We store orders in Postgres. Orders need transactions and joins to payments, and the team already runs Postgres.
