# S M Jobaer Alam — Executive Cloud, Security & M365 Portfolio (`www.jobaeralam.com`)

Modular, zero-dependency executive portfolio website cleanly separated into **HTML** (`index.html` & `resume.html`), **CSS** (`css/styles.css`), and **JavaScript** (`js/data.js` & `js/app.js`) files linked directly inside `<head>`.

## Separated Project Structure

```text
jobaeralam-portfolio-project/
├── index.html                  # Main Portfolio page with liquid smooth scroll, 1x3 Free Tools, SharePoint Learning & Resume Modal
├── resume.html                 # Dedicated standalone USA & EU Executive Resume page (/resume) with 0-blank-page Print/PDF
├── css/
│   └── styles.css              # Dark/Light themes, responsive grids, smart typography & fixed @media print rules
├── js/
│   ├── data.js                 # Contact config, SharePoint Learning links, 7 Free Tools, Case Studies & Full ATS Resume
│   └── app.js                  # Liquid smooth scroll, clean '/' URL scroll-spy, Save-As prompt, Contact Form & Resume Exporters
├── staticwebapp.config.json    # Azure Static Web Apps routing (/resume -> /resume.html) & MIME rules
├── web.config                  # Azure App Service (Windows IIS) rewrite & MIME rules
├── images/
│   └── profile.jpg             # Upload your 500x500 headshot here
└── downloads/
    └── *.zip                   # Upload your 7 free tool .zip packages here
```

## Quick Deployment (GitHub -> Azure)
1. Upload all folders and files from this extracted archive into your GitHub repository root.
2. Add your headshot to `images/profile.jpg` and your tool `.zip` packages to `downloads/`.
3. Update `SHAREPOINT_LEARNING_LINKS` in `js/data.js` with your 3 tokenized SharePoint **Anyone (Can view)** URLs.
4. Push to `main` so Azure Static Web Apps / App Service deploys automatically.
