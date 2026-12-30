# Security Policy

## Reporting a vulnerability

Please report security issues privately through GitHub's **Security → Report a vulnerability** form on this repository. Do not open a public issue for an exploitable problem.

## Scope and design notes

- LeetNudge is a static client-side demo. There is no backend, database, payment processor, or production AI integration in this repository.
- The admin view is a labelled demo with sample data. It is not an authentication boundary and must not be used to protect real data.
- No credentials or API keys are stored in the source tree. Secrets belong in environment variables or GitHub Actions secrets and should never be committed.
- The browser extension requests only the `storage` permission plus host access to `leetcode.com`, and keeps tracked problems in `chrome.storage.local`.

## Supported versions

Only the latest commit on `main` receives fixes.
