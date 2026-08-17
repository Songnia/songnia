# Security

This repository is a **frontend-only** Vite application (React + TypeScript + Tailwind + GSAP).
It has no backend, no database and no secrets.

## Handling secrets

- No production credentials are stored in this repository.
- No `.env` files are tracked by Git.
- `.env.example` documents optional public build-time variables (`VITE_*`). Variables prefixed
  with `VITE_` are exposed to the client bundle and must never contain secrets.

## Reporting a vulnerability

For any security concern, contact:

- Email: sogniaw@gmail.com

Please do not open a public issue for vulnerabilities.