import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('../', import.meta.url)).replace(/\/$/, ''), temp = fs.mkdtempSync(path.join(os.tmpdir(), 'cstate-metric-build-'));
try {
  const site = path.join(temp, 'site'); fs.cpSync(path.join(root, 'exampleSite'), site, { recursive: true }); fs.mkdirSync(path.join(site, 'data/monitorbot'), { recursive: true });
  const metric = { id: 'latency', title: 'API response time', unit: 'ms', public: true, intervalSeconds: 60, staleAfterSeconds: 180,
    points: [{ at: '2026-10-29T08:00:00-04:00', value: 0 }, { at: '2026-10-29T12:01:00Z', value: 25 }, { at: '2026-10-29T12:02:00Z', value: null }, { at: '2026-10-29T12:03:00Z', value: 30 }] };
  fs.writeFileSync(path.join(site, 'data/metrics.json'), JSON.stringify({ schemaVersion: 1, series: [metric, { ...metric, id: 'single-zero', points: [metric.points[0]] }, { ...metric, id: 'private', title: 'Never public', public: false }] }));
  fs.writeFileSync(path.join(site, 'data/monitorbot/metrics.json'), JSON.stringify({ schemaVersion: 1, series: [{ ...metric, title: 'Imported title must yield' }] }));
  fs.mkdirSync(path.join(site, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(site, 'assets/metrics.csv'), 'id,title,unit,at,value,public\ncsv,CSV metric,ms,2026-10-29T12:00:00Z,0,true\ncsv,CSV metric,ms,2026-10-29T12:01:00Z,,true\ncsv,CSV metric,ms,2026-10-29T12:02:00Z,8,true\n');
  for (const skin of ['modern', 'classic']) for (const enabled of [false, true]) {
    const output = path.join(temp, `${skin}-${enabled}`), config = path.join(temp, `${skin}-${enabled}.yml`);
    fs.writeFileSync(config, `params:\n  skin: ${skin}\n  publicMetrics: ${enabled}\n`);
    execFileSync('hugo', ['--source', site, '--config', `${path.join(site,'config.yml')},${config}`, '--themesDir', path.dirname(root), '--theme', path.basename(root), '--destination', output], { stdio: 'pipe' });
    const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8'), api = JSON.parse(fs.readFileSync(path.join(output, 'index.json')));
    assert.equal(api.metrics.schemaVersion, 1); assert.equal(api.metrics.series.length, enabled ? 3 : 0); assert.doesNotMatch(html, /Never public|Imported title must yield/);
    if (enabled) {
      const csv = api.metrics.series.find(s => s.id === 'csv'), manual = api.metrics.series.find(s => s.id === 'latency');
      assert.equal(csv.points.length, 3); assert.deepEqual(csv.points.map(p => p.value ?? null), [0, null, 8]); assert.equal(manual.title, 'API response time');
      assert.equal(manual.points[0].at, '2026-10-29T12:00:00Z'); assert.deepEqual(manual.points.map(p => p.value), [0, 25, null, 30]);
      assert.match(html, /role="img" aria-labelledby="metric-chart-latency"/); assert.match(html, /Last observation/); assert.match(html, /View data/); assert.match(html,/public-metric__axis/); assert.match(html,/No fresh value/);
      const bars=[...html.matchAll(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)" rx="1" class="public-metric__bar"/g)];
      assert.equal(bars.length,6,'Every actual reading, including zero and the singleton, must be visible');
      for(const bar of bars)assert.ok(bar.slice(1).every(value=>Number.isFinite(Number(value)))&&Number(bar[4])>=2,'Bar coordinates must be finite and zero must remain visible');
      assert.equal((html.match(/class="public-metric__missing"/g)||[]).length,2,'Missing values must stay explicit');
      assert.match(html,/<div class="public-metric__ruler"[^>]*><span>[^<]+<\/span><span>0<\/span>/,'Positive values must have a visible zero baseline');

    } else assert.doesNotMatch(html, /id="public-metrics-heading"/);
  }
  console.log('Public metrics: both skins, opt-in visibility, JSON/CSV, zero/gaps, manual precedence, accessible charts and static-only builds pass.');
} finally { fs.rmSync(temp, { recursive: true, force: true }); }
