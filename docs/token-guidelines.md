# Token guidelines

Colour, spacing, radius and typography tokens live in `@atlas/tokens`. Components
must consume semantic tokens rather than raw hex values so that themes can be
swapped at runtime.

## Naming

Semantic tokens use the `--atlas-<role>-<variant>` pattern, for example
`--atlas-surface-raised` or `--atlas-text-muted`.

## Deprecated aliases

Legacy `--ui-*` aliases were removed in 2026.05. Any component still referencing
them must migrate to the `--atlas-*` set before the next milestone.
