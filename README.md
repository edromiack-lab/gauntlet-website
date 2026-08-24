# The Sales Gauntlet · Marketing Site

Marketing website for closeordie.app. React + Vite. Single-page app with 6 pages (Home, Features, Demo, Pricing, About, Contact).

## Deploying to GitHub and Vercel

### Step 1 · Create a new GitHub repository

1. Go to https://github.com/new
2. Repository name: `gauntlet-website` (or whatever you prefer)
3. Visibility: your choice
4. Do NOT initialize with README, .gitignore, or license (this package already has them)
5. Click **Create repository**

You will land on a page with instructions. Ignore them, use the ones below.

### Step 2 · Upload the files

1. On the empty repo page, click **uploading an existing file** link (or navigate to Add file → Upload files)
2. Drag EVERY file and folder from this package into the upload area:
   - `index.html`
   - `package.json`
   - `vite.config.js`
   - `.gitignore`
   - `README.md`
   - `src/` folder (contains App.jsx, main.jsx, index.css)
3. Commit message: `Initial commit`
4. Click **Commit changes**

### Step 3 · Deploy to Vercel

1. Go to https://vercel.com/new
2. Import the `gauntlet-website` repository you just created
3. Vercel auto-detects Vite. Leave all default settings.
4. Click **Deploy**

Takes about 60 seconds. When done, Vercel gives you a live URL like `gauntlet-website-xxx.vercel.app`.

### Step 4 · Point your domain (optional)

If you have a custom domain (thesalesgauntlet.com, boomboom.app, etc.):

1. In the Vercel project, go to Settings → Domains
2. Add your domain
3. Follow the DNS instructions Vercel provides
4. Wait for DNS propagation (usually under an hour)

## Making updates later

Same flow as the closeordie.app repo:

1. Go to your repo on GitHub
2. Edit `src/App.jsx` in the browser (pencil icon)
3. Commit changes
4. Vercel auto-deploys within 60 seconds

## Local development (optional)

If you have Node installed:

```bash
npm install
npm run dev
```

Opens on http://localhost:5173

## File structure

```
gauntlet-website/
├── README.md               ← This file
├── package.json            ← Dependencies
├── vite.config.js          ← Build config
├── index.html              ← HTML entry point
├── .gitignore              ← Excludes node_modules
└── src/
    ├── main.jsx            ← React entry point
    ├── index.css           ← Minimal reset styles
    └── App.jsx             ← Entire site (~2000 lines, all pages + inline styles)
```
