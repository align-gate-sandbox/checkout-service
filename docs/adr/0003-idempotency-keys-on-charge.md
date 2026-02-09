# ADR 0003: Decision (2026-02-09): every /charge call carries an idempotency key

Date: 2026-02-09
Status: Accepted

Every call to the gateway `/charge` endpoint sends an `Idempotency-Key` header. A retry reuses the same key.
Reason: a timeout on capture caused a double charge in January.
