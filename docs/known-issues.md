# Known Issues

## Current Issues

### 1. Platform URLs May Be Outdated

**Status**: Ongoing maintenance required

**Description**: Platform reporting URLs change without notice. Some links may lead to moved or updated pages.

**Workaround**: Users can search for "[platform name] report intimate images" if a link doesn't work.

**Resolution**: Quarterly URL audits. See runbook for procedure.

---

### 2. No Offline Support

**Status**: By design (MVP)

**Description**: The app requires an internet connection for initial load and to access external platform forms.

**Workaround**: None. Users need internet access.

**Resolution**: Could add service worker for offline caching in future.

---

### 3. Email Method Platforms Require Manual Copy

**Status**: By design

**Description**: For platforms that use email (e.g., Telegram, Bluesky), users must copy the subject and body separately.

**Workaround**: "Open email" button pre-fills where possible using `mailto:` links.

**Resolution**: None needed — this is inherent to email-based reporting.

---

### 4. No Data Sync Across Devices

**Status**: By design (privacy)

**Description**: Since data is stored in localStorage, users cannot access their case from another device.

**Workaround**: Use the export feature on `/tracker` to save case data as JSON.

**Resolution**: Not planned — server sync would compromise privacy model.

---

### 5. localStorage Size Limits

**Status**: Theoretical concern

**Description**: Browsers typically limit localStorage to 5-10MB. Very long URL lists could theoretically hit this limit.

**Workaround**: Users with extremely large cases should submit in batches.

**Resolution**: Monitor for user reports; implement compression if needed.

---

## Resolved Issues

### ~~Intro Page Missing~~

**Resolved in**: `1f111a0`

**Description**: Home page (`/`) incorrectly showed Review page content.

**Resolution**: Created proper IntroPage component with privacy assurances, how-it-works, and support resources.

---

### ~~Type Errors on JSON Import~~

**Resolved in**: `1f111a0`

**Description**: TypeScript inferred `method` field as `string` instead of union type.

**Resolution**: Added explicit type casting: `const platformData = json as PlatformData;`

---

## Reporting New Issues

If you discover a new issue:

1. Check this document to see if it's already known
2. If not, add it following the format above
3. Include: Status, Description, Workaround, Resolution path
