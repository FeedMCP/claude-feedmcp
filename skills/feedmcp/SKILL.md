---
name: feedmcp
description: Query live public social media posts, comments, video transcripts, creator quotes (Xingtu/Pugongying), TikTok Shop reviews, and 4 ad libraries (Meta, Google, LinkedIn, TikTok EU) across 21 platforms via FeedMCP.
---

# FeedMCP Social & Ad Intelligence Skill

Use FeedMCP's 4 compact MCP tools (`find`, `describe`, `call`, `account`) to research live public social data safely and cost-effectively.

## Workflow

1. **Discover for free (`find`)**: Call `find` with a natural-language query (e.g. `"youtube transcript"`, `"meta ads search"`, `"xiaohongshu comments"`). Returns matching endpoints and exact USD prices.
2. **Inspect schema for free (`describe`)**: Call `describe` on the chosen endpoint ID to verify exact parameter names and defaults.
3. **Budget-guarded execution (`call`)**: Call `call` with `max_price` set as a hard ceiling. Failed calls cost `$0`. Always start with 1 page and ask before paginating deeply.
4. **Check balance (`account`)**: Check remaining balance and spend anytime for free.

## Best Practices

- Never scrape or fabricate numbers; quote returned IDs, URLs, and counts directly.
- For Chinese KOL audits, combine Douyin Xingtu (`/v1/douyin/xingtu/*`) or Xiaohongshu Pugongying (`/v1/xiaohongshu/pgy/*`).
- For competitor ad research, sweep Meta, Google, LinkedIn, and TikTok EU ad libraries under one key.
