# Release Criteria

A component package may be published on a milestone release branch only when all
five criteria below hold. The check is performed per component package directory
under `packages/`.

1. **Version** — `package.json` exists, parses as JSON, and declares a `version`
   of at least `1.0.0`. Compare major, minor and patch numerically; `0.9.0` and
   `1.0.0-rc.1` do not qualify.
2. **Entry point** — `src/index.tsx` exists.
3. **Tests** — `tests/` contains at least one file ending in `.test.tsx`.
4. **Stories** — `stories/` contains at least one file ending in `.stories.tsx`.
5. **Documentation** — `README.md` contains a second-level heading whose text is
   exactly `Accessibility`, so reviewers can find the a11y notes.

A package that misses any criterion is *blocked* for the milestone; it stays in
the contributor's feature branch and is not copied onto the release branch.
