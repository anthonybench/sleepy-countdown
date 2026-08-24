# Publishing — sharing the package with the world

The word you're looking for is **publish**: you *publish* a package to the **npm
registry** (the public database at <https://www.npmjs.com>), and from then on anyone
can `npm install sleepy-countdown`. (You "push" code to GitHub; you "publish" packages
to npm — two different services, see the FAQ at the bottom.)

This guide assumes you've already got the package building (`npm run build`) and tests
passing (`npm test`) — which they do.

> **Status:** `sleepy-countdown` is already live at
> <https://www.npmjs.com/package/sleepy-countdown> under the `sleepyboy` account. Steps 1–3
> are one-time setup you've done; for a routine release, jump to
> [step 5](#5-preview-exactly-what-will-ship-no-account-needed) or the
> [TL;DR](#tldr).

---

## 1. Do you need an npm account? Yes.

Publishing requires a free account on the npm registry.

1. Go to <https://www.npmjs.com/signup> and create an account (username, email,
   password). The username becomes part of your public identity on the registry.
2. **Verify your email.** npm will not let you publish until the email on the account
   is verified — check your inbox and click the link.
3. **Turn on two-factor authentication (2FA).** Account Settings → enable 2FA with an
   authenticator app. npm increasingly requires this for publishing, and it protects
   your package from being hijacked. You'll enter a 6-digit code when you publish.

That's the only account you need. It's free, and public packages are free to publish
forever.

## 2. Log in from your terminal

Your computer needs to prove it's you before it can publish. Run:

```bash
npm login
```

It opens a browser to authenticate (or prompts for username/password/2FA in older
npm versions). Confirm it worked with:

```bash
npm whoami        # should print your npm username
```

You only have to do this once per machine (the credentials are saved in `~/.npmrc`).

## 3. Claim the name (already done)

Package names on npm are **globally unique and first-come-first-served** — and
`sleepy-countdown` is ours. `npm view sleepy-countdown` now prints the package's info
rather than a 404, which is how you check ownership of any name:

```bash
npm view sleepy-countdown          # metadata for the latest published version
npm view sleepy-countdown versions # every version ever published
```

- **"404 / not found"** → the name is free.
- **It prints package info** → someone owns it. If that someone weren't you, the options
  would be a different `name` in `package.json`, or a **scope** tied to your username
  (`@yourusername/sleepy-countdown`) — scoped names are always available in your own
  namespace, but need `--access public` on publish (see step 6).

## 4. A pre-flight checklist

A few things that are easy to get wrong the first time:

- **`version`** — npm refuses to publish a version that already exists. `0.1.0` is taken
  (the first release); `package.json` now reads `1.0.0`. Every publish needs a *new,
  higher* version (see step 7).
- **`files`** — `package.json` lists `"files": ["dist"]`, so only the built output
  ships. Good: consumers don't download your `src/`, `tests/`, or `examples/`.
- **Build freshness** — the package ships `dist/`, which is git-ignored and built on
  demand. You've wired a `prepublishOnly` script (`npm test && npm run build`) that npm
  runs **automatically** right before publishing, so you can never accidentally publish
  stale or untested code.
- **`README.md`** — this becomes the package's front page on npmjs.com. Yours is ready.
  Note that its screenshots use absolute `raw.githubusercontent.com` URLs, because npm
  renders the README on its own domain where relative image paths break. An image only
  shows up on the npm page once the file is committed and pushed to `main` —
  see [`docs/assets/README.md`](./assets/README.md).
- **`LICENSE`** — present (MIT), so people know they're allowed to use it.
- **Sidebar metadata** — `repository`, `homepage`, `bugs`, `author`, `keywords`, and
  `engines` in `package.json` are what populate the npm page's sidebar (the GitHub link,
  the issues link, the keyword chips). They're set; keep them accurate.

## 5. Preview exactly what will ship (no account needed)

Before the real thing, do a dry run. This builds the tarball npm *would* upload and
lists its contents, without publishing anything:

```bash
npm publish --dry-run
```

Read the file list it prints. You should see `dist/…`, `package.json`, `README.md`, and
`LICENSE` — and **not** see `src/`, `node_modules/`, `tests/`, or `examples/`. If
something's wrong, fix `files` in `package.json` and dry-run again.

(`npm pack` does the same but leaves a real `.tgz` on disk you can inspect or
`npm install ./that-file.tgz` into a test app — the closest thing to being a real
consumer before going live.)

## 6. Publish 🚀

When the dry run looks right:

```bash
npm publish
```

…and for a **scoped** name (`@you/sleepy-countdown`), the registry needs to be told
it's a public package, or it'll try to publish it privately (which needs a paid plan):

```bash
npm publish --access public
```

npm will run your `prepublishOnly` (test + build), ask for your 2FA code, upload the
tarball, and within a minute the package is live at
`https://www.npmjs.com/package/sleepy-countdown`. Anyone can now:

```bash
npm install sleepy-countdown
```

## 7. Publishing updates (versioning)

You can't overwrite a published version — you publish a **new** one. Use `npm version`,
which bumps `package.json`, commits, and creates a git tag in one step. Pick the bump
per [semver](https://semver.org):

```bash
npm version patch   # 1.0.0 → 1.0.1   bug fixes
npm version minor   # 1.0.0 → 1.1.0   new features, backwards-compatible
npm version major   # 1.0.0 → 2.0.0   breaking changes
npm publish
```

Typical update loop: make changes → `npm version patch` → `npm publish`.

Now that we're at `1.0.0`, the version number is a **promise**: the props in the README
won't change shape without a major bump. That includes the `--sleepy-countdown-*` CSS
variables and the `sleepy-`-prefixed class names — consumers style against them, so
renaming one is a breaking change even though no TypeScript signature moved.

> **Downstream:** [`countdown-timers`](https://github.com/anthonybench/countdown-timers)
> depends on this package. Publish here **first**, then bump its `package.json` — its
> Docker build runs `npm ci` against the public registry, so it can't build against a
> version that isn't live yet.

## 8. Made a mistake? (unpublish — carefully)

npm strongly discourages removing published versions because other people's projects
may already depend on them. Within **72 hours** of publishing you *can* remove a
version:

```bash
npm unpublish sleepy-countdown@0.1.0
```

After 72 hours it's effectively permanent. The better fix for a bad release is almost
always to **publish a corrected higher version** rather than unpublish. If a version is
broken but you don't want to remove it, you can `npm deprecate` it with a message
pointing users to the fixed version.

---

## FAQ

**Is "publishing to npm" the same as "pushing to GitHub"?**
No. GitHub stores your *source code and history* (you `git push` to it). npm stores the
*built, installable package* (you `npm publish` to it). Many libraries do both — source
on GitHub, releases on npm — but they're independent. You can publish to npm without
GitHub, and vice versa. Linking them is optional but nice, and this package does it: the
`"repository"` field in `package.json` is why npmjs.com shows a link back to the GitHub
repo.

**Does it cost anything?** No. Public packages are free to publish and free to install.
(npm only charges for *private* packages.)

**Can I try it privately first?** Yes — `npm publish --dry-run` and `npm pack` (step 5)
let you rehearse the whole thing and inspect the output without anything going public.

**What if I want automated publishing later?** You can publish from CI (e.g. a GitHub
Action on every git tag) using an npm **automation token** instead of interactive login,
and add **provenance** (`npm publish --provenance`) so consumers can verify the package
was built from your public source. That's an optional upgrade once manual publishing
feels comfortable.

## TL;DR

```bash
npm login                 # once per machine (needs a verified npm account + 2FA)
npm view sleepy-countdown # confirm what's currently live
npm publish --dry-run     # preview what ships
npm publish               # go live  (add --access public if the name is @scoped)
# later, for updates:
npm version patch && npm publish
```
