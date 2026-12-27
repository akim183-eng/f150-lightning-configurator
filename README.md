# F-150 Lightning Configurator — public starter

A React + Three.js prototype with interactive rotation/zoom and visual customization controls.

## Publish free with GitHub Pages (iPhone-friendly)

1. Open https://github.com in Safari and create a free account or sign in.
2. Create a **New repository**. Name it `f150-lightning-configurator` and set it to **Public**.
3. In the new repository, choose **Add file → Upload files**.
4. Upload the contents of this ZIP (extract the ZIP first using the iPhone Files app; upload the files and folders, not the ZIP itself).
5. Commit the files to the `main` branch.
6. Open the repository's **Settings → Pages**.
7. Under **Build and deployment**, choose **GitHub Actions** as the source.
8. Open the **Actions** tab. The included workflow will install dependencies, build the site and publish it.
9. When the workflow completes successfully, your public site URL will be:
   `https://YOUR-GITHUB-USERNAME.github.io/f150-lightning-configurator/`

If GitHub's mobile website makes folder uploads difficult, switch Safari to **Request Desktop Website**. Upload all project files, including the hidden `.github/workflows/deploy.yml` workflow. If the iPhone upload interface does not show hidden folders, create `.github/workflows/deploy.yml` in GitHub using **Add file → Create new file** and paste the workflow from this ZIP.

## Local development

On a computer with Node.js installed:
```bash
npm install
npm run dev
```

## Important limitations

The truck is a procedural low-detail blockout, not an OEM-accurate 2025 F-150 Lightning model. Controls are visual prototypes. Do not use this version to make real fitment, tire-clearance, suspension or safety decisions. The next major milestone is replacing the blockout with a properly licensed, detailed Lightning 3D model and then validating geometry against measured vehicle data.

Initial setup profile: Star White, 2-inch lift, 1/2-inch spacers, Toyo Open Country 285/55R22 tires and Dirt King upper control arms. The visual model does not yet encode verified geometry for these parts.
