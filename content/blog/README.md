# Adding a blog post

You do not need to write code. A post is a text file in this folder. The file name is the web address, in lowercase with hyphens, for example `rainy-season-driving.md`.

Copy one of the published stories when a new one is ready. A new file should stay `status: draft` until the words and photos are final. Do not publish a draft.

## 1. Copy a file

Copy any `.md` file in this folder (not this README). Rename the copy. The name and the `slug` line must match.

## 2. Fill in the header

The header is the block between the two `---` lines at the top.

| Line | What to write |
|---|---|
| `title` | The headline. |
| `slug` | The same words as the file name, without `.md`. |
| `summary` | One sentence, 150 characters or fewer. This is the preview on the blog page and on WhatsApp. |
| `topic` | One of: `Guides`, `Customer stories`, `Company news`, `Community`. |
| `date` | The day it should appear, written `2026-11-05`. Newer dates show first. |
| `author` | Optional. Leave the line out if there is no named author. |
| `cover` | Optional. See images below. Leave the line out until a photo is ready. The page will show a branded cover instead. |
| `coverAlt` | Required if you set `cover`. One sentence that says what is in the photo. Do not start with "image of". |
| `product` | Optional. Use only `private-motor`, `motorcycle`, `life-insurance`, or `fire-loss-of-profit`. |
| `featured` | Optional. Write `featured: true` to make it the wide story at the top of the blog. The newest featured post is the one that shows. |
| `status` | `draft` while you are writing. `published` when it should go on the public site. |
| `takeaways` | Optional, for guides. Two to four short lines. They appear in a "Key takeaways" box. |

Example:

```
---
title: Rainy season driving
slug: rainy-season-driving
summary: Draft: one sentence about this guide will be written here.
topic: Guides
date: 2026-11-12
product: private-motor
status: draft
takeaways:
  - First short point.
  - Second short point.
---
```

## 3. Write the article under the header

Leave a blank line after the header. You can use:

- A normal paragraph.
- `## ` at the start of a line for a section heading.
- `### ` for a smaller heading.
- `- ` for a list item.
- `> ` for a pull quote.
- A link written as `[the words](/contact)` for a page on this site.
- A photo:

```
![What the photo shows](/blog/rainy-season-800.webp)
Caption: A short caption under the photo.
```

A wide photo spans the column. For a tall photo, such as a trophy, add `Frame: portrait` on the next line. It stays centred and narrower, so it does not fill the whole page. Add `Frame: beside` when the photo should sit to the right of the paragraphs that follow it. On a phone that photo stacks above those paragraphs.

## 4. Add the photos

Put photos in `public/blog/` (the public folder at the top of the project, not this folder).

Use WebP. Make three widths of the same photo and name them with the size:

- `rainy-season-400.webp` (400 pixels wide)
- `rainy-season-800.webp` (800 pixels wide)
- `rainy-season-1200.webp` (1200 pixels wide)

In the header, set `cover` to `/blog/rainy-season.webp` without a size. The site picks the right file for the screen.

A photo that is 1200 by 750 pixels works well. Cards crop it to a wide 16:10 frame. The article page crops it to 16:9. Keep the important part of the photo near the middle.

`coverAlt` is required whenever `cover` is set. Say what a person would see, for example "A shopkeeper pulling down a shutter at dusk." If you have no photo yet, leave both `cover` and `coverAlt` out.

## 5. Publish

Change `status: draft` to `status: published` and save.

- A draft shows on the local preview site, and on the public site only if the address ends with `?preview=1`. It is marked "Draft".
- A published post appears in the blog list, in related posts, and for search engines.
- A draft address on the public site shows the "page not found" page.

Reading time is counted for you, at about 200 words a minute.
