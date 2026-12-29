import test from 'node:test';
import assert from 'node:assert/strict';
import { liquidationPrice, distanceToLiquidation } from './liquidation.js';

test('10x long at 60,000 with a 0.5% maintenance rate', () => {
  assert.equal(liquidationPrice({ entry: 60000, leverage: 10 }).toFixed(2), '54271.36');
});
test('10x short at 60,000 with a 0.5% maintenance rate', () => {
  assert.equal(liquidationPrice({ entry: 60000, leverage: 10, side: 'short' }).toFixed(2), '65671.64');
});
test('distance is about 9.5% at 10x and 4.5% at 20x', () => {
  assert.equal(distanceToLiquidation({ entry: 60000, leverage: 10 }).toFixed(3), '0.095');
  assert.equal(distanceToLiquidation({ entry: 60000, leverage: 20 }).toFixed(3), '0.045');
});
test('bad input is refused', () => {
  assert.throws(() => liquidationPrice({ entry: 0, leverage: 10 }));
  assert.throws(() => liquidationPrice({ entry: 100, leverage: 0.5 }));
  assert.throws(() => liquidationPrice({ entry: 100, leverage: 10, side: 'up' }));
});
