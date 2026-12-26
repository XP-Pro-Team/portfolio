# XPProTeam portfolio

The Phase 1 portfolio is a static Astro site with Tailwind CSS and TypeScript. It presents five projects, the team’s capabilities, and a contact section that appears once a business email is configured.

## Run locally

Use Node.js 24.14.1, as pinned in `.nvmrc`, and npm.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open `http://localhost:4321/`. Windows PowerShell can run the commands above directly. On macOS or Linux, use `npm` in place of `npm.cmd`.

To test the production output:

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

To simulate a GitHub Pages project path, set the public origin and repository path before building and previewing:

```powershell
$env:SITE_URL = 'https://xp-pro-team.github.io'
$env:SITE_BASE = '/portfolio'
npm.cmd run build
npm.cmd run preview
```

Open `http://localhost:4321/portfolio/`. Stop the server and clear the temporary settings with `Remove-Item Env:SITE_URL, Env:SITE_BASE` when done.

## Update the portfolio

- Edit the site name, description, navigation, or contact email in `src/site.ts`. Set `contactEmail` to the verified public address to enable the email link and Contact navigation. Edit the hero headline in `src/pages/index.astro`.
- Add a Markdown entry in `src/content/projects/`, using an existing entry as a model. The schema in `src/content.config.ts` validates the fields. Keep `publish: false` while drafting and keep any sensitive assets outside the repository. Assign an `order` and use `featured: true` for the lead project.
- Put approved screenshot derivatives in `src/assets/projects/<project-slug>/`. A `mixed` cover uses desktop first and mobile second, `portraits` uses two phone screens, and `wide` uses one desktop image. Supply descriptive alt text for every image. Astro generates the browser-sized WebP variants. Keep raw exports and the private visual concept in the source folder.
- Use `visuals` for a project's cover images and `gallery` for additional screenshots. Each item needs an image path, alt text and a caption. The gallery at `/work/<project-slug>/` includes both lists and places landscape images first. The homepage cover opens that gallery, where each screenshot can be enlarged.
- The social image in `public/social.jpg` uses the featured EV project. Update it if the lead project changes.

## Publish on GitHub Pages

The source repository is `XP-Pro-Team/portfolio` and the production branch is `main`. GitHub Free for organizations supports Pages from public repositories. A private source repository requires an eligible plan.

1. In the repository’s **Settings → Pages**, select **GitHub Actions** as the source.
2. In **Actions → Portfolio**, select **Run workflow** on `main` for the first deployment. The first push runs validation, and subsequent pushes to `main` trigger deployment.
3. Open `https://xp-pro-team.github.io/portfolio/` and verify navigation, gallery pages, images, metadata, and the contact link if configured. The workflow reads the origin and path from GitHub Pages for assets, canonical URLs and the sitemap.

A custom domain is optional. Add it in the repository’s Pages settings after verifying the initial site and confirming the preferred domain and DNS access. For rollback, revert the relevant commits on `main` and let the workflow redeploy the known-good content.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) · [GitHub custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

## Credits

The site adapts the AstroWind layout and Tailwind primitives from [AstroWind revision 14e1a69](https://github.com/arthelokyo/astrowind/tree/14e1a691f80548dcc36370847b1a02c0d0b12821). The upstream MIT notice is in `LICENSE-AstroWind.md`. IBM Plex Sans is self-hosted and its SIL Open Font License ships with the site in `public/fonts/OFL.txt`.
