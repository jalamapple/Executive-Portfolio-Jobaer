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
│   ├── data.js                 # Contact config, SharePoint Learning links, 7 Free Tools, Case Studies
│   ├── resume.js               # Resume content and styling (single source for pop-up, /resume and downloads)
│   └── app.js                  # Liquid smooth scroll, clean '/' URL scroll-spy, Save-As prompt, Contact Form
├── staticwebapp.config.json    # Azure Static Web Apps routing (/resume -> /resume.html) & MIME rules
├── web.config                  # Azure App Service (Windows IIS) rewrite, header & MIME rules
├── robots.txt / sitemap.xml    # Search engine crawl hints
├── images/
│   └── profile.jpg             # 600x600 headshot used by the site (profile.png is the original)
└── downloads/
    └── *.zip                   # The 7 free tool .zip packages
```

## Quick Deployment (GitHub -> Azure)
1. Upload all folders and files from this extracted archive into your GitHub repository root.
2. When you replace a tool `.zip` in `downloads/`, update its `sha256`, `packageInfo` size and `usage` in `js/data.js`.
3. Learning section: after granting SharePoint permission, put your 3 **Anyone (Can view)** URLs in `SHAREPOINT_LEARNING_LINKS` in `js/data.js` and set `LEARNING_ACCESS_OPEN: true`. The cards then show "Open Library" instead of "Request Access".
4. Push to `main` so Azure Static Web Apps / App Service deploys automatically.

## Updating the resume
1. Edit the `RESUME` object in `js/resume.js`.
2. Open `/resume`, choose Print, save as PDF and replace `downloads/S_M_Jobaer_Alam_Resume.pdf`.

## Replacing the resume PDF

After saving a new `downloads/S_M_Jobaer_Alam_Resume.pdf`, update the copy used when the site is opened as a local file (PowerShell, from the project folder):

```powershell
$b = [Convert]::ToBase64String([IO.File]::ReadAllBytes("$PWD/downloads/S_M_Jobaer_Alam_Resume.pdf"))
Set-Content js/resume-pdf.js "window.RESUME_PDF_BASE64 = '$b';"
```
