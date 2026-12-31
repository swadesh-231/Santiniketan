# Ranga Path

A one-page site for slow travel in Santiniketan and Bolpur, West Bengal, built with plain HTML, CSS and JavaScript. "Ranga Path" (রাঙা পথ, red road) is a provisional name.

## Run it

```sh
open index.html
```

There is no build step or package manager. Fonts (Cormorant Garamond, Inter and Noto Serif Bengali) load from Google Fonts, so offline you will see fallback fonts.

## Files

| Path | Contents |
| --- | --- |
| `index.html` | All page content, including the photo credits |
| `style.css` | Design tokens, layout and breakpoints |
| `script.js` | Header state, mobile menu and scroll reveal |
| `images/` | WebP photos in two or three widths each |

To publish, upload these four to any static host.

## Before publishing

- [ ] Choose the name. Search `index.html` for `Ranga Path` and `রাঙা পথ`: they appear in the page title, header and footer.
- [ ] Replace `[Phone number]`, `[Email address]` and `[Street address]`, using `tel:` and `mailto:` links.
- [ ] Check market days, museum closing days and travel times. These change.
- [ ] Decide whether you have permission to use photos of identifiable people to promote a business. The photo licences cover copyright only.

## Making changes

**Colours and fonts** are variables in `:root` at the top of `style.css`. The browser theme colour and favicon in `index.html` repeat the green and terracotta, so update those too.

**Photos** are named `name-width.webp`. To make one:

```sh
cwebp -q 74 -resize 1600 0 photo.jpg -o images/name-1600.webp
```

`cwebp` ignores camera rotation, so rotate the source first if needed. When you swap a photo, update its `src`, `srcset`, `width`, `height`, `alt`, caption and credit.

**Gallery** rows size themselves from `--r`, the image's width divided by its height. Give landscape figures the `is-wide` class so they span the full width on phones.

**Scroll reveal** applies to any element with `data-reveal`, or `data-reveal="image"` for a figure.

**Mobile menu** switches at `820px` in `style.css` and `821px` in `script.js`. Change both together.

## Photo credits

The photographs come from [Wikimedia Commons](https://commons.wikimedia.org) under CC BY 3.0 or CC BY-SA 4.0. Each author, source and licence is listed under "Photography credits" in the page footer. Keep that list on any copy of the site, and add to it when you add a photo.
