# NCII Takedown Tool

© 2025 TCW Technology Services Ltd. All rights reserved.

A privacy-first tool to help victims of non-consensual intimate imagery (NCII) request content removal from major platforms.

## Key Principles

- **Complete privacy**: All data stays in the browser via localStorage. Nothing is sent to any server.
- **No accounts**: No sign-up required.
- **Open source**: Fully auditable.

## Features

- Enter your details once, generate requests for multiple platforms
- Pre-filled templates tailored to each platform's requirements
- Track submission status
- Links to additional support resources

## Supported Platforms

**18 platforms** supported, including all [StopNCII.org industry partners](https://stopncii.org/partners/industry-partners/).

### StopNCII Partners
- Meta (Facebook/Instagram/Threads)
- Microsoft Bing
- X (Twitter)
- TikTok
- Reddit
- Snapchat
- Bluesky
- OnlyFans
- Pornhub (Aylo)
- RedGIFs
- Patreon
- Playhouse
- ViVAstreet
- F2F (Fling2Fling)

### Additional Platforms
- Google (Search/Images/Drive)
- Discord
- Telegram
- Imgur

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

```bash
# Run E2E tests
npm test

# Run tests with UI
npm run test:ui

# Run tests in headed mode (see browser)
npm run test:headed

# Run platform URL health checks
npm run test:urls
```

## Project Structure

```
├── app/
│   ├── page.tsx           # Intro/landing page
│   ├── details/           # User details form
│   ├── platforms/         # Platform selection
│   ├── review/            # Review & submit requests
│   └── tracker/           # Track submission status
├── components/
│   └── ProgressBar.tsx    # Step progress indicator
├── data/
│   └── platforms.json     # Platform database
├── lib/
│   ├── types.ts           # TypeScript types
│   ├── storage.ts         # localStorage helpers
│   └── templates.ts       # Request template generation
```

## Maintaining Platform Data

Platform reporting URLs and policies change. To update:

1. Edit `data/platforms.json`
2. Update the `reportingUrl` if the form location changed
3. Update `templateFields.bodyTemplate` if requirements changed
4. Update `notes` with any new guidance

## Deployment

Built as a static site (`next export`). Can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting

## Contributing

Contributions welcome, especially:
- Adding new platforms
- Updating reporting URLs when they change
- Translations
- Accessibility improvements
- UX improvements

## Resources

- [StopNCII.org](https://stopncii.org/) - Hash-based detection service
- [Cyber Civil Rights Initiative](https://cybercivilrights.org/) - Crisis support
- [Revenge Porn Helpline (UK)](https://revengepornhelpline.org.uk/) - UK-based support
- [Take It Down (NCMEC)](https://takeitdown.ncmec.org/) - For victims under 18

## License

MIT - Use freely, help others.
