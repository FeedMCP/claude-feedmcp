import assert from 'node:assert/strict';
import fs from 'node:fs';

const plugin = JSON.parse(fs.readFileSync('.claude-plugin/plugin.json', 'utf8'));
const market = JSON.parse(fs.readFileSync('.claude-plugin/marketplace.json', 'utf8'));
const mcp = JSON.parse(fs.readFileSync('.mcp.json', 'utf8'));
const skill = fs.readFileSync('skills/feedmcp/SKILL.md', 'utf8');

assert.equal(plugin.name, 'feedmcp');
assert.equal(market.plugins[0].name, 'feedmcp');
assert.equal(mcp.mcpServers.feedmcp.url, 'https://api.feedmcp.com/mcp');
assert.ok(skill.startsWith('---\nname: feedmcp'));
console.log('claude-feedmcp manifest validation passed');
