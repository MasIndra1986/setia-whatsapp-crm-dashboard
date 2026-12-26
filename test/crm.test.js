const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { validateData, computeMetrics } = require('../src/crm');
const data = JSON.parse(fs.readFileSync(path.join(__dirname,'..','data.json'),'utf8'));

test('sample data validates', () => {
  assert.deepEqual(validateData(data), []);
});
test('metrics compute from sample data', () => {
  const m = computeMetrics(data);
  assert.equal(m.totalOrders, 5);
  assert.equal(m.openOrders, 4);
  assert.equal(m.pipelineUsd, 352);
  assert.equal(m.deliveredUsd, 99);
  assert.equal(m.visitToPaidPct, 1.2);
  assert.equal(m.followUps, 3);
});
test('invalid status is rejected', () => {
  const bad = structuredClone(data);
  bad.orders[0].status = 'unknown';
  assert.ok(validateData(bad).length > 0);
});
test('funnel cannot increase', () => {
  const bad = structuredClone(data);
  bad.funnel[1].count = 9999;
  assert.ok(validateData(bad).includes('funnel counts must not increase'));
});
test('dashboard has no external requests', () => {
  const html = fs.readFileSync(path.join(__dirname,'..','public','index.html'),'utf8');
  assert.ok(!/https?:\/\//.test(html));
  assert.ok(!/<script[^>]+src=/.test(html));
  assert.ok(!/<link[^>]+href=/.test(html));
  assert.match(html, /fictional examples/i);
});
