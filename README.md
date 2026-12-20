# Gaurav Jadhav — Cyber Security Portfolio

A responsive, dark enterprise-style personal portfolio built with React, TypeScript and Vite. Designed around SOC operations, SIEM engineering, SOAR automation, threat intelligence, incident response and security research.

## 1. Run locally

Install Node.js (LTS), then open this folder in a terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## 2. Personalise before publishing

Update `src/data/portfolio.ts`:
- Replace LinkedIn and GitHub placeholder URLs with your actual profile URLs.
- Review every project description and keep only work you can confidently explain.
- Add research articles as they are written.
- Add certification verification links / certificate files when ready.

Add your latest resume PDF here:

`public/resume/Gaurav_Jadhav_Resume.pdf`

Add certificate images or PDFs under `public/certificates/`. Only publish certificates you are comfortable sharing publicly.

**Important:** The certification list is transcribed from the supplied resume. The site does not independently verify credential status. Confirm names, versions and current validity before publishing.

## 3. Publish using GitHub Pages

1. Create a new public GitHub repository named `gaurav-cyber-portfolio` (or your preferred name).
2. Upload/push all files from this project to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Add the workflow below as `.github/workflows/deploy.yml`.
6. Push to the `main` branch. GitHub Actions will build and publish the site.
7. Your site URL will usually be `https://YOUR-USERNAME.github.io/gaurav-cyber-portfolio/`.

### GitHub Actions workflow

```yaml
name: Deploy portfolio to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Create the `.github/workflows` folder before adding the workflow file. Commit `package-lock.json` after running `npm install` locally so `npm ci` can run in GitHub Actions.

## 4. Update content later

Most content lives in `src/data/portfolio.ts`. Add a project by adding another object to `projects`; add a credential to `certifications`; add a role to `experience`; add a research topic to `researchTopics`.

## 5. Security and accuracy

- Do not publish client names, customer logs, IP addresses, credentials, internal screenshots, proprietary playbooks or confidential architecture.
- Clearly label personal labs separately from professional case studies.
- Use synthetic/sample data in demonstrations.
- Keep claims accurate and be prepared to explain each listed project in an interview.

## Tech stack

- React 18 + TypeScript
- Vite
- Framer Motion
- Lucide React
- Custom responsive CSS
- GitHub Pages deployment
