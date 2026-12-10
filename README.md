# @khulnasoft/repo-templates

> KhulnaSoft's default repo templates

Default templates for KhulnaSoft repos across all GitHub organizations: helping provide for
collaborative communities, `SECURITY.md`, and Code of Conduct.

The **official, default** template at KhulnaSoft is **`mit`**. Combining the files in `shared/`
with the files in `projections/mit` produces the standard file set placed in new GitHub repos
across the company.

## Repository layout

| Path | Purpose |
|------|---------|
| `shared/` | Canonical template files applied to every projection (`LICENSE`, `SECURITY.md`, `CODE_OF_CONDUCT.md`) |
| `projections/` | Per-variant overrides; each subdirectory is a named template (e.g. `mit`, `khulnasoft.docs`, `official-sample-khulnasoft`) |
| `projections/definitions.json` | Metadata for each template variant (license, legal entity, environments, webhooks, collaborators) |
| `projections/common-excludes.json` | Per-template list of `shared/` files to skip |
| `.build/package.js` | Build script that generates `templates/` (shared + projection files merged) |
| `index.js` | Package entrypoint exposing `{ directory, definitions }` |
| `.github/workflows/updated-templates.yml` | CI that validates projections and propagates template updates to org repos |

## Building

```sh
npm install
npm run build   # generates templates/ (gitignored)
```

`npm pack` / `npm publish` runs the build automatically via `prepack`.

## Adding or changing a template

1. Edit the canonical file in `shared/`, or add a variant-specific override in `projections/<name>/`.
2. If a variant must exclude a shared file, list it in `projections/common-excludes.json`.
3. Add or update the variant's metadata in `projections/definitions.json`.
4. Run `npm run build` and verify the generated `templates/<name>/` output.

## Contributing

This project welcomes contributions and suggestions.

### Pull request review

Pull requests to this repo will be reviewed, at a minimum, by the Open Source Programs Office at
KhulnaSoft, as well as a set of KhulnaSoft's "Open Source Champs", for guidance.

Please understand that these templates often need to be kept rather simple, since
they are a starting point, and if there is too much guidance, teams may not be familiar
with how to react and manage projects with too much initial content.

### Contribution requirements

Most contributions require you to agree to a
Contributor License Agreement (CLA) declaring that you have the right to, and actually do, grant us
the rights to use your contribution. For details, visit [Contributor License Agreements](https://cla.opensource.khulnasoft.com).

When you submit a pull request, a CLA bot will automatically determine whether you need to provide
a CLA and decorate the PR appropriately (e.g., status check, comment). Simply follow the instructions
provided by the bot. You will only need to do this once across all repos using our CLA.

This project has adopted the [KhulnaSoft Open Source Code of Conduct](https://opensource.khulnasoft.com/codeofconduct/).
For more information see the [Code of Conduct FAQ](https://opensource.khulnasoft.com/codeofconduct/faq/) or
contact [opencode@khulnasoft.com](mailto:opencode@khulnasoft.com) with any additional questions or comments.
