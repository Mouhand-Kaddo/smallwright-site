---
name: Smallwright
description: The app's own chat, asked by the visitor.
colors:
  ground: "#1a1b26"
  panel: "#24283b"
  raised: "#343b58"
  text: "#c0caf5"
  dim: "#8a93be"
  bright: "#dfe5ff"
  prompt: "#7aa2f7"
  done: "#9ece6a"
  waiting: "#e0af68"
typography:
  display:
    fontFamily: "Cascadia Mono, monospace"
    fontSize: "clamp(2.125rem, 9.4vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.1
  answer:
    fontFamily: "Cascadia Mono, monospace"
    fontSize: "clamp(1.625rem, 4.4vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.2
  question:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(1.125rem, 2.2vw, 1.375rem)"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  line:
    fontFamily: "Cascadia Mono, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  row: "8px"
  key: "10px"
  panel: "14px"
  screen: "clamp(12px, 3vw, 20px)"
---

# Design System: Smallwright

## Overview

The site looks like the app, so a visitor who installs it is already at home.
The page is one chat: the visitor's questions are the section headings, in
bubbles at the end edge, and the answers are plain text with no box around them.
The colours, typefaces and corners come from the app's `Theme.kt`. When the app
changes, change them here too.

It replaces the pocket calculator look (green display, raised keys, silver
sticker), which the owner did not want in the app.

## Colours

Each hue has one meaning, as in the app.

- **Prompt blue** (prompt): the `>`, the block cursor and the one next step, Download.
- **Green dot** (done): finished, or on the phone.
- **Amber dot** (waiting): waits for the person, leaves the phone, or alpha.
- **Bright** for headings and names, **text** for sentences, **dim** for what can be skipped.
- **Ground** is the whole page. **Panel** holds only a question, the download bar or a row under the pointer.

Links are underlined text, not blue.

## Type

Two families, self-hosted from `src/assets/fonts` with their licences and cut to
Latin. **Cascadia Mono** for the headline, the first line of each answer, names,
build steps, lists and buttons. **Archivo** for questions and sentences. Sentence
case everywhere. Prose stays under 62 characters a line.

## Layout

One column, at most 72rem wide, with 20px gutters (32px from 640px). Sections
are parted by space alone, 112px or 160px: no rules, no section backgrounds, no
cards. The first screen holds the headline, an example of one build, the four
questions and the download bar.

## Parts

- **Question** (`Said.astro`, `.said`): the section's `h2`, in a panel bubble with a tight bottom end corner.
- **Answer** (`.answer`): the answer in one line, then the detail.
- **Example build**: the steps of a run, each with its dot. The bar of 18 blocks fills once, block by block, on load.
- **Download bar** (`.bar`): the app's message box with Download in place of Send. The whole bar is one link. It stays at the bottom of the window and comes to rest above the footer.
- **Question links** (`.ask`): a `>` and the question, on a panel under the pointer.
- **Screens**: real phone screenshots and recordings only, with corners of 12px on a phone to 20px on wide screens.

## Motion

The blocks filling and the cursor's blink. Both stop when the visitor asks for
less motion, and everything can be read without them.
