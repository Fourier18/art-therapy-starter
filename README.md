# Art Therapy, One Rung at a Time

A small, minimalist resource page for beginners learning the basics of art therapy. It offers a six-rung reading ladder that begins with a graphic guide and builds toward specialized texts, and book lists on addiction recovery and treatment centers, theory and practice.

## Read it

Live site: https://fourier18.github.io/art-therapy-starter/

The page has a theme picker (Light, Dark, Forest Green, Azure Night, Desert Sunset, Arctic Dawn, Plum Midnight). Your choice is remembered in your browser.

## Add a resource

The six ladder rungs live in `_data/ladder.yml`; every other book and article list lives in `_data/resources.yml`. Add an item under any group in `resources.yml` with a `title`, `by`, `note` and `url`, commit, and the site rebuilds on its own. Book links should point to US-based sellers or publisher pages.

## Run it locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/art-therapy-starter/
