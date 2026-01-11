# NCII Takedown Tool — Implementation Spec

## Overview

Build a privacy-first web tool that helps victims of non-consensual intimate imagery (NCII) submit takedown requests to multiple platforms. The user enters their details once, selects which platforms to target, and the tool generates platform-specific request text they can copy/paste into each platform's reporting form.

**Core principle**: All data stays in the browser. Nothing is ever sent to a server. This is non-negotiable.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Storage**: localStorage only (no backend)
- **Deployment**: Static export (`output: 'export'` in next.config.js)

No database. No authentication. No analytics. No cookies beyond what localStorage uses.

---

## User Flow

```
[Intro] → [Details] → [Platforms] → [Review] → [Tracker]
```

### 1. Intro Page (`/`)
- Explains what the tool does
- Strong privacy assurances (data never leaves browser, no accounts, open source)
- "How it works" summary (3 steps)
- Links to external support resources (StopNCII, CCRI, etc.)
- CTA button to start

### 2. Details Page (`/details`)
- Form fields:
  - Name (required) — how they want to be addressed in requests
  - Contact email (required) — where platforms can respond
  - Content URLs (required, multiple) — links to the content to be removed
  - Additional context (optional) — freeform text
- Save to localStorage on submit
- Progress indicator showing current step

### 3. Platform Selection Page (`/platforms`)
- Grid of 10 platforms with checkboxes
- Each platform card shows:
  - Platform name
  - Estimated response time
  - Method (form or email)
  - Brief note about the platform's process
- "Select all" / "Clear all" quick actions
- Counter showing how many selected
- Save selections to localStorage on continue

