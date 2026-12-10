# Threads of Africa

A small static website about five African textile traditions: Kente, Adire, Bogolan, Kuba cloth and wax print. You can browse the fabrics, read how each one is made and what it means, test yourself with a quiz, and design a repeating pattern of your own.

<!-- TODO: add a screenshot, e.g. ![Threads of Africa home page](docs/screenshot.png) -->

<!-- TODO: add the live link once GitHub Pages is enabled -->

## What is on the site

- **Home**: an introduction and three featured fabrics.
- **Gallery**: all five fabrics, with a search box and filters for look, colour and region.
- **Fabric profiles**: how each fabric is made, what it means and where it comes from, with links to the sources used, plus a row of similar fabrics.
- **Quiz**: "Name that pattern", five picture questions with instant feedback and a final score.
- **Pattern Studio**: choose a design (stripes, diamonds, circles or squares), pick a colour palette, change the size of the repeat, and download the result as a PNG.

## Built with

- HTML, CSS and plain JavaScript, with no build step
- [Bootstrap 5.3.3](https://getbootstrap.com/) and [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/), loaded from a CDN

## How to run it

1. Download or clone the repository:
   ```
   git clone https://github.com/Defou125/Threads-of-Africa.git
   ```
2. Open `index.html` in a web browser.

There is nothing to install. You need an internet connection, because Bootstrap and its icons load from a CDN.

## Project structure

```
index.html      Home page
gallery.html    Gallery with search and filters
profile.html    Fabric profile (chosen with ?fabric=kente, adire, bogolan, kuba or waxprint)
quiz.html       Quiz
studio.html     Pattern Studio
css/style.css   Styles
js/data.js      Fabric data and sources
js/             Page scripts (main, gallery, profile, quiz, studio)
images/         Fabric photographs
```

## How it works

`js/data.js` holds all the fabric facts: names, places, descriptions, images and sources. The Home, Gallery, profile and Quiz pages load it and fill their own content from it. `profile.html` reads `?fabric=` from the web address to choose which fabric to show. The Pattern Studio does not use it; its designs and palettes are set in `js/studio.js`.

## Sources

The text about each fabric is paraphrased from museum, fashion-history and WIPO pages. The sources for each fabric are listed in `js/data.js` and shown on its profile page.

## Licence and credits

- **Code and writing:** MIT licence, see [`LICENSE`](LICENSE).
- **Fabric photographs:** these are **not** covered by the MIT licence. They come from Wikimedia Commons and keep their own Creative Commons licences (CC BY and CC BY-SA). [`CREDITS.md`](CREDITS.md) gives the author, source and licence of each photo.

## Known limitations

- Three colour-contrast issues (including the breadcrumb and the Reset button in the Pattern Studio).
- In the quiz, keyboard focus is lost after answering a question.
- The design and palette buttons in the Pattern Studio do not announce their selected state to screen readers.
- The pattern preview canvas is not marked as an image for screen readers.
- An unknown `?fabric=` value on the profile page quietly shows Kente instead of an error.
- The quiz always has five questions.
- Nothing is saved between visits; downloading is the only way to keep a pattern.
- The Pattern Studio has five fixed palettes and is not linked to the colours of the fabrics.
- The images total about 2.5 MB and are not yet compressed.
- The social media links in the footer go to each platform's home page, as Threads of Africa has no accounts yet.
- There are no automated tests.
