# Architecture

## Overview

The NCII Takedown Tool is a privacy-first, client-side web application that helps victims of non-consensual intimate imagery (NCII) submit takedown requests to multiple platforms.

## Core Principles

1. **Privacy First** — All data stays in the browser. No server, no database, no analytics.
2. **Static Deployment** — Exported as static HTML/JS/CSS, hostable anywhere.
3. **Offline Capable** — Works without network after initial load (except external links).

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Browser                            │
│  ┌───────────────────────────────────────────────────┐  │
│  │                 Next.js App                       │  │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │  │
│  │  │  Intro  │→│ Details │→│Platforms│→│ Review  │  │  │
│  │  │  Page   │ │  Page   │ │  Page   │ │  Page   │  │  │
│  │  └─────────┘ └─────────┘ └─────────┘ └────┬────┘  │  │
│  │                                           │       │  │
│  │                                      ┌────▼────┐  │  │
│  │                                      │ Tracker │  │  │
│  │                                      │  Page   │  │  │
│  │                                      └─────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
│                          │                              │
│                          ▼                              │
│  ┌───────────────────────────────────────────────────┐  │
│  │                  localStorage                     │  │
│  │  - User details (name, email)                     │  │
│  │  - Content URLs                                   │  │
│  │  - Selected platforms                             │  │
│  │  - Submission status                              │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          │
                          │ User manually copies text
                          ▼
┌─────────────────────────────────────────────────────────┐
│              External Platform Forms                    │
│  (Meta, Google, X, TikTok, Reddit, etc.)               │
└─────────────────────────────────────────────────────────┘
```

## Directory Structure

```
ncii-takedown-tool/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Intro page (/)
│   ├── details/page.tsx   # User details form
│   ├── platforms/page.tsx # Platform selection
│   ├── review/page.tsx    # Review and copy requests
│   ├── tracker/page.tsx   # Track submission status
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   └── ProgressBar.tsx    # Step indicator
├── lib/                   # Utility functions
│   ├── types.ts          # TypeScript interfaces
│   ├── storage.ts        # localStorage operations
│   └── templates.ts      # Request text generation
├── data/                  # Static data
│   └── platforms.json    # Platform configs and templates
├── docs/                  # Documentation (this folder)
└── public/               # Static assets
```

## Component Relationships

### Pages (User Flow)

1. **IntroPage** (`/`) — Landing page with privacy assurances and how-it-works
2. **DetailsPage** (`/details`) — Collects victim name, email, content URLs
3. **PlatformsPage** (`/platforms`) — Grid of 19 platforms to select
4. **ReviewPage** (`/review`) — Generated request text per platform, copy buttons
5. **TrackerPage** (`/tracker`) — Status tracking, export, clear data

### Data Flow

```
User Input → localStorage → Template Generation → Clipboard → External Form
```

1. User enters details on `/details`
2. Data saved to localStorage via `storage.ts`
3. User selects platforms on `/platforms`
4. Selection saved to localStorage
5. `/review` reads data, generates request text via `templates.ts`
6. User copies text, opens external form, pastes
7. User marks as submitted
8. Status tracked in localStorage, visible on `/tracker`

## Key Files

| File | Purpose |
|------|---------|
| `lib/types.ts` | TypeScript interfaces for Case, Platform, Submission |
| `lib/storage.ts` | CRUD operations for localStorage |
| `lib/templates.ts` | Request text generation with variable substitution |
| `data/platforms.json` | Platform configs: URLs, methods, templates |

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Storage**: localStorage (browser-only)
- **Deployment**: Static export (`next build && next export`)

## Security Considerations

- No data transmission — everything stays client-side
- No cookies, no tracking, no analytics
- Content URLs are only stored locally and shown to the user
- Users control when to clear their data
- External links open in new tabs with `noopener noreferrer`
