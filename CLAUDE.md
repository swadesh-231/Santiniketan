# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

A static to-do app in plain HTML, CSS and JavaScript. There is no package manager, build step, linter or test suite.

```sh
open index.html   # run it; works directly over file://
```

`localStorage` is scoped per origin, so todos saved over `file://` do not appear if the app is served over `http://localhost`.

## Architecture

**State and DOM** (`script.js`): the `todos` array is the source of truth, but there is no re-render function. The list is built once on load, then each handler patches the DOM directly. A new mutation has to update `todos`, the DOM, call `save()`, and call `updateStatus()` (tally and empty state) if the item count or any `done` flag changes. Handlers created in `createItem` close over their `todo` object and delete filters by reference, so replacing items with copies breaks toggle and delete.

**Persistence**: stored under the `crayon-todos` key as `{ text, done, color }`. `load()` only validates `text`, so any new field must tolerate older saved items that lack it.

**Template contract**: `createItem` clones `<template id="item">` from `index.html` and relies on its `input`, `.delete` and `.text > span`. The tick is shown by CSS (`.check input:checked + svg`), so the checkbox must stay immediately before the SVG.

**Item colours**: items cycle through three colours. The count `3` appears twice in `script.js` and pairs with the `li[data-color]` rules in `style.css` (0 is the default, `--blue`).

**Crayon look**: the `#crayon` SVG filter is defined inline in `index.html` and applied from `style.css` with `filter: url(#crayon)`. On the input field and add button, borders and fills are drawn on `::before` and only that layer is filtered, which keeps the text sharp; follow the same pattern for new boxed elements.

The strikethrough on completed items (`.done .text > span`) is a data-URI SVG with its own copy of the grain filter and a hardcoded `%23d6332a` (same as `--red`). Changes to the texture or to `--red` need to be repeated there.

The speckle on the desk and sheet is the `--tooth` tile, separate from the `#crayon` grain. The `main` background also repeats `--paper` as a hardcoded `rgb(253 252 247 / 0.72)` wash over that tile, so changes to `--paper` need to be repeated there.
