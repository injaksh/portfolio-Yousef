# Yousef Ahmed — Portfolio

A dependency-free, static portfolio for Yousef Ahmed, Full Stack Web Developer specializing in PHP and Laravel. It is compatible with GitHub Pages and does not require a PHP runtime or backend.

## Project structure

```text
portfolio/
├── index.html                 # Page structure and SEO metadata
├── imeges/                    # Existing photos, project screenshots, favicon
├── src/
│   ├── css/portfolio.css      # Design tokens, layout, responsive styles
│   ├── data/
│   │   ├── profile.js         # Name, title and social/contact links
│   │   ├── projects.js        # Project content (edit this to manage projects)
│   │   ├── services.js        # Services shown on the page
│   │   ├── skills.js          # Categorized skills
│   │   └── translations.js    # English and Arabic page copy
│   └── js/app.js              # Rendering and small interactive behaviors
├── webfonts/                  # Existing font assets
└── README.md
```

## Technologies

- Semantic HTML5
- CSS3 with shared custom properties for color, type, spacing, radii and motion
- Modern browser JavaScript modules; no framework or runtime dependencies
- Google Fonts (DM Sans and Manrope), with local system font fallbacks

## Run locally

JavaScript modules need to be served over HTTP. From the project folder, run either:

```bash
python -m http.server 8000
```

or, if you have Node.js installed:

```bash
npx serve .
```

Open `http://localhost:8000` (or the address printed by `serve`). There are no dependencies to install, and no compile/build step.

## Add a project

Edit only [`src/data/projects.js`](src/data/projects.js). Add one object to the `projects` array; the existing card design will render it automatically. Example Laravel project (replace the sample wording and links with real details before publishing):

```js
{
  id: "laravel-inventory",
  title: "Inventory Management App",
  description: "A Laravel application for tracking products and stock changes.",
  image: "imeges/laravel-inventory.png",
  imageAlt: "Inventory dashboard with a product list",
  technologies: ["Laravel", "PHP", "MySQL", "Blade"],
  category: "Full stack",
  liveUrl: "https://your-real-demo.example",
  githubUrl: "https://github.com/your-account/your-repository",
  featured: true,
  year: "2026",
  features: ["Product management", "Stock tracking", "Authentication"],
},
```

Put the screenshot in `imeges/` (or another project folder) and set `image` to its relative path. `imageAlt` describes it for screen readers. Use an empty array for unknown technologies or features, and an empty string for links or years that do not exist. The Live Demo and GitHub actions are hidden automatically when their URLs are empty. If both project links are empty, a neutral “Project links coming soon” note appears. Do not publish example URLs as working links.

To maintain the project list:

1. **Add:** copy the example object into the `projects` array and give it a unique `id`.
2. **Update:** edit that project's fields in place.
3. **Change its image:** copy the new image into the repository and update `image` (and `imageAlt`).
4. **Change technologies:** edit the `technologies` array; remove a technology by deleting its string.
5. **Update links:** set `liveUrl` and `githubUrl` to the real URLs. Set either to `""` to hide its button.
6. **Feature or unfeature:** set `featured` to `true` or `false`.
7. **Remove:** delete the complete object from the array, including its surrounding comma as needed.

`category`, `year`, and `features` are optional. Leave unavailable facts blank; the layout handles missing optional values.

## Update personal information

- Change name, title, and social links in [`src/data/profile.js`](src/data/profile.js). Only real profile URLs should be listed. GitHub and WhatsApp buttons in the contact panel are omitted when their URL values are empty.
- Edit grouped skills and their labels in [`src/data/skills.js`](src/data/skills.js). Remove any technology or concept you do not want to claim.
- Edit service titles and descriptions in [`src/data/services.js`](src/data/services.js).
- Update English and Arabic interface copy in [`src/data/translations.js`](src/data/translations.js); update project translations in `src/data/projects.js` and service translations in `src/data/services.js`.
- Replace personal/project images in `imeges/` and keep their paths current.
- Edit SEO title and description in `index.html`.
- Shared colors, fonts, spacing, breakpoints, radii and transitions live at the top of [`src/css/portfolio.css`](src/css/portfolio.css).

## Display settings

Use the **Settings** button in the top navigation to switch between coordinated light and dark themes, choose an accent color, select Cairo, Noto Sans Arabic, Tajawal, or DM Sans, and switch between English and Arabic. The page background follows the selected theme so the color palette stays balanced. Arabic mode sets right-to-left page direction. Your choices are saved in this browser with `localStorage`; they do not require an account or contact a backend.

## Build and deploy

There is no build step. Commit and push the site files to the branch configured for GitHub Pages (commonly `main` with the repository root as the publishing source). In the repository, open **Settings → Pages**, select the correct branch and folder, and save. GitHub Pages will publish the static HTML, CSS, JavaScript, and images. It will not run Laravel or PHP; link to separately hosted PHP/Laravel demos from project data.

## Contact integration

The portfolio is static and does not submit a contact form. Current contact actions link to the GitHub profile and WhatsApp. Add a real email or form provider only after configuring a valid address or service endpoint in `src/data/profile.js` and updating the page markup as needed.
