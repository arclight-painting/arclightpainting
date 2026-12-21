# Arclight Painting Site

Source of arclightpainting.com.

## How a change reaches the live site

1. A change is made on a working branch (`beth/…`, `cecil/…` or `site/…`) and a pull request is opened against `main`.
2. `.github/workflows/deploy.yml` runs the unit tests, builds the site, pre-renders every page and runs the SEO audit on the pull request.
3. When all three checks pass and a person approves publishing, the pull request is merged.
4. The merge to `main` runs the same workflow again and deploys to Cloudflare Pages (project `arclightpainting`).

Agents (Beth, Cecil) make changes through the Arclight Git adapter (build_plan 015c8acd). The adapter never writes to `main` directly and never merges without green checks and a named human's approval.

## How to request a change

Ask Beth (or Cecil) for the change in a Claude chat. No Claude Code session is needed. The agent opens the pull request and reports when the checks pass; the change goes live when the approver replies with the words "publish PR" and its number.

## History

This project started in [Lovable](https://lovable.dev/projects/234bfa9b-e567-42e4-b3cb-36f1d8f0ee75). Lovable is being retired as an editor for this site; Git is the source of truth.

## Development

You need Node.js (or Bun).

```sh
git clone https://github.com/arclight-painting/arclightpainting.git
cd arclightpainting
npm i
npm run dev
```
