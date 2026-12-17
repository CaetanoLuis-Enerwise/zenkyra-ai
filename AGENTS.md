# Agents

## Verify

Install once: `npm ci` and `pip install -r backend/requirements.txt -r backend/requirements-test.txt` (or a venv at `backend/.venv`).

```bash
npm run verify
```

CI runs that command. It prints one result per step: suppression scan, `tsc --noEmit`, eslint, ruff, vitest, pytest, production build, then a smoke check of `/`, `/privacidade`, `/overview`, `/knowledge`, `/billing`, `/login`, and `/set-password`. Build and smoke unset `NEXT_PUBLIC_API_URL` (mock mode). `/login` and `/set-password` must be 404 in that mode.

Do not add `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, a TypeScript `any`, `# noqa`, or `# type: ignore`. Do not catch `Exception` or `BaseException` unless the handler logs or re-raises, and do not use an `except` body that is only `pass`. `npm run verify` fails on those.
