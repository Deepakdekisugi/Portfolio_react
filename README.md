# Deepak Kumar · Software Engineer

![Deepak Kumar at his laptop](public/social.jpg)

A portfolio for a Java backend engineer in Bangalore, India. The homepage leads into three illustrated case studies and a filterable index of 11 projects. It includes an experience timeline, six illustrated hackathon wins, five certification topics, an interactive skills section, a résumé download and direct contact links.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm start
```

Open [localhost on port 3000](http://localhost:3000). The React 18 application runs on Vite. Fonts and illustrations are served locally.

## Build and test

```sh
npm run build
npx playwright install chromium firefox webkit
npm test
```

The Playwright suite starts a local preview of the production build. It covers desktop Chromium, mobile WebKit and tablet Firefox, including keyboard navigation, the project reader, filters, contact controls, downloadable résumé and responsive layout.

Use `npm run preview` to browse the built site. Deploy the contents of `build/` on a static host. The supplied Vercel configuration serves `/work`, `/about`, `/achievements` and `/skills` through the app. Configure equivalent rewrites to `index.html` on other hosts if you use those paths.

## Editing

- [Project data](src/data/projects.js) contains titles, stories, technology lists, source links and live demos. An image adds a project to the featured gallery.
- [Intro and navigation](src/App.jsx) include the heading, local clock and technologies.
- [Experience and skills](src/components/Profile.jsx) contain the timeline, education and skill groups.
- [Achievements](src/components/Achievements.jsx) contains the results and practical notes for each certification topic. Each win opens a commemorative ticket. Visitors can swipe or use the left and right arrows to browse. Up and down arrows switch certification notes.
- [Contact](src/components/Contact.jsx) contains social links, email and the download control. Keep the fallback contact and structured data in [index.html](index.html) in sync.
- [Styling](src/index.css) contains the color palette, typography, layout and reduced motion behavior.
- [Public assets](public/) include the downloadable résumé, favicon, social preview and [illustrations](ARTWORK.md).

No contact form server or API keys are needed.
