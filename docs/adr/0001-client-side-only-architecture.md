# ADR 0001: Client-Side Only Architecture

## Status

Accepted

## Context

The NCII Takedown Tool helps victims of non-consensual intimate imagery submit removal requests to platforms. The target users are in a vulnerable situation and extremely concerned about privacy.

We needed to decide on the application architecture:
1. Traditional server-side app with database
2. Hybrid (server for some features, client for others)
3. Fully client-side with no server

## Decision

We chose **fully client-side architecture** with no backend server.

- All user data stored in browser localStorage
- Static site deployment (HTML/CSS/JS only)
- No database, no server, no analytics
- No user accounts or authentication

## Consequences

### Positive

- **Maximum privacy**: Data never leaves the user's device. We cannot see, leak, or be compelled to hand over user data because we don't have it.
- **Trust**: Users can verify (via browser dev tools) that no network requests transmit their data.
- **Simple deployment**: Static files can be hosted anywhere (GitHub Pages, Netlify, any CDN).
- **No operational burden**: No servers to maintain, no database backups, no security patches for server software.
- **Cost**: Hosting is essentially free for static sites.

### Negative

- **No cross-device sync**: Users cannot access their case from another device.
- **No recovery**: If user clears browser data, it's gone. No backup.
- **No automatic submission**: Cannot submit to platforms on user's behalf (would require server-side requests).
- **Limited analytics**: Cannot measure usage to improve the tool (intentional trade-off).

### Neutral

- **Feature limitations**: Some nice-to-have features (multiple cases, case history, submission automation) are not possible. We accept this as an appropriate trade-off for privacy.

## Alternatives Considered

### Server with encryption
Store encrypted data on server, decrypt only in browser. Rejected because:
- Still requires trust ("is encryption implemented correctly?")
- Adds complexity
- Server could be compelled to log data before encryption

### Optional server sync
Let users opt-in to cloud backup. Rejected because:
- Adds significant complexity
- Creates two code paths to maintain
- Privacy-conscious users wouldn't use it anyway

## References

- Project spec requirement: "All data stays in the browser"
- StopNCII.org uses similar client-side hashing approach
