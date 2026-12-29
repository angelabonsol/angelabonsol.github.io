# Deployment

How the website gets from this repository to https://angelabonsol.com. To undo a release, see
[rollback.md](rollback.md).

## How it works

| | Before the first release | After |
| --- | --- | --- |
| Pages source | Branch `master`, folder `/` | GitHub Actions |
| What is published | The old HTML files at the repository's root | Only the built website, `out/` |
| When | Every push to `master` | Every push to `master`, if all checks pass |

The production branch is **`master`**. There is no `main`.

`.github/workflows/deploy.yml` has two jobs. *Check and build* installs from the lockfile, runs lint,
types and tests, builds, and checks that key files exist. *Publish* runs only on `master` and only if
the first job succeeded. A failed check changes nothing on the live website.

| Decision | Why |
| --- | --- |
| Node from `.nvmrc` (22) | The version everything was tested with. Supported until April 30, 2027; move to 24 before then |
| `checkout@v7`, `setup-node@v7`, `upload-pages-artifact@v5`, `deploy-pages@v5` | GitHub's own actions, current on December 29, 2026 |
| No `configure-pages` | It can change the Next.js configuration, which is already right for this domain |
| Permissions per job | Building can only read the code. Only publishing can write to Pages. There are no secrets |
| `cancel-in-progress: false` | A deployment that has begun always finishes, and two never overlap |

**The workflow file does nothing until it is on `master`.** GitHub also offers its *Run workflow* button
only for workflows on the default branch, so it cannot be tried on GitHub beforehand. Every command in it
except the upload and publishing was run locally with the same Node version, on a Mac and not on Linux.

## Custom domain

With GitHub Actions, the domain comes from the Pages **settings**. The `CNAME` file is ignored, but stays
as a record and for rollback. No DNS change is needed. On December 29, 2026:

| Check | Result |
| --- | --- |
| `angelabonsol.com` | GitHub Pages' four addresses |
| `www.angelabonsol.com` | Redirects to `https://angelabonsol.com/` |
| `http://` | Redirects to `https://` |

The site is served from the root of the domain, so paths such as `/images/…` and `/worklets/…` need no
prefix. Do not set `basePath` or `assetPrefix`.

## First release

Take your time between steps. The old website stays online until step 5 finishes.

### 1. Decide what becomes public

The repository is public, so everything committed can be read by anyone, including recruiters. These notes are
written for you alone. This keeps them on your computer and out of Git:

```sh
cd ~/Desktop/angelabonsol.github.io
printf '%s\n' docs/content-review.md docs/content-checklist.md docs/recruiter-review.md \
  docs/launch-checklist.md docs/qa-report.md >> .git/info/exclude
```

They then have no backup in Git, so keep a copy elsewhere.

### 2. Commit on the feature branch

```sh
git switch feature/react-migration
npm ci
npm run lint && npm run typecheck && npm test && npm run build
git add -A
git status
```

Read the list. There should be no names ending in " 2", no `.env` file and no private notes. Then:

```sh
git commit -m "Complete the portfolio and prepare deployment"
```

### 3. Save the old website

```sh
git fetch origin
git rev-parse origin/master
```

This must print `e48b1852fc558f3f77b376493b0bc4f6f2100b21`, the version that is live now. If not, stop and
find out what changed. Otherwise:

```sh
git tag -a legacy-site-2026-12 e48b185 -m "Last version of the original website"
git branch legacy-site e48b185
git push origin legacy-site-2026-12 legacy-site
```

Nothing on the live website changes.

### 4. Change the Pages source

On GitHub, open the repository, then **Settings**, **Pages**:

1. Write down the present settings, or take a screenshot.
2. Under **Build and deployment**, change **Source** from *Deploy from a branch* to **GitHub Actions**.
3. Check that **Custom domain** still shows `angelabonsol.com` and **Enforce HTTPS** is still on.

Do this before merging. Otherwise GitHub would also publish the whole repository from the branch, including
`docs/`. The website already online should remain until the first deployment. Open it to make sure.

### 5. Merge and publish

```sh
git switch master
git pull --ff-only
git merge --no-ff feature/react-migration -m "Launch the new portfolio"
git push origin master
```

`--no-ff` makes the whole launch one commit, which can be undone in one step. The push starts the workflow.
Watch it on the **Actions** page.

### 6. Check the live website

Pages may be remembered for 10 minutes, so use a private window.

```sh
for path in / /about.html /projects.html /hobbies.html /contact.html /resume.html /index.html \
  /documents/BonsolResume.pdf /documents/JumpArticle.pdf /sitemap.xml /robots.txt \
  /worklets/scratch-processor.js /images/social-preview.png; do
  curl -s -o /dev/null -w "%{http_code}  $path\n" "https://angelabonsol.com$path"
done
curl -s -o /dev/null -w "%{http_code}  unknown page, should be 404\n" https://angelabonsol.com/nothing-here
curl -sI http://angelabonsol.com/ | grep -i location
```

Everything should be 200 except the unknown page. Then, by hand:

- [ ] The padlock is shown, and `www.angelabonsol.com` leads to the site
- [ ] Both decks play, a record scratches, and Sound and Motion work
- [ ] The résumé is the right version
- [ ] The same on your phone
- [ ] An old address, such as `/about.html`, opens the right section

If something important is broken, use [rollback.md](rollback.md) first and investigate afterwards.

## Later releases

```sh
git switch -c my-change master
# edit, then:
npm run lint && npm run typecheck && npm test && npm run build
git add -A && git commit -m "Describe the change"
git switch master && git pull --ff-only && git merge --no-ff my-change
git push origin master
```

To publish again without a change: **Actions**, **Deploy website**, **Run workflow**, branch `master`.

## Preview the real build

```sh
npm run build
npx serve out
```

Build from a folder that iCloud does not sync. On the Desktop, iCloud creates duplicates such as
`404 2.html` in generated folders. They never reach the website, because GitHub builds its own copy.

## If the workflow fails

| Message or step | Meaning |
| --- | --- |
| `npm ci` | `package.json` and `package-lock.json` disagree. Run `npm install` and commit both |
| Lint, types, tests | Run the same command locally |
| "Get Pages site failed" or "Ensure GitHub Pages has been enabled" | Step 4 was not done |
| "Branch is not allowed to deploy to github-pages" | Settings, Environments, github-pages: allow `master` |
| Custom domain is empty after publishing | Enter `angelabonsol.com` again under Settings, Pages |
