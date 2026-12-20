# Art Therapy, a Reading Reference

A reference page of books and articles on art therapy. A core list of four books runs from a graphic-novel overview to clinical literature on addiction and trauma, shown as a ladder motif. Three shelves of free or lower-priced reading follow (addiction recovery, theory, and making art yourself), then a suggested-reading list of higher-priced books and a dropdown of related titles held by Petoskey District Library. Everything is presented as a reference, with no prescribed reading order. The page is laid out as a comic page, with the core list as panels of different sizes.

## Read it

Live site: https://fourier18.github.io/art-therapy-starter/

The page has a theme picker (Light, Dark, Forest Green, Azure Night, Desert Sunset, Arctic Dawn, Plum Midnight). Your choice is remembered in your browser.

## Restore the earlier design

Earlier designs are kept as branches: `v1-reading-ladder` (single-column six-rung ladder) and `v2-comic-panels` (first comic-panel version with the six-rung ladder).

## Add a resource

The four ladder rungs live in `_data/ladder.yml`; each shelf lives in `_data/resources.yml`. Add an item under any shelf with a `title`, `by`, `note` and `url`, commit, and the site rebuilds on its own. Book links should point to US-based sellers or publisher pages. Books priced above $30 new link to a Goodreads entry on the title, plus a "Borrow from a library" link: a MeLCat (Michigan eLibrary Catalog) search that a Michigan library card holder, for example through Petoskey District Library, can use to request the book. Set the search words in the item's `mel` field. Books above $30 sit in a "Suggested reading, with institutional access" list (`_data/bibliography.yml`) with Goodreads, MeLCat, eBay and AbeBooks used-copy search links; the MeLCat link is only kept where the book was found there. `_data/petoskey.yml` feeds the "Available at Petoskey District Library" dropdown, with one catalog record ID per title.

## Run it locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/art-therapy-starter/
