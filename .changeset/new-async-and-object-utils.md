---
'only-utils': minor
---

New utils:

- `mapLimit(array, limit, fn)`: async map with at most `limit` concurrent calls, results in input order.
- `withTimeout(promise, ms, message?)`: rejects with a `TimeoutError` if the promise does not settle in time.
- `retry` accepts `RetryOptions` (`{ attempts, delay, shouldRetry }`) in place of the attempt count: a fixed or computed delay between attempts (for backoff), and a predicate to stop retrying on errors that won't recover.
- `typedKeys`, `typedEntries`, `typedFromEntries`: `Object.keys` / `entries` / `fromEntries` typed with the object's keys and values, plus the `StringKeys`, `Entries` and `FromEntries` types.
