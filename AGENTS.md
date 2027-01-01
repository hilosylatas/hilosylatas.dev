# AGENTS.md

Standing rules for any coding agent working in this repo.

## What this is

The public page of [Hilos y Latas](https://github.com/hilosylatas), at https://hilosylatas.dev. Its favicon is also the icon that Claude shows in a browser for a hilo on this domain.

- `site/` is the published site, exactly as it is. Put nothing else in it.
- `test/` checks the links, the icons, and that the page stays free of scripts.
- `.github/workflows/site.yml` checks every pull request, and publishes `site/` when main changes and the checks pass.

## Hard rules

1. **No scripts, trackers, cookies or forms, and nothing loaded from other sites.** Don't loosen the content security policy.
2. **Keep the favicon at `/favicon.ico`,** with a 64px image that fills the whole square. Claude gets it through Google, asks for 64px, and puts white behind anything transparent.
3. **Use only GitHub's own actions** in the workflow, pinned to a commit. The publish job must never run npm, so that nothing from npm can change what is published.

4. **Keep the logos as PNGs.** They are the ones in the organization's profile, at twice their size. Those are SVGs with a mask, and Safari sometimes draws them as a solid box.

## Wording

- Write for users and people who host it themselves, in English.
- What the page says about the project must match the [organization's profile](https://github.com/hilosylatas/.github/blob/main/profile/README.md). If one changes, change the other.

## Conventions

- Plain HTML and CSS, without a build step. Tests are TypeScript, run by Node 26.
- Comments say why, not what.

## Commands

- Install: `npm ci`
- Test: `npm test`
- Typecheck: `npm run typecheck`
- Lint and check formatting: `npm run lint` (fix with `npm run format`)

## When unsure

Stop and ask, especially about publishing, the domain or the content security policy.
