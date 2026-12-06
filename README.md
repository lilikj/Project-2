# Project 2 · Jingyuan Zheng Portfolio

I built this three-page portfolio with the Bootstrap 6 files supplied for Lab 6, plus HTML, CSS, and JavaScript modules. It has no build step or backend.

To run my site, I start a local server from this folder with `python3 -m http.server 8000` and open `http://localhost:8000`. The JavaScript modules need an HTTP origin; opening an HTML file directly with `file://` may block them.

## What I built

- I render eight work entries from `js/data.js`: my three Project 1 pieces, the About Me page, Classic Beef Lasagna page, Following Routines video, Digital Portfolio Gallery, and Project 1 Portfolio.
- I added search, category filters, a live result count, and a no-results message. The featured carousel shows my three Project 1 works.
- I let visitors save projects for the current browser tab and switch between light and dark themes while they browse.
- On the detail page, I load a project from its URL and show its overview, metadata, FAQ, and Read more / Show less control.
- On the contact page, I validate the form, count message characters, and show a local confirmation. The form does not send or store messages.
- I made the layout adapt to mobile and desktop, with visible keyboard focus and reduced-motion support.

## Theme and assets

I carried Project 1's warm paper background, terracotta accent, and Georgia display type into this portfolio. I copied Bootstrap CSS and JavaScript from `labs/lab6/lab-6 resources/`.

## Image sources

I keep the media used by the site in `images/site/` and the original files in `images/source/`.

| Media in this site | Source file |
| --- | --- |
| `images/site/soul-power-poster.jpg` | `../project1/assets/soul-power-poster.jpg` |
| `images/site/swiftie-hub-portfolio.png` | `../project1/assets/swiftie-hub-portfolio.png` |
| `images/site/spoon-render.jpg` | `images/source/Soup_Spoon.jpg` |
| `images/site/about-me-page.png` | `images/source/ScreenShot_2026-12-05_230146_003@2x.png` |
| `images/site/beef-lasagna-page.png` | `images/source/ScreenShot_2026-12-05_230122_407@2x.png` |
| `images/site/following-routines-cover.png` | `images/source/ScreenShot_2026-12-07_005036_355@2x.png` (video cover) |
| `images/site/following-routines.mp4` | MP4 video supplied for the Following Routines project. |
| `images/site/portfolio-gallery.png` | `images/source/ScreenShot_2026-12-05_230202_976@2x.png` |
| `images/site/project-one-portfolio.png` | `images/source/ScreenShot_2026-12-05_230244_501@2x.png` |
| `images/site/work-placeholder.svg` | My local SVG used as the site favicon. |

All portfolio media loads from these local project files; I do not load remote media URLs.

## AI use

I used AI assistance with the website structure and interactive code. I chose the portfolio theme, supplied the work images, and completed the Figma design.

## Figma design

I completed the Figma design separately. This folder contains my website source files and local assets.
