# Min Pyae Hein | Developer Portfolio

A responsive portfolio showcasing selected software projects, technical skills, work experience, education, and certifications.

**Live site:** [View the portfolio](https://minpyaehein.github.io/min-pyae-hein-portfolio/)

## Features

- Responsive layout for desktop, tablet, and mobile
- Light and dark themes with a saved preference
- Selected projects with category filters and links to source repositories
- Work experience, technical skills, education, and certifications
- Recent public repositories fetched from the GitHub API
- Keyboard accessible navigation and controls

## Run locally

Clone the repository and open `index.html` in your browser.

```sh
git clone https://github.com/minpyaehein/min-pyae-hein-portfolio.git
cd min-pyae-hein-portfolio
```

For a local web address, you can also start a server with Python.

```sh
python -m http.server 3000
```

Then open `http://localhost:3000`.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Portfolio content and page structure |
| `styles.css` | Responsive layout and theme styles |
| `app.js` | Theme controls, navigation, project filters, and repository feed |
| `assets/` | Profile photo and site icon |

## Update the content

Edit `index.html` to update the introduction, projects, experience, skills, and credentials. Theme colors and layout rules are in `styles.css`.

The repository feed uses the public GitHub API. If the API is unavailable, the selected project links remain available.

## Deployment

The site is published with GitHub Pages from the `main` branch. The static files are served directly.

## Profiles

- [GitHub](https://github.com/minpyaehein)
- [LinkedIn](https://www.linkedin.com/in/min-pyae-hein-a4b3263a0/)
