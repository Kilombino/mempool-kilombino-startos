# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

**Start every task at the recipe index** — `../start-technologies/projects/start-sdk/docs/src/recipes.md`
(or <https://docs.start9.com/packaging/recipes.html>). It maps an intent ("prompt the user to create
admin credentials", "expose a web UI") to the constructs, the reference pages, and a named production
package to copy. Find the recipe before you read this package's neighbours: a package you reach by
grepping may be non-conformant, and the recipe outranks it.

Freshly scaffolded? Work the
[New Package Checklist](../start-technologies/projects/start-sdk/docs/src/new-package-checklist.md)
(or <https://docs.start9.com/packaging/new-package-checklist.html>) from top to bottom. It is a
guide page, not a file in this repo — read it, don't copy it in.

Keep `README.md` (technical reference for an AI support or administering agent) and
`instructions.md` (end-user docs) in sync with your changes. This file restates neither:
whoever changes the package has both, so it carries only what they don't — repo mechanics,
a change that looks right and is not, where the next thing gets added, a naming trap, a
build or test invocation particular to this repo.

**Fix a defect you spot rather than reporting it** — you have the package open and the
context to be sure. File **a GitHub issue on this repo** only when the call isn't yours to
make: you can't pin the cause down, two defensible fixes exist, or it's too large to ride on
the work in hand. An open issue is a report, not a queue — implement one when you're asked
to or when it's labelled `Approved`, then close it with `Closes #<n>`.

Don't record work in the repo instead: no `TODO.md`, no `NOTES.md`, no `PLAN.md`. What you
verified, tried, and decided belongs in the commit message and the PR body.

## This repo

- **The images are built from the `mempool/` submodule outside `make`**, with `build-images.sh` in the Umbrel build repo (see `NOTES.md`); `make` only packs tags already in the local docker. Packing the second architecture needs that arch's image loaded under the same tag first.
- **Changes to the explorer go to Kilombino/mempool-bip110, then the submodule moves**; nothing here patches it.
- **Keep `BLOCK_WEIGHT_UNITS` and the pools URLs enforced in the file model**: an older or hand-edited config must not fall back to upstream's 4M weight or mempool.space's pools list.
- **On the next version bump, spin 3.3.3:1 off to `startos/versions/` before editing `current.ts`**: its `up` writes the pre-3.3.3:1 node/indexer defaults (Companion, Electrs Pruned) into the store of installs that never chose, and bumping in place would drop it, silently moving those installs to Bitcoin Knots and Fulcrum.
