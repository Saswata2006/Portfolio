import test from 'node:test'
import assert from 'node:assert/strict'
import {
  classificationMetrics,
  portfolioMetrics,
} from '../src/lib/lab-calculations.ts'

test('classification metrics match repository confusion counts', () => {
  const result = classificationMetrics({ tp: 53, fp: 6, tn: 56881, fn: 22 })
  assert.ok(Math.abs(result.precision - 0.8983050847) < 1e-9)
  assert.ok(Math.abs(result.recall - 0.7066666667) < 1e-9)
  assert.ok(Math.abs(result.f1 - 0.7910447761) < 1e-9)
  assert.equal(result.falsePositiveRate, 6 / 56887)
})

test('undefined denominators return null', () => {
  assert.deepEqual(classificationMetrics({ tp: 0, fp: 0, tn: 0, fn: 0 }), {
    accuracy: null,
    precision: null,
    recall: null,
    f1: null,
    falsePositiveRate: null,
  })
})

test('two-asset portfolio formula handles identical and anticorrelated assets', () => {
  const base = {
    returnA: 8,
    returnB: 4,
    volatilityA: 10,
    volatilityB: 10,
    weightA: 50,
  }
  const same = portfolioMetrics({ ...base, correlation: 1 })
  assert.ok(Math.abs(same.expectedReturn - 0.06) < 1e-12)
  assert.ok(Math.abs(same.variance - 0.01) < 1e-12)
  assert.ok(Math.abs(same.volatility - 0.1) < 1e-12)
  const hedge = portfolioMetrics({ ...base, correlation: -1 })
  assert.ok(Math.abs(hedge.variance) < 1e-12)
  assert.ok(Math.abs(hedge.volatility) < 1e-12)
})
