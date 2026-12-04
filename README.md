<h1 align="center">Hi 👋, I'm Jerry Nawerth</h1>
<h3 align="center">Student at CodeCademy.com🌟.</h3>

<br>

<p align="right"> <h3>Profile Views :-</h3> <img src="https://komarev.com/ghpvc/?username=jsnawerth&label=Profile%20views&color=0e75b6&style=flat"
    alt="jsnawerth" /> 
  </p>

<br>

<p><img align="right" src='./public/resources/profile/animation.gif' alt="jsnawerth" /></p>

- 🌱 I’m currently learning Full-Stack Development and other programming languages

- 📫 How to reach me **jnawerth93@gmail.com**

- ⚡ Fun fact :- All the clocks in Pulp Fiction are set to 4.20.

<br>

<h3 align="left">Connect with me:</h3>
<p align="left">
  <a href="https://www.linkedin.com/in/jsnawerth/" target="blank"><img align="center"
      src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/linked-in-alt.svg"
      alt="Jerry Nawerth" height="30" width="40" /></a>
  <a href="https://www.facebook.com/jsnawerth/" target="blank"><img align="center"
      src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/facebook.svg"
      alt="Jerry Nawerth" height="30" width="40" /></a>
  <a href="https://www.instagram.com/jsnawerth/" target="blank"><img align="center"
      src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg"
      alt="jsnawerth" height="30" width="40" /></a>
</p>

<br>

<h3 align="left">Languages and Tools:</h3>
<p align="left"> 
 
  <a href="https://www.w3schools.com/css/" target="_blank"
    rel="noreferrer"> <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original-wordmark.svg" alt="css3"
      width="40" height="40" /> </a> <a href="https://www.w3.org/html/" target="_blank" rel="noreferrer"> <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg"
      alt="html5" width="40" height="40" /> </a> <a href="https://www.adobe.com/in/products/illustrator.html"
    target="_blank" rel="noreferrer"> <img
      src="https://www.vectorlogo.zone/logos/adobe_illustrator/adobe_illustrator-icon.svg" alt="illustrator" width="40"
      height="40" /> </a> <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank"
    rel="noreferrer"> <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg"
      alt="javascript" width="40" height="40" /> </a> <a href="https://nodejs.org" target="_blank" rel="noreferrer"> <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original-wordmark.svg"
      alt="nodejs" width="40" height="40" /> </a> <a href="https://www.photoshop.com/en" target="_blank"
    rel="noreferrer"> <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/photoshop/photoshop-line.svg" alt="photoshop"
      width="40" height="40" /> </a>  <a href="https://reactjs.org/" target="_blank" rel="noreferrer"> <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg"
      alt="react" width="40" height="40" /> </a> 
 
<br>

<h3>Statistical Data :-</h3>
<p><img align="center"
    src="https://github-readme-stats.vercel.app/api/top-langs?username=jsnawerth&show_icons=true&locale=en&bg_color=0d1117&text_color=ffffff&layout=compact"
    alt="jsnawerth" 
    bg_color=#808080/></p>

<br>

<p>&nbsp;<img align="center" src="https://github-readme-stats.vercel.app/api?username=jsnawerth&show_icons=true&locale=en&bg_color=0d1117&text_color=ffffff&repo=convoychat"
    alt="jsnawerth" /></p>

<br>

<p><img align="center" src="https://github-readme-streak-stats.herokuapp.com/?user=jsnawerth&theme=dark&background=0d1117&date_format=M%20j%5B%2C%20Y%5D" alt="jsnawerth" /></p>

