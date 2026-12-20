# Art Therapy, One Rung at a Time

A small, minimalist resource page for readers new to art therapy. It offers a four-rung reading ladder that begins with a graphic guide and builds toward addiction and trauma work. Four shelves branch off the ladder (addiction recovery, reference handbooks, theory, and making art yourself), and a route map at the top says when to pick each one up. The page is laid out as a comic page, with the ladder as a set of panels of different sizes.

## Read it

Live site: https://fourier18.github.io/art-therapy-starter/

The page has a theme picker (Light, Dark, Forest Green, Azure Night, Desert Sunset, Arctic Dawn, Plum Midnight). Your choice is remembered in your browser.

## Restore the earlier design

Earlier designs are kept as branches: `v1-reading-ladder` (single-column six-rung ladder) and `v2-comic-panels` (first comic-panel version with the six-rung ladder).

## Add a resource

The four ladder rungs live in `_data/ladder.yml`; each shelf lives in `_data/resources.yml`, where its `when` line feeds the route map. Add an item under any shelf with a `title`, `by`, `note` and `url`, commit, and the site rebuilds on its own. Book links should point to US-based sellers or publisher pages.

## Run it locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/art-therapy-starter/
