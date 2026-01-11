# Roadmap

## Current Version: MVP (0.1.0)

Core functionality complete:
- User details collection
- 19 platform support (all StopNCII partners + extras)
- Request text generation
- Copy to clipboard
- Status tracking
- Data export
- Privacy-first architecture

---

## Short Term

### Platform Enhancements
- [ ] Verify all reporting URLs are current
- [ ] Add platform logos/icons for visual recognition
- [ ] Group platforms by category (social, adult content, search engines)
- [ ] Add "StopNCII Partner" badge to relevant platforms

### UX Improvements
- [ ] Add confirmation dialog before clearing all data
- [ ] Improve mobile responsiveness
- [ ] Add keyboard shortcuts (e.g., Cmd+Enter to continue)
- [ ] Better loading states

### Accessibility
- [ ] Full screen reader audit
- [ ] Improve focus management
- [ ] Add skip links
- [ ] Ensure WCAG 2.1 AA compliance

---

## Medium Term

### Features
- [ ] Multiple content URL input (line-by-line instead of textarea)
- [ ] URL validation (check format, not accessibility)
- [ ] Progress persistence indicator ("Last saved: X minutes ago")
- [ ] Print-friendly view for the tracker

### Platform Intelligence
- [ ] Show platform-specific tips during review
- [ ] Link directly to StopNCII.org hash creation
- [ ] Detect platform from URL (auto-select relevant platforms)

### Internationalisation Prep
- [ ] Extract all strings to translation files
- [ ] Support RTL layouts
- [ ] Date/time localisation

---

## Long Term (Post-MVP)

### Potential Features (Requires Discussion)
- [ ] Browser extension for one-click reporting
- [ ] PDF export of all requests
- [ ] QR code for case reference
- [ ] Integration with StopNCII.org API (if available)

### Out of Scope (By Design)
- User accounts / authentication
- Server-side storage
- Automatic submission to platforms
- Image/video upload
- Analytics or tracking

---

## Contributing

When picking up a roadmap item:
1. Create an ADR if it involves architectural decisions
2. Create a feature branch
3. Update this roadmap when complete
