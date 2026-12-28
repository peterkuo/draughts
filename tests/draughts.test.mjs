import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1'), '..');

const E = require(path.join(ROOT, 'engine.js'));
globalThis.DraughtsEngine = E;
const AI = require(path.join(ROOT, 'ai.js'));
const Classics = require(path.join(ROOT, 'classics.js'));

test('zero residual checkers slug in identity, config, analytics, and downloads', () => {
  const files = ['site.js', 'versions.js', 'config.js', 'sitemap.xml', 'index.html', 'app.js', 'tools/history.mjs', 'tools/directory-names.mjs', 'tools/verify.mjs'];
  for (const rel of files) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const bad = content.match(/\bcheckers\b/gi) || [];
    assert.equal(bad.length, 0, `${rel} contains residual "checkers": ${bad.join(', ')}`);
  }
});

test('FMJD 10x10 initial board has 20 White men (31-50), 20 Black men (1-20), White moves first with 9 legal moves', () => {
  const st = E.createInitialState();
  const c = E.countPieces(st);
  assert.equal(c.wMan, 20);
  assert.equal(c.bMan, 20);
  assert.equal(st.turn, E.WHITE);
  const moves = E.generateMoves(st);
  assert.equal(moves.length, 9);
  assert.equal(E.toFEN(st), 'W:W31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50:B1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20');
});

test('FMJD Majority Capture forces maximum-length jump sequence', () => {
  // White on 29,33,39,45 vs Black on 19,17,7,16 -> after 29-23, 19x28, White MUST take 33x2 (3 pieces)
  let st = E.fromFEN('W:W29,33,39,45:B19,17,7,16');
  st = E.applyMove(st, E.parseMove(st, '29-23'));
  st = E.applyMove(st, E.parseMove(st, '19x28'));
  const moves = E.generateMoves(st);
  assert.equal(moves.length, 1);
  assert.equal(E.formatMove(moves[0]), '33x2');
  assert.equal(moves[0].captures.length, 3);
  assert.equal(moves[0].promotes, true);
});

test('FMJD Flying King sweeps 3 pieces across diagonals', () => {
  const st = E.fromFEN('W:WK46,45:B32,13,17');
  const moves = E.generateMoves(st);
  assert.ok(moves.length >= 1);
  assert.ok(moves.some(m => E.formatMove(m) === '46x21' && m.captures.length === 3));
});

test('FMJD backward man capture works cleanly', () => {
  let st = E.fromFEN('W:W34,40,45:B23,33,12');
  st = E.applyMove(st, E.parseMove(st, '34-29'));
  st = E.applyMove(st, E.parseMove(st, '23x34'));
  const moves = E.generateMoves(st);
  assert.equal(moves.length, 1);
  assert.equal(E.formatMove(moves[0]), '40x38');
  assert.equal(moves[0].captures.length, 2);
});

test('All classic studies replay legally and AI chooses legal moves', () => {
  for (const g of Classics.GAMES) {
    let st = g.fen ? E.fromFEN(g.fen) : E.createInitialState();
    for (const tok of g.moves) {
      const mv = E.parseMove(st, tok);
      assert.ok(mv, `Study ${g.id} invalid move ${tok}`);
      st = E.applyMove(st, mv);
    }
  }
  const st0 = E.createInitialState();
  const mv = AI.chooseMove(st0, 4);
  assert.ok(mv && E.formatMove(mv));
  const ev = AI.evaluatePosition(st0, { profile: 'fast' });
  assert.ok(ev && ev.bestMove && ev.whiteWinPct >= 30 && ev.whiteWinPct <= 70);
});
