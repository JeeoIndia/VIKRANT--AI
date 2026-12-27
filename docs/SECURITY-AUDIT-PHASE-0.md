# VIKRANT AI — Phase 0 Security Hardening

## Scope
Static review and initial hardening of the forked WhatsApp bot. This is not a penetration test or production certification.

## Changes in this branch
- Removed the hardcoded fallback owner phone number. `OWNER_NUMBER` must be explicitly configured.
- Removed the placeholder MongoDB URI fallback. Startup now requires `MONGODB_URI`.
- Added a required `PAIRING_ADMIN_TOKEN` (minimum 32 characters) and constant-time bearer-token comparison.
- Protected the pairing route, session-import POST route, and session/statistics APIs with the admin token.
- Added an in-memory IP-based limit of five pairing/session-import requests per 15-minute window.
- Restricted pairing and session import UI requests to send the bearer token entered by the administrator; the token is held only in page memory.
- Removed automatic clipboard reads from the pairing page so website scripts do not silently inspect copied session credentials; session tokens must be pasted deliberately.
- Session import verifies that the decoded WhatsApp account number is present in `OWNER_NUMBER`.
- Reduced Express JSON and URL-encoded request body limits from 50 MB to 2 MB and disabled cross-origin access middleware because the supplied UI is same-origin.
- Removed example API secret values and the example developer phone number.
- Updated bot display defaults to VIKRANT AI.
- Stopped ignoring `package-lock.json` and added a Node built-in test command.
- Added unit tests for token comparison and phone normalization.

## Required deployment configuration
Set these values in the hosting provider's secret/environment settings (never commit a real `.env` or `config.env`):
- `MONGODB_URI`: MongoDB connection string with a dedicated least-privilege database user.
- `OWNER_NUMBER`: your own WhatsApp number with country code, digits only.
- `PAIRING_ADMIN_TOKEN`: a random secret of at least 32 characters.
- `NODE_ENV=production`
- Other bot settings as required by the original project.

Generate a token locally, for example with Node:
`node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`

Open the pairing page only after the admin token is configured. It will prompt for the token when pairing or importing a session. Do not paste the token into chats or commit it to GitHub.

## Remaining work before production
- Run `npm test`, `npm install` and a complete runtime smoke test in a disposable environment.
- Review all remaining routes and every plugin for authorization, SSRF, unsafe file handling, command injection, and data leakage.
- Configure HTTPS, reverse-proxy request limits, and provider-level firewall/WAF rules.
- Configure MongoDB network access restrictions, least-privilege credentials, backups, and encryption-at-rest. Existing WhatsApp session records require special protection.
- Replace in-memory rate limiting with a shared store if multiple app instances are deployed.
- Review the pairing/session lifecycle and test reconnect, logout, duplicate-session, and failure recovery.
- Resolve the dependency audit findings before deployment. Initial CI install reported 16 dependency vulnerabilities (2 moderate, 12 high, 2 critical); inspect the detailed report and upgrade or pin affected packages with regression tests.
- Commit a verified lockfile after dependency remediation.
- Do not deploy the public bot until these checks pass.

## Important
The pairing/session endpoints are now protected by a shared admin bearer token, but this is an initial hardening layer. Anyone who obtains the token can administer pairing and session import. Keep it secret and rotate it immediately if exposed.
