# claude-feedmcp — Official FeedMCP Plugin for Claude Code

> Connect Claude Code & Claude Desktop to **190+ read-only social media, video transcript, creator marketing & 4-platform ad library endpoints** across 21 global and Chinese platforms using FeedMCP's 4-tool OAuth 2.1 MCP server (`https://api.feedmcp.com/mcp`).

[![Website](https://img.shields.io/badge/Docs-feedmcp.com-2563eb)](https://feedmcp.com/mcp/?utm_source=claude_plugin)
[![MCP](https://img.shields.io/badge/MCP-OAuth%202.1-111827)](https://github.com/FeedMCP/social-media-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## Install in Claude Code (30 Seconds)

```bash
# Option 1: Install as a Claude Code plugin marketplace
/plugin marketplace add FeedMCP/claude-feedmcp
/plugin install feedmcp@feedmcp-marketplace

# Option 2: Add the hosted OAuth 2.1 remote MCP server directly
claude mcp add --transport http feedmcp https://api.feedmcp.com/mcp
```

First time you run a tool, Claude opens OAuth 2.1 login — new accounts receive **$0.10 free starter credit (no credit card required)**. Failed calls are always **$0**.

## What's Included

- **`.mcp.json`** — Hosted Streamable HTTP remote MCP (`https://api.feedmcp.com/mcp`, OAuth 2.1 + PKCE, zero local scraping or cookies).
- **`.claude-plugin/plugin.json` & `marketplace.json`** — Native Claude Code plugin & marketplace manifests.
- **`skills/feedmcp/SKILL.md`** — Cost-aware research workflow (`find` -> `describe` -> `call` with `max_price` guardrails).
- **`commands/social-research.md`** — `/social-research <topic>` slash command for multi-platform listening & competitor ad sweeps.

## 21 Platforms Covered

- **Global & Ad Libraries**: YouTube (comments + quota-free transcripts), X (Twitter), Instagram (Reels + transcripts), TikTok (+ TikTok Shop & EU Ads), Reddit, LinkedIn (+ Ad Library), Threads, Facebook, Pinterest, Telegram, **Meta Ad Library**, **Google Ads Transparency**.
- **Chinese Social & KOL**: Xiaohongshu (RedNote + Pugongying KOL), Douyin (+ Xingtu rates & Ocean Engine Index), WeChat Official Accounts (+ read/like stats), WeChat Channels, WeChat Index, Bilibili, Weibo, Zhihu, Kuaishou.

## Self-Check

```bash
node test.mjs
```

## Links

- [FeedMCP MCP Guide](https://feedmcp.com/mcp/?utm_source=claude_plugin)
- [Get Free $0.10 API Key](https://feedmcp.com/console/keys/?utm_source=claude_plugin)
- [Hosted MCP Repo (21 Platforms)](https://github.com/FeedMCP/social-media-mcp)
- [中文说明 (Chinese README)](./README.zh-CN.md)
