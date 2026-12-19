# Releasing Athari

Releases are created by the manual workflow `.github/workflows/release.yml`. It never runs on push, so nothing is published by accident.

## Steps

1. On `main`, bump `version` in `package.json` and `package-lock.json`.
2. Add a `## [x.y.z] - date` section to `CHANGELOG.md`.
3. Write the release text in `docs/release-notes/vx.y.z.md`. The first line (a heading) becomes the release title.
4. Merge to `main`.
5. GitHub → **Actions** → **Release (manual)** → **Run workflow** on `main`. Enter the version without `v` (for example `1.0.1`). Leave **draft** ticked.
6. Open **Releases**, read the draft, and press **Publish**. This creates the tag `vx.y.z` on the commit that was `main` when the workflow ran.

## What the workflow checks

- the version looks like `1.2.3` or `1.2.3-rc.1`;
- `package.json` has the same version;
- the release-notes file and the CHANGELOG section exist;
- the tag does not already exist;
- it runs only on `main`.

If a check fails, nothing is created and the log says which one.

## Settings it depends on

The job asks for `contents: write` for itself only. If the repository's **Settings → Actions → General → Workflow permissions** is set to read-only and blocks this, allow it for this repository (or switch to "Read and write").

## Why it exists

Cloud coding sessions cannot create releases or tags (403). The release is therefore made by GitHub Actions under the repository's own settings, started by the maintainer.
