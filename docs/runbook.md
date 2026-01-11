# Runbook

## Overview

This runbook covers operational procedures for the NCII Takedown Tool. Since this is a static, client-side application, operational concerns are minimal.

## Routine Maintenance

### Updating Platform URLs

Platform reporting URLs change frequently. Check and update quarterly:

1. Visit each platform's reporting URL in `data/platforms.json`
2. Verify the form/page still exists
3. If changed, update the `reportingUrl` field
4. Test the link works
5. Commit: `fix(platforms): update <platform> reporting URL`

### Checking StopNCII Partners

Quarterly, check https://stopncii.org/partners/industry-partners/ for:
- New partners to add
- Removed partners to flag or remove

### Dependency Updates

Monthly:
```bash
npm outdated
npm update
npm run build  # Verify no breaking changes
```

For major version updates, review changelogs before updating.

## Incident Response

### Site Down

1. Check hosting provider status
2. Verify DNS resolution
3. Check SSL certificate validity
4. Redeploy if necessary

### Broken Platform Link

1. User reports link doesn't work
2. Verify the issue
3. Search for updated URL
4. Update `data/platforms.json`
5. Deploy
6. Respond to user if applicable

### Security Vulnerability in Dependency

1. Run `npm audit`
2. Review severity and impact
3. Update affected package: `npm audit fix`
4. If breaking changes, evaluate manually
5. Test build and functionality
6. Deploy

## Emergency Procedures

### Complete Data Loss (User's Browser)

This is by design — no server-side backup exists. Users are informed their data stays local. No action required from operators.

### Platform Threatens Legal Action

Extremely unlikely given the tool's purpose, but if it occurs:
1. Review the platform's concern
2. Consult legal counsel
3. If necessary, temporarily remove the platform from the list
4. Document the decision in an ADR

## Health Checks

Since there's no backend, health checks are simple:

1. **Site loads**: Visit the home page
2. **Navigation works**: Click through all 5 pages
3. **localStorage works**: Enter data, refresh, verify it persists
4. **Copy works**: Copy request text, paste elsewhere
5. **External links work**: Click a platform link, verify it opens

## Rollback Procedure

If a deployment causes issues:

1. Identify the last working commit
2. Check out that commit
3. Build and deploy
4. Investigate the issue on a branch
