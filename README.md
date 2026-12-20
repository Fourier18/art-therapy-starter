# Art Therapy, One Rung at a Time

A small, minimalist resource page for beginners learning the basics of art therapy. It offers a six-rung reading ladder that begins with a graphic guide and builds toward specialized texts (with a progress tracker that remembers which rungs you have added to your palette, with a paint color for each), side paths for readers of fiction, and collected books, videos, podcasts and trustworthy websites, plus a short glossary.

## Read it

Live site: https://fourier18.github.io/art-therapy-starter/

The page has a theme picker (Light, Dark, Forest Green, Azure Night, Desert Sunset, Arctic Dawn, Plum Midnight). Your choice is remembered in your browser.

## Add a resource

All entries live in `_data/resources.yml`. Add an item under any group with a `title`, `by`, `note` and `url`, commit, and the site rebuilds on its own.

## Run it locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/art-therapy-starter/
