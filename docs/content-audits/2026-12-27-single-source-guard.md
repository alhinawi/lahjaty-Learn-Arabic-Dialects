# Single-source exception for word-meaning cards — 2026-12-27

## What changed

`FamousPhrase` gains an optional `singleSourceReason`. A famous card may carry one note
source instead of two when, and only when, that field states why one documented source is
enough. `validateNoteSources` now rejects a single source without a reason and rejects a
reason attached to a card that still has two sources, so the exception cannot be used to
loosen the rule by accident.

Two independent sources stay mandatory for every card whose note carries a number or a
historical or geographical claim. The exception is for a pure word-meaning card: a word
and its meaning, where one publisher states the meaning in its own words and shows the
evidence for it.

## Why

The owner's rule (relayed 2026-12-27 08:05): a documented source like the Saudi Memory Map
entry for «هات علومك» (a 1922–1923 travel record, "أي هات أخبارك") is enough for a card that
only says what the word means. Hunting a second publisher for a one-word gloss was adding
work without adding trust, while a card with a date, a distance or a history claim still
needs two publishers that each state it.

## Guard

`src/lib/noteSources.test.ts` keeps the expected list and the count in its title in
`famous.json` order. For each sourced card it now expects `singleSourceReason ? 1 : 2`
sources, and a new case covers both rejections. No card uses the exception yet; the count
stays 468.

## Files

- `src/lib/types.ts` — the new field and its scope.
- `src/lib/noteSources.ts` — the two new validation errors.
- `src/lib/noteSources.test.ts` — the per-card expectation and the new case.
