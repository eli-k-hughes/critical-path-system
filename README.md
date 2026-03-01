# Worksheets

Three standalone worksheet pages, styled for print/PDF and optional embedding.

## Pages

| Page | File | Description |
|------|------|-------------|
| **The Clarity Audit** | [clarity-audit.html](clarity-audit.html) | Find the project that needs to ship |
| **The Brutal Critical Path** | [brutal-critical-path.html](brutal-critical-path.html) | Define live, list everything, cut ruthlessly |
| **Claim Calibration** | [claim-calibration.html](claim-calibration.html) | Calibrate your bold claim to calm reality |

- **index.html** redirects to `clarity-audit.html`.

## Deploy to GitHub + Netlify

### 1. Push to GitHub

If you haven’t already, create a new repository on [GitHub](https://github.com/new) (e.g. `worksheets` or `mini-course-checklist`). Then, from this folder:

```bash
cd /Users/seventury/mini-course-checklist

git add .
git status   # optional: check what will be committed
git commit -m "Add worksheets: Clarity Audit, Brutal Critical Path, Claim Calibration"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and repo name.

### 2. Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com) and sign in.
2. **Add new site** → **Import an existing project**.
3. Choose **GitHub** and authorize Netlify if prompted.
4. Select the repository you just pushed.
5. **Build settings**
   - Build command: leave empty  
   - Publish directory: `.` (or leave blank)
6. Click **Deploy site**.

Your site will get a URL like `https://your-site-name.netlify.app`.

### 3. URLs for embedding

After deploy you’ll have:

- `https://your-site-name.netlify.app/` → redirects to Clarity Audit  
- `https://your-site-name.netlify.app/clarity-audit.html`  
- `https://your-site-name.netlify.app/brutal-critical-path.html`  
- `https://your-site-name.netlify.app/claim-calibration.html`  

## Embed in Notion

1. In Notion, type **/embed** and choose **Embed**.
2. Paste the full worksheet URL, e.g.  
   `https://your-site-name.netlify.app/clarity-audit.html`
3. Notion will fetch a preview; you can resize the block.

To link instead of embed: add a **Link** block or paste the URL in text and Notion will show a bookmark-style preview.

## Local development

Open any `.html` file in a browser, or use a simple server:

```bash
cd /Users/seventury/mini-course-checklist
npx serve .
```

Then visit the URLs shown (e.g. `http://localhost:3000/clarity-audit.html`).
