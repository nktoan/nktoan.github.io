---
# Copy this file to _posts/YYYY-MM-DD-short-slug.md to publish it.
# Files in _drafts/ are NOT published (preview them locally with `bundle exec jekyll serve --drafts`).
title: "Title of the post"
description: One-sentence summary shown in the post list and in link previews.
tags: [continual-learning, notes]
# thumbnail: /assets/images/blog/my-figure.png   # optional, shown in the post list
# toc: false        # hide the table of contents for short posts
# comments: false   # hide giscus comments for this post
# hidden: true      # publish but keep it out of the blog list
---

Opening paragraph.

## A section

Inline math like $p_\theta(x_{t-1} \mid x_t)$ and display math:

$$
\mathcal{L}(\theta) = \mathbb{E}_{t, x_0, \epsilon}\left[\lVert \epsilon - \epsilon_\theta(x_t, t) \rVert^2\right]
$$

> A quote or a key takeaway.

```python
import torch
x = torch.randn(4, 3)
```

![A figure](/assets/images/blog/my-figure.png)
