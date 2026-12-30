// Copyright (C) 2026 WOODWERD LLC. SPDX-License-Identifier: AGPL-3.0-only
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const file = (name) => fs.readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const data = JSON.parse(file('site/knipex-tools.json'));

/** Every object in the data, with a path to it. */
function* walk(value, path = '') {
  if (!value || typeof value !== 'object') return;
  if (!Array.isArray(value)) yield [path, value];
  for (const [key, inner] of Object.entries(value)) yield* walk(inner, `${path}/${key}`);
}

test('everything that cites sources cites ones that exist', () => {
  let cited = 0;
  for (const [path, item] of walk({ ...data, sources: {} })) {
    if (!('sources' in item) || !Array.isArray(item.sources)) continue;
    cited += 1;
    assert.ok(item.sources.length, `${path} has no source`);
    for (const id of item.sources) assert.ok(data.sources[id], `${path} cites ${id}`);
  }
  assert.ok(cited > 100);
});

test('every source link is https', () => {
  for (const [id, source] of Object.entries(data.sources)) {
    if (source.url !== null) assert.equal(new URL(source.url).protocol, 'https:', id);
  }
});

test('every tool and reference is in exactly one group', () => {
  const ids = (key) => data.groups.flatMap((group) => group[key] ?? []).sort();
  assert.deepEqual(ids('tools'), data.tools.map((tool) => tool.id).sort());
  assert.deepEqual(ids('references'), data.references.map((reference) => reference.id).sort());
});

test("every job names a part in its tool's table", () => {
  for (const tool of data.tools) {
    for (const job of tool.jobs ?? []) {
      if (job.part)
        assert.ok(
          tool.size_table.rows.some((row) => row[0] === job.part),
          `${tool.id}: ${job.title}`,
        );
      assert.ok(job.steps.length && job.avoid.text, `${tool.id}: ${job.title}`);
    }
  }
});

test('every drawing the data names can be drawn', () => {
  const draw = new Function(`${file('site/figs.js')}; return fig;`)();
  const wanted = [...walk(data)].flatMap(([, item]) => item.figures ?? []).map((figure) => figure.id);
  assert.ok(wanted.length > 20);
  for (const id of wanted) assert.match(draw(id, 'x'), /^<svg/, id);
});

test('every tool, comparison and reference has both pictures, and every tool says what it does', () => {
  const { PIC, pic, JOB, job } = new Function(`${file('site/pics.js')}; return { PIC, pic, JOB, job };`)();
  const ids = [...data.tools, ...data.comparisons, ...data.references].map((entry) => entry.id);
  assert.deepEqual(Object.keys(PIC).sort(), ids.sort());
  assert.deepEqual(Object.keys(JOB).sort(), ids.sort());
  for (const id of ids) assert.doesNotMatch(pic(id) + job(id), /undefined|NaN/, id);
  for (const tool of data.tools) assert.ok(tool.does && tool.does.length <= 48, tool.id);
});

test('table rows are as long as their headings', () => {
  for (const [path, item] of walk(data)) {
    if (item.columns) for (const row of item.rows) assert.equal(row.length, item.columns.length, path);
  }
});

test('the rules for agents are the same in both files', () => {
  const rules = file('site/AGENTS.md');
  data.rules_for_agents.forEach((rule, i) => assert.ok(rules.includes(`${i + 1}. ${rule}`), rule));
});

test('the version is the same everywhere', () => {
  const [current] = /x\d+\.\d+\.\d+/.exec(file('CHANGELOG.md'));
  assert.equal(data.version, current);
  const found = file('site/index.html').match(/x\d+\.\d+\.\d+/g);
  assert.ok(found.length && found.every((version) => version === current));
});