### 4. Review Page (`/review`)
- Accordion/expandable list of selected platforms
- For each platform:
  - Generated request text (pre-filled from user's details)
  - "Copy text" button
  - "Open report form" button (links to platform's NCII reporting page)
  - "Mark as submitted" button
- Progress bar showing X of Y submitted

### 5. Tracker Page (`/tracker`)
- List of all selected platforms with status
- Status options: Not submitted → Submitted → Response received → Resolved
- Date tracking for when submitted
- Export data as JSON (for their records)
- "Clear all data" button with confirmation modal
- Links back to support resources

---

## Data Model

### Platform (static, in JSON file)
```typescript
interface Platform {
  id: string;                    // e.g., "meta", "google", "twitter"
  name: string;                  // e.g., "Meta (Facebook/Instagram)"
  reportingUrl: string;          // Direct link to NCII report form
  method: 'form' | 'email';      // How to submit
  emailAddress?: string;         // If method is email
  requiredFields: string[];      // Which Case fields are needed
  estimatedResponseDays: string; // e.g., "1-3"
  notes: string;                 // Platform-specific guidance
  templateFields: {
    subject: string;             // Email subject or form reference
    bodyTemplate: string;        // Template with {placeholders}
  };
}
```

### Case (stored in localStorage)
```typescript
interface Case {
  id: string;
  createdAt: string;
  updatedAt: string;
  victimName: string;
  contactEmail: string;
  contentUrls: string[];
  description: string;
  selectedPlatforms: string[];   // Platform IDs
  submissions: Submission[];
}

interface Submission {
  platformId: string;
  status: 'pending' | 'submitted' | 'responded' | 'resolved';
  dateSubmitted?: string;
  notes?: string;
}
```

---

## Platform Database (MVP — 10 platforms)

Create a `data/platforms.json` file with these platforms:

| ID | Name | Reporting URL | Method |
|----|------|---------------|--------|
| meta | Meta (Facebook/Instagram) | https://www.facebook.com/help/contact/567360146613371 | form |
| google | Google (Search/Images/Drive) | https://support.google.com/websearch/troubleshooter/9685456 | form |
| twitter | X (Twitter) | https://help.twitter.com/forms/private_information | form |
| tiktok | TikTok | https://www.tiktok.com/legal/report/privacy | form |
| reddit | Reddit | https://www.reddit.com/report | form |
| discord | Discord | https://dis.gd/request | form |
| snapchat | Snapchat | https://support.snapchat.com/en-US/i-need-help | form |
| pornhub | Pornhub (Aylo) | https://www.pornhub.com/content-removal | form |
| telegram | Telegram | abuse@telegram.org | email |
| imgur | Imgur | https://imgur.com/removalrequest | form |

For each platform, write a `bodyTemplate` that includes these placeholders:
- `{victimName}`
- `{contactEmail}`
- `{contentUrls}` (will be joined with newlines)
- `{description}`

Also include a `resources` array with support organisations:
- StopNCII.org
- Cyber Civil Rights Initiative
- Revenge Porn Helpline (UK)
- NCMEC Take It Down (for under-18s)

---

## Key Components

### ProgressBar
- Shows 5 steps: Start → Details → Platforms → Review → Track
- Highlights current step
- Shows completed steps with checkmark

### PlatformCard
- Checkbox, name, response time, method badge, notes preview
- Selected state with visual highlight

### RequestPreview
- Expandable section per platform
- Shows generated text in monospace
- Copy button with "Copied!" feedback
- External link to reporting form

### StatusBadge
- Colour-coded by status (grey/amber/blue/green)
- Icon + label

---

## UX Requirements

### Tone
This tool is for people in distress. The design should be:
- Calm, not clinical
- Reassuring about privacy
- Clear and uncluttered
- No unnecessary friction

### Specific guidance
- Use a muted, supportive colour palette (soft teals, warm neutrals)
- Serif headings for warmth, sans-serif body for clarity
- No emoji
- Generous whitespace
- Always show a way to go back
- Confirmation before any destructive action (clearing data)

### Accessibility
- All interactive elements keyboard accessible
- Proper focus states
- Form labels associated with inputs
- Sufficient colour contrast

---

## localStorage Helper Functions

```typescript
// lib/storage.ts

function saveCase(data: Partial<Case>): Case
// Merges with existing case, updates timestamps

function getCase(): Case | null
// Retrieves current case from localStorage

function clearCase(): void
// Removes all data from localStorage

function updateSubmission(platformId: string, update: Partial<Submission>): Case
// Updates status for a specific platform

function markAsSubmitted(platformId: string): Case
// Convenience wrapper to mark submitted with timestamp
```

---

## Template Generation

```typescript
// lib/templates.ts

function generateRequestBody(platform: Platform, caseData: Case): string
// Replaces {placeholders} in template with actual values

function generateEmailLink(platform: Platform, caseData: Case): string
// Returns mailto: link with pre-filled subject and body

function copyToClipboard(text: string): Promise<boolean>
// Copies text, returns success/failure
```

---

## File Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── globals.css         # Tailwind + custom styles
│   ├── page.tsx            # Intro page
│   ├── details/
│   │   └── page.tsx        # Details form
│   ├── platforms/
│   │   └── page.tsx        # Platform selection
│   ├── review/
│   │   └── page.tsx        # Review and submit
│   └── tracker/
│       └── page.tsx        # Track progress
├── components/
│   ├── ProgressBar.tsx
│   ├── PlatformCard.tsx    # (optional, can inline)
│   └── ...
├── data/
│   └── platforms.json      # Platform database
├── lib/
│   ├── types.ts            # TypeScript interfaces
│   ├── storage.ts          # localStorage helpers
│   └── templates.ts        # Request generation
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js          # With output: 'export'
```

---

## Out of Scope (for MVP)

- User accounts / authentication
- Server-side anything
- Automatic submission (user must copy/paste or click through)
- Image upload or hash generation (point users to StopNCII for this)
- Multiple saved cases
- Internationalisation
- Platform API integrations

---

## Testing Checklist

- [ ] Can complete full flow from intro to tracker
- [ ] Data persists across page refreshes
- [ ] Data clears completely when "Clear all data" clicked
- [ ] All external links open in new tab
- [ ] Copy button works and shows feedback
- [ ] Works with JavaScript disabled localStorage (graceful failure)
- [ ] Responsive on mobile
- [ ] Keyboard navigation works throughout

---

## Deployment

Static export to any hosting:
```bash
npm run build  # Generates /out folder
```

Deploy `/out` to GitHub Pages, Netlify, Vercel, or any static host.

No environment variables needed. No build secrets.

---

## Future Considerations

Things to potentially add later:
- Evidence capture (screenshot URLs before takedown)
- Jurisdiction-specific guidance (UK/US/EU law differences)
- More platforms
- Browser extension for one-click reporting
- Integration with StopNCII hash service

---

## Notes for Implementation

1. **Verify all reporting URLs before launch** — they change frequently
2. **Keep templates generic** — platforms update their requirements
3. **Test the mailto: links** — some email clients handle long bodies poorly
4. **Consider adding a "last updated" date** to the platform database so users know if info might be stale
