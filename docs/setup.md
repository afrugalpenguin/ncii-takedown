# Development Setup

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher (or yarn/pnpm)

## Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd ncii-takedown-tool

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000` (or next available port).

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
ncii-takedown-tool/
├── app/                # Next.js App Router pages
├── components/         # Reusable React components
├── lib/               # Utility functions and types
├── data/              # Static JSON data
├── docs/              # Documentation
├── public/            # Static assets
├── package.json       # Dependencies and scripts
├── tailwind.config.ts # Tailwind CSS configuration
├── tsconfig.json      # TypeScript configuration
└── next.config.mjs    # Next.js configuration
```

## Development Workflow

### Making Changes

1. Create a feature branch from `main`
2. Make your changes
3. Run `npm run build` to verify no type errors
4. Test the user flow manually
5. Commit with conventional commit format: `type(scope): description`

### Adding a New Platform

1. Edit `data/platforms.json`
2. Add new platform object with required fields:
   - `id`: Unique identifier (kebab-case)
   - `name`: Display name
   - `icon`: Lucide icon name
   - `reportingUrl`: URL to reporting form
   - `method`: `"form"` or `"email"`
   - `emailAddress`: Required if method is `"email"`
   - `requiredFields`: Array of field names
   - `estimatedResponseDays`: e.g., `"1-3"`
   - `notes`: Brief description
   - `templateFields.subject`: Email subject template
   - `templateFields.bodyTemplate`: Request body template

### Template Variables

Templates support these variables (wrapped in `{}`):

- `{victimName}` — User's name
- `{contactEmail}` — User's email
- `{contentUrls}` — List of content URLs
- `{description}` — Additional context

## Environment Variables

This project does not use environment variables. All configuration is in static files.

## Troubleshooting

### Port Already in Use

Next.js will automatically try the next available port. Check the terminal output for the actual URL.

### TypeScript Errors

Run `npm run build` to see all type errors. Common issues:
- JSON imports need type casting: `import data from './file.json'; const typed = data as MyType;`

### localStorage Not Persisting

- Check browser privacy settings
- Ensure you're not in incognito/private mode
- localStorage is domain-specific
