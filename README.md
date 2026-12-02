<h1 align="center">Hi 👋, I'm Jerry Nawerth</h1>
<h3 align="center">Student at CodeCademy.com🌟.</h3>

<br>

<p align="right"> <h3>Profile Views :-</h3> <img src="https://komarev.com/ghpvc/?username=jsnawerth&label=Profile%20views&color=0e75b6&style=flat"
    alt="jsnawerth" /> 
  </p>

<br>

<p><img align="right" src='./public/resources/profile/animation.gif' alt="jsnawerth" /></p>

- 🌱 I’m currently learning Full-Stack Development and other programming languages

- 📫 How to reach me **jnawerth.libertagia@gmail.com**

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

This portfolio uses Next.js App Router, TypeScript, Tailwind CSS, and next-intl. Install
dependencies with `npm install`, then start the development server with `npm run dev`. Before
publishing, run `npm run lint`, `npm run typecheck`, and `npm run build`.

The portfolio is available in English, Italian, and Spanish under `/en`, `/it`, and `/es`.
Theme selection supports light, dark, and system preferences. Localized UI copy lives in
`src/messages/`; keep the three dictionaries in sync when changing shared interface text.

On Netlify, use the repository root as the base directory and `npm run build` as the build
command. Leave the publish directory unset so Netlify can use its Next.js runtime. Netlify's
`URL` environment variable supplies the canonical origin at build time. Set `NEXT_PUBLIC_SITE_URL`
to override it when needed, especially for custom domains or local production checks.

### Repository structure

- `src/app/[locale]/` contains localized pages, metadata, and Open Graph images.
- `src/app/globals.css` and `src/app/site.css` define the global reset and visual system.
- `src/components/` contains shared navigation, project, contact, and motion components.
- `src/data/` contains typed project and site configuration.
- `src/i18n/` configures locale routing and message loading.
- `src/messages/` contains the matching English, Italian, and Spanish dictionaries.
- `public/resources/` contains portfolio preview images and public profile assets.
- `public/demos/` contains six standalone HTML/CSS/JavaScript projects. Their original
  directories and asset paths are preserved, and demo URLs do not receive locale prefixes.

### Updating portfolio content

To add or edit a project, update `src/data/projects.ts`, add its translated case-study copy to the
`projects.items` section in all three message dictionaries, and place any portfolio preview image
in `public/resources/img/`. Keep standalone demo files and their relative assets inside
`public/demos/`; do not convert them into Next.js pages. The localized project detail route and
reusable card render the centralized project data.

The contact form retains its existing FormSubmit endpoint. It redirects to a localized success
page after submission; checkout in the ecommerce demo remains a client-side simulation. No CV
download is shown until a CV file is provided.

The style-guide demo links its title back to its own page. Its former link targeted a nonexistent
`index.html`; `style-guide.html` is the demo's only page and its project entrypoint.
