# Review guidance

Applies on top of review skills such as `/code-review` and `/simplify`. Where they disagree, follow this file.

## Don't flag

- **Animation values repeated across components**, such as variants, transitions and the `marginTop: -16` gap offset. They stay explicit in each file. Removing repetition within a single file is fine.
- **Named states or values that spell out intent**, even if removing them wouldn't change behaviour. Example: the `direct` phase and its zero-duration variants.
- **Exports in `app/components/variants.ts` with a single caller.** They are kept for future components.
- **ThoughtText being a client component.** It signals the end of the `thought` phase.

## Proposing fixes

- Keep current behaviour, including animations after client-side navigation. If a fix changes it, say so and leave the decision to the owner.
- Check fixes against the official docs, or the installed library source where the docs are silent.
- Say how each finding was verified: read from the code, read from library source, or reproduced in the browser.

## Motion internals

Not obvious from the docs. True for motion 14.14, so check again after an upgrade.

- Children that mount later start from the parent's current `initial`, so changing it on the Orchestrator root affects entrances after client-side navigation.
- A parent's `transition.delay` doesn't reach its children, but `delayChildren` does. A child's own `delay` overrides it.
- A gesture (`whileHover`, `whileTap`) on a value that a phase is animating stops that animation without completing it, which stalls the load-in sequence.

## Checking in the browser

- Test a first load of `/`, a first load of another page, and client-side navigation between them.
- Sample in real time. Headless `--virtual-time-budget` doesn't advance the load-in sequence on the dev server.
