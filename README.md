# Shobhita Sohal: Portfolio

A free portfolio site hosted on GitHub Pages. It has no build step, no subscription and no framework.

## One-time setup (about 10 minutes)

1. Sign in to GitHub and create a **new public repository** named exactly
   `shobhitasohal.github.io`.
2. On the new repo page, click **"uploading an existing file"** and drag in everything
   from this folder: `index.html`, `style.css`, `app.js`, `content.js`, the PDF, and the `images` folder.
   Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to
   **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**, then Save.
4. After about a minute the site is live at **https://shobhitasohal.github.io**.
   Add that link to your LinkedIn (Contact info → Website) and your resume header.

## Adding a new project (about 2 minutes)

1. In the repo on github.com, open `content.js` and click the ✏️ pencil icon.
2. Copy one project block `{ title: ..., demo: "" },` and paste it at the top of `PROJECTS`.
3. Change the text. Leave any field as `""` to hide it.
4. To add a screenshot, open the `images` folder, choose **Add file → Upload files**, then set
   `image: "images/your-file.png"`.
5. Click **Commit changes**. The site updates in about a minute.

The tool filter buttons (Power BI, SQL, …) are created automatically from each project's `tools` list.

## Projects section
Projects show as alternating rows (image left/right) in the order they appear in `PROJECTS`. The first photo in a project's
`gallery` is its cover. The filter buttons are built from each project's `category`.
Projects in `ARCHIVED_PROJECTS` are kept but not shown — move one back into `PROJECTS` to show it again.

## Project case-study pages

Every project automatically gets its own case-study page, opened with **Read case study →**.
You never create pages yourself, because `project.html` is one template that shows whichever project was clicked.

A page can show any of these sections. Each one is optional and stays hidden if left empty:
at a glance (`glance`), business problem (`problem`), questions (`questions`), data (`data`), approach steps (`process`),
code samples (`code`), insights (`insights`), recommendations (`recommendations`), results (`results`),
challenges (`challenges`), next steps (`next`), skills (`skills`) and photos (`gallery`).
Copy any section's format from an existing project in `content.js`.

**GitHub link:** put the repository URL in the project's `github` field. The page then shows "View code on GitHub".
If it is empty, the button links to your GitHub profile instead.

**Photos:** upload to `images/` and list them in `gallery`. The first one becomes the cover.
The current images are summary graphics made from your own project numbers. Replace them with real
dashboard screenshots whenever you have them (remove or blur client data first).

To regenerate a summary graphic, you don't need to. Just upload a new image and change its name in `gallery`.

## Look & feel
- **Design:** dark background with a faint grid, slowly floating purple glows, gradient accents, and content that fades up
  as visitors scroll. Visitors who turn on "reduce motion" in their system settings get a still version.
- **Colours:** the first lines of `style.css`. The accent is a purple gradient (`--accent` → `--accent-2`);
  ready-made alternatives (blue, teal, rose) are listed there.
- **Home-page text (in `content.js`):** `status` is the pill above your name, `photoBadge` the badge on your photo,
  `stats` the three numbers, `CORE_SKILLS` the scrolling core-skills strip below the first screen, `SERVICES` the "What I do" cards,
  `SKILLS` the full skills & technologies cards, `CERTIFICATIONS` the certification cards and `EXPERIENCE` the experience & education list.
- **Certifications:** each has `name`, `issuer`, optional `code` (e.g. DP-600), `year`, and `link`.
  Paste your Credly or Microsoft Learn credential URL into `link` and a "Verify credential" button appears.
- **Project tags:** each project's `category` (e.g. "Case study", "Internship") shows on its card image.

## Your photo
The home page loads your GitHub profile picture automatically (`photo` in `content.js`), so changing your photo on GitHub
updates the site too. To use a different photo, upload it to `images/` and set `photo: "images/your-photo.jpg"`.
A square, well-lit headshot works best. If the photo can't load, your initials are shown instead.

## Updating your resume
Upload a new PDF named `Shobhita_Sohal_Resume.pdf` over the old one.

## Tips
- Screenshots: use 16:9 images (about 1600×900) so the cards line up neatly.
- For `demo`, you can link a Power BI **Publish to web** report, a Loom or YouTube walkthrough, or a PDF export.
  Never publish client or confidential data.
- Preview locally by double-clicking `index.html`.
