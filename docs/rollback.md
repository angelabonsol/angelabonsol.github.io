# Rollback

How to undo a release. None of this changes DNS or rewrites history. Visitors may see the previous version
for up to 10 minutes, because browsers remember pages for that long.

## The original website

| | |
| --- | --- |
| Commit | `e48b1852fc558f3f77b376493b0bc4f6f2100b21`, "adding resume", December 28, 2026 |
| Branch | `master` |
| Pages settings | Deploy from a branch, `master`, `/ (root)`, custom domain `angelabonsol.com`, HTTPS enforced |

**Verified on December 29, 2026:** the live homepage and résumé are identical, byte for byte, to that commit.
The Pages settings are inferred from this and from the live domain, because they cannot be read without
signing in. Confirm them in step 4 of [deployment.md](deployment.md).

## Make the backup, before the first release

```sh
git tag -a legacy-site-2026-12 e48b185 -m "Last version of the original website"
git branch legacy-site e48b185
git push origin legacy-site-2026-12 legacy-site
```

The tag marks the version permanently. The branch is needed because Pages can publish a branch but not a tag.

## Which one do I need?

| Situation | Use |
| --- | --- |
| The first release is badly broken | A |
| A later release is broken, an earlier new version was fine | B |
| The workflow failed | Nothing: the live website did not change |
| Only the domain is missing | C |

## A. Return to the original website

This only changes settings, so it is the fastest.

1. **Actions**, **Deploy website**, the **…** menu, **Disable workflow**. This stops the new website from being
   published over the old one.
2. **Settings**, **Pages**, **Source**: *Deploy from a branch*. Choose **`legacy-site`** and **`/ (root)`**, then
   **Save**.
3. Check that **Custom domain** is `angelabonsol.com` and **Enforce HTTPS** is on.
4. Wait for *pages build and deployment* to finish under **Actions**, then open the site in a private window.

Choose `legacy-site`, not `master`: after the launch, `master` also contains the new source code and
documents, which would be published too.

This also brings back the old photos and résumé. Read the privacy part of the launch checklist first, and use
this for as short a time as possible.

To try the new website again: change the source back to *GitHub Actions*, enable the workflow, and push the
fix or choose **Run workflow**.

## B. Undo one release

Find the release, then reverse it with a new commit:

```sh
git switch master
git pull --ff-only
git log --oneline --merges -5
git revert -m 1 <merge-commit>
npm run lint && npm run typecheck && npm test && npm run build
git push origin master
```

The push publishes the previous version. `-m 1` is for merge commits; leave it out for an ordinary commit.

Do not use this for the launch itself. It would remove the workflow too, so nothing would be published. Use A.

**Without a commit:** under **Actions**, open the last good run and choose **Re-run all jobs**. GitHub allows
this for 30 days. The next push replaces it.

**To release the undone work later,** revert the revert, then fix it:

```sh
git revert <revert-commit>
```

## C. Restore the settings

| Setting | Original | New website |
| --- | --- | --- |
| Pages, Source | Deploy from a branch | GitHub Actions |
| Pages, Branch | `master`, `/ (root)`; after launch use `legacy-site` | None |
| Pages, Custom domain | `angelabonsol.com` | Same |
| Pages, Enforce HTTPS | On | On |

If HTTPS cannot be selected just after the domain is entered, GitHub is preparing a certificate. Wait up to an
hour. DNS does not need to change.

## Never

- `git push --force` on `master`
- Delete `legacy-site` or its tag before the new website has been stable for some months
- Remove the domain from the settings while the DNS still points to GitHub: someone else could claim it
