import assert from 'node:assert/strict';
import test, { describe } from 'node:test';
import { EMPTY_LIVE_STATS, liveValueChanged, parseLiveStats } from './live';

describe('métricas en vivo', () => {
  test('parsea todas las claves y normaliza valores ausentes', () => {
    const stats = parseLiveStats({ projects: 12, newLeads: '3', posts: null });
    assert.equal(stats?.projects, 12);
    assert.equal(stats?.newLeads, 3);
    assert.equal(stats?.posts, 0);
    assert.equal(stats?.leads, 0);
  });

  test('rechaza payloads que no son objetos', () => {
    assert.equal(parseLiveStats(null), null);
    assert.equal(parseLiveStats([]), null);
    assert.equal(parseLiveStats('12'), null);
  });

  test('el objeto vacío tiene todas las claves a cero', () => {
    assert.deepEqual(parseLiveStats({}), EMPTY_LIVE_STATS);
  });
});

describe('cambios de valor', () => {
  test('ignora espacios y solo anima cambios reales', () => {
    assert.equal(liveValueChanged(' 12 ', '12'), false);
    assert.equal(liveValueChanged('12', '13'), true);
    assert.equal(liveValueChanged(null, '0'), true);
  });
});
