# Min Pyae Hein | Developer Portfolio

A responsive developer portfolio built with HTML, CSS, and JavaScript. It showcases selected projects, experience, skills, education, and certifications, with theme switching and a live GitHub repository feed.

**Live site:** [View the portfolio](https://minpyaehein.github.io/min-pyae-hein-portfolio/)

## Features

- Responsive layouts for desktop, tablet, and mobile
- Light and dark themes with a saved preference
- Filterable projects with source repository links
- Experience, technical skills, education, and certifications
- Recent public repositories fetched from the GitHub API
- Keyboard-accessible navigation and controls

## Run locally

Clone the repository and open `index.html` in your browser.

```sh
git clone https://github.com/minpyaehein/min-pyae-hein-portfolio.git
cd min-pyae-hein-portfolio
```

For a local web address, start a server with Python.

```sh
python -m http.server 3000
```

Then open http://localhost:3000.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Portfolio content and page structure |
| `styles.css` | Responsive layout and theme styles |
| `app.js` | Theme controls, navigation, project filters, and repository feed |
| `assets/` | Profile photo and site icon |

## Update the content

Edit `index.html` to update the introduction, projects, experience, skills, and credentials. Theme colors and layout rules are in `styles.css`. Selected project links remain available if the GitHub API is unavailable.

## Deployment

The static site is published with GitHub Pages from the `main` branch.

## Profiles

- [GitHub](https://github.com/minpyaehein)
- [LinkedIn](https://www.linkedin.com/in/min-pyae-hein-a4b3263a0/)
