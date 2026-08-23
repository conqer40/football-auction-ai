import assert from 'node:assert/strict';
import fs from 'node:fs';
import { players, coaches, positions } from '../data/players.js';

const app = fs.readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

assert.ok(players.length >= 70, 'Should have at least 70 legend players');
assert.ok(coaches.length >= 10, 'Should have at least 10 tactical coaches');
assert.equal(positions.length, 11, 'Should have 11 squad positions');
assert.match(app, /WebSocket/i, 'App should include WebSocket connectivity');
assert.match(app, /simulate/i, 'App should include simulation trigger');
assert.match(html, /مزاد أساطير الكرة|مزاد الأساطير/);
assert.match(html, /btnCreateRoom/);
assert.match(html, /btnJoinRoom/);

console.log('Smoke checks passed! Database contains ' + players.length + ' legends and ' + coaches.length + ' managers.');
