# Sahaay AI
A responsive community-assistance prototype for learning and portfolio use. Green-and-white dashboard, community member / volunteer / administrator demo roles, requests, food and book donations, rule-based matching, rule-based assistant, and English/Hindi/Marathi UI.

**Not a live service.** All volunteers and records are fictional. Do not enter personal or medical information, contact details, ID numbers, or exact addresses. The admin role is a demo switch, not authentication. No messages, real donations, AI service, payment or emergency dispatch are connected.

## Project structure
- `frontend/index.html` — page shell
- `frontend/style.css` — responsive style
- `frontend/app.js` — UI, translations, forms, matching and demo logic
- `backend/server.mjs` — Node.js HTTP server, static frontend hosting, validated anonymous demo state API
- `tests/api.test.mjs` — API and static asset tests
- `package.json` — start/test scripts
- `render.yaml` — optional deployment configuration
- `.github/workflows/ci.yml` — Node CI
- `.github/workflows/pages.yml` — optional GitHub Pages frontend demo

## Run locally (Windows / VS Code)
Install Node.js 20 or newer and Git. Extract the ZIP, open the extracted sahaay-ai folder in VS Code and open Terminal:
```powershell
npm start
```
Open http://localhost:3000. No npm packages or API keys are required.
Run tests in a second terminal:
```powershell
npm test
```

## Try a complete workflow
1. Member role: click Request help, select a category and broad area, enter a fictional description and consent. Record is pending review.
2. Switch to Demo administrator, open Help requests, click Approve.
3. Switch to Volunteer, open Help requests, accept the open task, and mark complete. Alternatively, open Volunteer matching, select an open request and assign a sample volunteer.
4. Create a food/book donation, approve it as admin, reserve it from another demo role if it is a sample listing.
5. Switch between English, Hindi and Marathi. UI labels are translated; fictional and entered descriptions are kept as written.
6. Ask the AI assistant about food, volunteering, safety or privacy. Its answers are canned rules, not model responses.
7. Privacy & safety offers a reset of the demo state.

## GitHub upload
Create an empty repository called sahaay-ai, then run inside this project:
```powershell
git init
git add .
git commit -m "Initial Sahaay AI prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sahaay-ai.git
git push -u origin main
```
Replace YOUR-USERNAME with your actual GitHub username. Authenticate with GitHub as prompted by Git. Never commit credentials.

## Full-stack deployment
Use a Node-compatible hosting provider (for example, Render). Connect the GitHub repository, use Node runtime, set build command `npm install`, start command `npm start`. The app listens on the provider's PORT or 3000 locally. The same deployment serves the frontend and API, so no CORS or separate URL configuration is required. Verify /api/health and test the demo workflow. The included render.yaml is an optional blueprint; confirm current provider plans and settings on their dashboard.

## GitHub Pages (frontend-only alternative)
GitHub Pages serves static files, not Node.js. If you only want to showcase a frontend demo, use Settings > Pages > Source > GitHub Actions, then run the included Deploy frontend demo workflow manually in Actions. The frontend falls back to browser localStorage if there is no API. To demonstrate the backend, use the full-stack deployment above.

## API
- GET /api/health — demo health check
- GET /api/state — creates/reads anonymous session state
- PUT /api/state — validates and replaces bounded demo records in the current session
- DELETE /api/state — restores sample records
Session ID is in an HttpOnly, SameSite=Strict cookie. Server state is in memory, expires after 24 hours of inactivity and is lost on restart. Frontend fallback stores data in localStorage. Demo data can be reset. No real identities or account storage.

## Matching
Score = 20 + 50 if category matches + 30 if broad area matches. It is a transparent rule-based score, not probability, distance or verified availability.

## Before real deployment
Add secure account authentication and role authorization, a persistent database with migrations, server-side workflow authorization, rate limiting, anti-abuse controls, audit logging, accessibility review, consent and data retention policies, real volunteer/NGO verification, and moderation by trained staff. Connect an actual AI service only after defining privacy and safety practices. The demo assistant and client-side privacy filters are not comprehensive safeguards. Food handling and real-world safety require separate operational policies.
