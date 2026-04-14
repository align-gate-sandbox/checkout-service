# ADR 0004: Capture retry policy

Date: 2026-04-14
Status: Accepted

Retry capture up to 3 times with exponential backoff on 502 and 504 from the gateway. Never retry on 4xx.
