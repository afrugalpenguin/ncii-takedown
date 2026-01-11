# Glossary

## Domain Terms

### NCII (Non-Consensual Intimate Imagery)
Intimate or sexual images or videos shared without the consent of the person depicted. Also known as "revenge porn" or "intimate image abuse." This tool helps victims request removal of such content.

### Takedown Request
A formal request to a platform to remove content that violates their policies. For NCII, platforms typically have dedicated reporting forms or email addresses.

### StopNCII.org
A service operated by the UK charity SWGfL that creates hashes (digital fingerprints) of intimate images. Participating platforms use these hashes to detect and block matching content. Users never upload actual images — hashing happens on-device.

### Hash / Digital Fingerprint
A unique numerical code generated from an image. Two identical images produce identical hashes. StopNCII.org uses this to detect NCII without storing actual images.

### Platform
A website or service where content can be uploaded and shared (e.g., Facebook, TikTok, Reddit). This tool supports 19 platforms.

### Reporting URL
The web address of a platform's form for reporting NCII or requesting content removal.

### Method (Form vs Email)
How a takedown request is submitted:
- **Form**: Platform has a web form to fill out
- **Email**: Platform accepts requests via email address

---

## Technical Terms

### localStorage
Browser storage that persists data locally on the user's device. This tool uses localStorage exclusively — no server storage.

### Static Export
A Next.js build mode that generates plain HTML/CSS/JS files that can be hosted on any web server without requiring Node.js.

### Client-Side Rendering
When JavaScript runs in the browser to render the page, rather than the server generating HTML. This app is fully client-side rendered.

### App Router
Next.js 14's file-based routing system. Pages are defined by folder structure under `/app`.

---

## Organisations

### SWGfL (South West Grid for Learning)
UK charity that operates StopNCII.org and advocates for online safety.

### CCRI (Cyber Civil Rights Initiative)
US-based organisation providing support, resources, and advocacy for NCII victims.

### NCMEC (National Center for Missing & Exploited Children)
US organisation that operates "Take It Down" for victims under 18.

### Revenge Porn Helpline
UK service supporting adult victims of intimate image abuse.

---

## Submission Status

### Pending
User has selected the platform but not yet submitted the request.

### Submitted
User has copied the request text and submitted it to the platform's form/email.

### Responded
Platform has acknowledged or replied to the request.

### Resolved
Content has been removed or the case is otherwise closed.
