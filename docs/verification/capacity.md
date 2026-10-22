# Local free-tier capacity experiment

5,000 synthetic registered members; 20,000 shared problem definitions; 1,000 current solved IDs per member. No synthetic users were created in hosted Supabase.

- Local PostgreSQL engine: PGlite 0.5.11 (single embedded WASM connection).
- Measured database footprint: 4,38,11,343 bytes (41.78 MiB), including the local fixture auth table; hosted Supabase has additional auth/system overhead.
- Ranked members: 5,000, verified without a 1,000-row API default.
- First 50-row public payload: 8281 bytes before compression.
- 100 simultaneous local queued SQL readers over 60 seconds (67423 completed queries): 0 errors, p50 76.6 ms, p95 145.3 ms, total 60134.9 ms.

These results verify this dataset and local SQL model. They do not establish hosted Supabase shared-CPU performance, sustained HTTP traffic, 3,000 concurrent sign-ins, a complete hosted Auth schema size or a service-level guarantee. Hosted smoke checks are recorded separately. The registration target is 3,000+, subject to measured storage and usage budgets.
