import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeCostUSD } from './cost.ts';

test('This should return zero', () => {
  assert.equal(
    computeCostUSD(
      { inputTokens: 0, outputTokens: 0 },
      { inputPerMillion: 1, outputPerMillion: 5 }
    ),
    0
  );
});

test('This should return 1', () => {
  assert.equal(
    computeCostUSD(
      { inputTokens: 1_000_000, outputTokens: 0 },
      { inputPerMillion: 1, outputPerMillion: 5 }
    ),
    1
  );
});

test('This should return 0.007', () => {
  assert.equal(
    computeCostUSD(
      { inputTokens: 2000, outputTokens: 1000 },
      { inputPerMillion: 1, outputPerMillion: 5 }
    ),
    0.007
  );
});
