# Oktorino Portfolio

Personal portfolio of Oktorino Bagas Aji Sudarno, Software Developer. Live at https://oktorino.vercel.app.

Built with React 18, Vite and Tailwind CSS. Single page, no router.

```bash
npm install
npm run dev      # local development
npm run lint
npm run build    # production build in dist/
```

## Updating content

- Text, projects, skills and links: `src/data/content.js`
- CV files: replace the PDFs in `public/cv/` and keep the file names
- Colors and fonts: `tailwind.config.js` and `src/index.css`
- Search and social metadata: `index.html` (the preview image is `public/og.png`)
