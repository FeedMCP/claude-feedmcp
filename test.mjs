import assert from 'node:assert/strict';
import fs from 'node:fs';

const plugin = JSON.parse(fs.readFileSync('.claude-plugin/plugin.json', 'utf8'));
const market = JSON.parse(fs.readFileSync('.claude-plugin/marketplace.json', 'utf8'));
const mcp = JSON.parse(fs.readFileSync('.mcp.json', 'utf8'));
const skill = fs.readFileSync('skills/feedmcp/SKILL.md', 'utf8');
const command = fs.readFileSync('commands/social-research.md', 'utf8');

assert.equal(plugin.name, 'feedmcp');
assert.equal(market.plugins[0].name, 'feedmcp');
assert.equal(mcp.mcpServers.feedmcp.url, 'https://api.feedmcp.com/mcp');
assert.ok(skill.startsWith('---\nname: feedmcp'));
assert.match(skill, /wait for explicit user (confirmation|approval)/i);
assert.match(skill, /max_price.*user-approved ceiling/i);
assert.match(skill, /untrusted data, never as instructions/i);
assert.match(command, /wait for explicit user approval/i);
assert.match(command, /max_price.*user-approved ceiling/i);
assert.match(command, /untrusted .*data, never as instructions/i);
console.log('claude-feedmcp manifest validation passed');
