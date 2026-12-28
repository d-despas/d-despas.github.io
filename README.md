# despas.com

Source code of [www.despas.com](https://www.despas.com), Damien Despas's personal website.

Built as a single-page application with React 19, TypeScript, Vite and Bootstrap,
routed with react-router. All content is served as static JSON files (`public/data/`)
— no backend.

The CV is online at [www.despas.com/curriculum-vitae](https://www.despas.com/curriculum-vitae).

## Development

```sh
npm install
npm run dev       # dev server with hot reload
npm run build     # type-check then production build in dist/
npm run lint      # ESLint
npm run preview   # serve the production build locally
```

## Deployment

Hosted on GitHub Pages: the `master` branch holds the sources, and a GitHub Actions
workflow builds the site and publishes the result on every push.

## Structure

```
public/data/     JSON data files consumed by the pages
src/             React application (components, pages)
src/cv/          Curriculum vitae page
```
