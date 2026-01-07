# FeelFrame

A small Next.js app that helps users track and analyze your mood using text, voice, and selfie inputs.

## Prerequisites ✅
- Node.js 18+ (recommended)
- npm (uses the repository's lockfile)

## Quick start — Run locally 🧭
1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server (runs on port 9002 by default):

   ```bash
   npm run dev
   ```

   - App URL: http://localhost:9002

3. Build for production:

   ```bash
   npm run build
   ```

4. Start the production server:

   ```bash
   npm start
   ```

## AI development (optional) 🤖
The project includes GenKit flows for AI components. To run AI development utilities:

```bash
npm run genkit:dev
# or, watch mode
npm run genkit:watch
```

## Notes & tips 💡
- If you see vulnerabilities after `npm install`, run `npm audit` and `npm audit fix` to attempt automatic fixes.
- The sidebar user name is currently static in `src/components/layout/SiteSidebar.tsx`; you can wire it to real auth data if needed.

## Contributing & Issues
Open an issue or a PR describing what you'd like to change.

---

Happy hacking! 🚀