[Jerry Nawerth](https://github.com/jsnawerth)

## Portfolio development and deployment

This portfolio uses Next.js App Router, TypeScript, Tailwind CSS, and next-intl. Use Node.js
24.19.0 (specified in `.nvmrc`), install dependencies with `npm install`, then start the development server with `npm run dev`. Before
publishing, run `npm run lint`, `npm run typecheck`, and `npm run build`.

The portfolio is available in English, Italian, and Spanish under `/en`, `/it`, and `/es`.
Theme selection supports light, dark, and system preferences. Localized UI copy lives in
`src/messages/`; keep the three dictionaries in sync when changing shared interface text.
The homepage expertise disciplines and their related project slugs are configured in
`src/data/expertise.ts`, with translated descriptions and technology labels in the dictionaries.
The section uses a finite native scroll track when its stage fits and a normal-flow fallback
for smaller viewports; reduced motion uses immediate accordion controls without pinning.
The localized About narrative and timeline are maintained in `src/data/about.ts`. Real CV PDFs
and optional first-page WebP previews are discovered in `public/resources/documents/cv/`
using the language-specific names in `src/data/cv.ts`; missing PDFs are not offered. The About-page photograph is stored in
`public/resources/img/professional-portrait.webp`; the homepage retains its digital portrait.

On Netlify, use the repository root as the base directory and `npm run build` as the build
command. Leave the publish directory unset so Netlify can use its Next.js runtime. Netlify's
production origin defaults to `https://jsnvportfolio.netlify.app`. Set `NEXT_PUBLIC_SITE_URL`
to the production custom domain when needed; do not set it to a deploy-preview URL.
The build configuration requests Node.js 24.19.0. If a `NODE_VERSION` environment variable is
set in Netlify's UI, update or remove it so it does not override the repository setting.

### Repository structure

- `src/app/[locale]/` contains localized pages, metadata, and Open Graph images.
- `src/app/globals.css` and `src/app/site.css` define the global reset and visual system.
- `src/components/` contains shared navigation, project, contact, and motion components.
- `src/data/` contains typed project and site configuration.
- `src/i18n/` configures locale routing and message loading.
- `src/messages/` contains the matching English, Italian, and Spanish dictionaries.
- `public/resources/` contains portfolio preview images and public profile assets.
- `public/resources/img/projects/` contains conceptual landscape and featured artwork.
- `public/resources/projects/` contains project screenshots used in case studies.
- `public/demos/` contains six standalone HTML/CSS/JavaScript projects. Their original
  directories and asset paths are preserved, and demo URLs do not receive locale prefixes.

### Updating portfolio content

To add or edit a project, update `src/data/projects.ts`, add its title, summary and image
description to `projects.items` in all three message dictionaries, and add its project-specific
editorial sections in `src/messages/editorial/` for each locale. Each section has a label,
heading and paragraphs, and may include `highlights`; set `gallery` to include the project's
configured image gallery.
Place project-specific screenshots in `public/resources/projects/<slug>/`. Set `featured` for homepage projects and `linkType` to
`website` for an external site; standalone educational demos use the default demo label. The
catalog order also determines the carousel and next-project sequence. Keep demo files and their
relative assets inside `public/demos/`; do not convert them into Next.js pages. Only use
authorized, sanitized screenshots and distinguish verified features from public claims.

Project `visuals` may specify a conceptual `cover`, an optional portrait `featured` cover, and
an actual `hero` screenshot. Each image supplies its dimensions and localized alternative text.
Absent visual roles fall back to the existing project image; supporting screenshots remain in
the case-study gallery. The shared transition reveals the destination image within the moving
frame, and falls back to ordinary navigation if either image cannot be prepared.

The contact form sends to the configured contact email through FormSubmit. A new recipient may
need to activate the address via FormSubmit's confirmation email before messages are delivered.
It redirects to a localized success page after submission; checkout in the ecommerce demo remains a client-side simulation. No CV
download is shown until a CV file is provided.

### Search and sharing

Localized metadata is configured in `src/data/seo.ts` and `src/lib/metadata.ts`. The sitemap at
`/sitemap.xml` contains localized canonical pages and language alternates. CV PDFs and standalone
demos remain public but receive `X-Robots-Tag: noindex` through Netlify headers; verify those
headers on the deployed site. Netlify deploy-preview and branch-deploy builds set noindex metadata
and response headers without changing production canonicals.

Social images are generated from the existing conceptual artwork and portrait with
`node scripts/generate-social-images.mjs`; outputs are in `public/resources/img/social/`.
Review the CV documents and previews for personal information before publishing.

For Google Search Console, add the production URL-prefix property and follow Google's ownership
verification instructions. For Bing Webmaster Tools, add the same production site and follow
Bing's verification instructions. Alternatively set `GOOGLE_SITE_VERIFICATION` and
`BING_SITE_VERIFICATION` to the respective provider's verification token values in Netlify and
redeploy. Then verify ownership in each provider and submit the production `/sitemap.xml` URL.
These settings do not install analytics or establish that a site has been indexed.

The style-guide demo links its title back to its own page. Its former link targeted a nonexistent
`index.html`; `style-guide.html` is the demo's only page and its project entrypoint.
