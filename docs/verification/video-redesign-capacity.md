# Local free-tier capacity experiment

5,000 synthetic registered members; 20,000 shared problem definitions; 1,000 current solved IDs per member; 30 history days/member; 40 completion rows and 20 bookmarks/member. 20 pending correction candidates with 20,000 bounded problems each (70,60,156 UTF-8 JSON bytes per candidate, incompressible hash-based labels). Learning identifiers are sizing fixtures, not published catalog entries.

No synthetic users were created in hosted Supabase.

- Local PostgreSQL engine: PGlite 0.5.11 (single embedded WASM connection).
- Measured database footprint: 26,07,35,503 bytes (248.66 MiB), including the local fixture auth table; hosted Supabase has additional auth/system overhead.
- Ranked members: 5,000, verified without a 1,000-row API default.
- First 50-row public payload: 8241 bytes before compression.
- 100 simultaneous local queued SQL readers over 60 seconds (81999 completed queries): 0 errors, p50 69.0 ms, p95 87.4 ms, total 60091.4 ms.

Mixed queued workload:20 score-write/rank-rebuild groups and40 idempotent learning writes during the read run; slowest group 554.2ms including the embedded queue. This is one connection, not independent PostgreSQL lock contention.

These results verify this dataset and local SQL model. They do not establish hosted Supabase shared-CPU performance, sustained HTTP traffic, 3,000 concurrent sign-ins, a complete hosted Auth schema size or a service-level guarantee. Hosted smoke checks are recorded separately. The registration target is 3,000+, subject to measured storage and usage budgets.
