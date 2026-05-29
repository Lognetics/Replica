# Deploying Replica

The app is built, committed to git, and verified with a clean production build
(`npm run build` → 31 routes). Pick one of the two paths below.

## A. Fastest — Vercel + GitHub via the dashboard (no CLI)

1. **Create the GitHub repo** (empty, no README):
   - Go to https://github.com/new → name it `replica` → Create.
2. **Push this code** (run in the project folder):
   ```bash
   git remote add origin https://github.com/<your-username>/replica.git
   git branch -M main
   git push -u origin main
   ```
   (When prompted for a password, paste a GitHub Personal Access Token from
   https://github.com/settings/tokens — classic token with the `repo` scope.)
3. **Deploy on Vercel**:
   - Go to https://vercel.com/new → Import the `replica` repo.
   - Framework preset auto-detects **Next.js**. Leave defaults. Click **Deploy**.
   - ~1 minute later you get a live URL like `https://replica-xxxx.vercel.app`.

## B. All-CLI (if you prefer the terminal)

```bash
# install the CLIs
npm i -g vercel
brew install gh        # or: https://cli.github.com

# GitHub
gh auth login          # follow the browser prompt
gh repo create replica --public --source=. --remote=origin --push

# Vercel
vercel login           # follow the browser prompt
vercel --prod          # outputs the live URL
```

## Notes
- No environment variables are required — the app runs fully client-side
  (state persists in `localStorage`). Fonts load at runtime from Google Fonts.
- Vercel auto-builds with `next build` (see `vercel.json`).
