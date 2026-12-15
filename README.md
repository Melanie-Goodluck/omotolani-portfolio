# Omotolani Goodluck — Portfolio

A responsive, editable HTML/CSS/JavaScript portfolio for local review in VS Code, followed by GitHub and Vercel deployment. It includes four case studies, the CV PDF and the InsightFlow walkthrough video.

## Run locally on Windows

1. Extract the ZIP to your Desktop.
2. Open the `omotolani-portfolio` folder in VS Code.
3. Open the integrated PowerShell terminal.
4. Check `project-links.json`, then run:

```powershell
node --version
npm run dev
```

Open **http://localhost:5173** in your browser. Node.js 20 or newer is required. No `npm install` is needed: this project has no package dependencies.

Press **Ctrl+C** to stop. After editing HTML, CSS, JavaScript or project links, restart `npm run dev` and refresh the browser.

## What to edit

- `public/index.html`: homepage content and sections.
- `public/projects/*/index.html`: the four project case studies.
- `public/assets/style.css`: colours, typography and responsive layout.
- `public/assets/site.js`: navigation and copy-email interaction.
- `project-links.json`: external project links, including InsightFlow’s live app.
- `public/assets/Omotolani-Goodluck-CV.pdf`: downloadable CV.
- `public/assets/insightflow-walkthrough.mp4`: locally included walkthrough.

The `{{...}}` tokens in HTML are replaced by URLs from `project-links.json` during the build. Do not double-click HTML files: use the local server so all paths and links work.

External project links open in the same tab. The walkthrough opens an internal section with a standard video player; it no longer relies on opening a GitHub attachment in a new tab.

## Review before publication

```powershell
npm run build
npm run check
```

Review the homepage, all four project pages, the CV download, video playback, mobile menu and external app links. The local link checker validates local files and anchors; it does not claim that external apps’ account or payment flows have been tested.

## GitHub — after local approval

Create an empty repository on GitHub, then run these commands inside this folder. Replace `YOUR_REPOSITORY_URL` with the actual URL first.

```powershell
git init
git add .
git commit -m "Build professional portfolio website"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

The ZIP contains no Git history, credentials, environment secrets or OpenAI deployment settings.

## Vercel — after GitHub push

Import your new repository into Vercel. The included `vercel.json` selects:

- Framework: Other
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: repository root

Keep Node.js 20 or newer. Deploy only after you are happy with the local website.

On Vercel, the build uses `VERCEL_PROJECT_PRODUCTION_URL` for canonical links and sharing metadata. If you later use a custom domain, set `SITE_URL` to its full HTTPS URL and redeploy. The `dist` folder is generated; edit `public`, not `dist`.

Use the resulting Vercel URL on your GitHub and LinkedIn profiles.
