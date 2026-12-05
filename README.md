# nktoan.github.io

Personal website of Toan Nguyen, built on [academic-homepage](https://github.com/luost26/academic-homepage) (same base as [linhlpv.github.io](https://linhlpv.github.io/)), with:

- light/dark mode (follows the system setting until the visitor clicks the toggle; the choice is remembered),
- a visitor map (ClustrMaps) in the footer,
- a blog, **My Latent Space**, at `/blog/` with tags, table of contents, KaTeX math, code highlighting and an RSS feed at `/feed.xml`,
- a photo page, **Memories**, at `/memories/`.

## Where things live

| What | File |
| --- | --- |
| Name, bio, links, experience, education, service | `_data/profile.yml` |
| Homepage switches, blog title, visitor map, analytics, giscus | `_data/display.yml` |
| Navbar items | `_data/navigation.yml` |
| Co-author links, bold own name | `_data/authors.yml` |
| News items | `_news/*.md` |
| Publications (`selected: true` shows on the homepage) | `_publications/*.md` |
| Blog posts | `_posts/YYYY-MM-DD-slug.md` |
| Unpublished drafts and a post template | `_drafts/` |
| Photos on the Memories page | `_data/memories.yml` + `assets/images/memories/` |
| Fonts (self-hosted) | `assets/fonts/`, `assets/css/fonts.css` |
| Colours (light and dark) | top of `assets/css/global.css` |

## Video thumbnails for papers

A paper can show a short looping video instead of a still image. Add `cover_video` next to `cover` in its file in `_publications/`; the image is kept as the poster shown before the video loads and for visitors who prefer reduced motion:

```yaml
cover: /assets/images/covers/fogo.jpg
cover_video: /assets/videos/covers/fogo.mp4
```

Keep clips short, silent and small (10-20 s, about 1-2 MB). Lower -crf means sharper and bigger; 16-20 keeps text crisp. To cut one from a longer video with ffmpeg (start at 56 s, take 28 s, play 1.4x faster):

```bash
ffmpeg -ss 56 -t 28 -i input.mp4 -an -vf "setpts=PTS/1.4,scale=1440:-2:flags=lanczos,fps=30" -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart assets/videos/covers/name.mp4
```

## Writing a blog post

1. Copy `_drafts/post-template.md` to `_posts/2026-12-01-my-post.md`.
2. Edit the front matter (`title`, `description`, `tags`) and write in Markdown.
   Math: `$...$` inline, `$$...$$` on its own lines for display.
3. Put images in `assets/images/blog/` and reference them as `/assets/images/blog/name.png`.
4. Commit and push to `main`. The post appears at `/blog/2026/my-post/`.

## Adding a photo to Memories

1. Put the photo in `assets/images/memories/` (a long side of about 1600px keeps the page fast).
2. Add an entry at the top of `_data/memories.yml` with `image`, and optionally `caption`, `place`, `date` (e.g. `2026-09`) and `album`.
   Filter buttons appear once there are two or more albums.

## Visitor map

1. Sign up at <https://clustrmaps.com/> and add `https://nktoan.github.io`.
2. Pick the map widget and copy the value after `d=` in the widget code.
3. Paste it into `visitor_map.clustrmaps_id` in `_data/display.yml`.

The ClustrMaps dashboard then shows the countries and cities of visitors.

## Deployment

`.github/workflows/deploy.yml` builds the site on every push. Pushes to `main` are deployed to the `gh-pages` branch, which GitHub Pages serves (Settings → Pages → Deploy from a branch → `gh-pages`). Other branches are only built, and the result is uploaded as a workflow artifact called `site` for previewing.

## Running locally

```bash
bundle install
bundle exec jekyll serve --drafts
```

Project pages such as `nktoan.github.io/h-Edit-cvpr25/` live in their own repositories and are not affected by this one.
