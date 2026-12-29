// Liquidation price for an isolated position on a USDT-margined perpetual future.
// Long:  entry x (1 - 1 / leverage) / (1 - maintenance rate)
// Short: entry x (1 + 1 / leverage) / (1 + maintenance rate)
// Before fees and funding. Exchanges trigger liquidation on the mark price and raise the maintenance rate in tiers for
// large positions, so treat the result as a careful estimate. Online calculator: https://coretrading.ai/tools/liquidation-price-calculator

export function liquidationPrice({ entry, leverage, side = 'long', maintenanceRate = 0.005 }) {
  if (!(entry > 0)) throw new RangeError('entry must be a positive number');
  if (!(leverage >= 1)) throw new RangeError('leverage must be 1 or more');
  if (!(maintenanceRate >= 0 && maintenanceRate < 1)) throw new RangeError('maintenanceRate must be between 0 and 1');
  if (side === 'long') return entry * (1 - 1 / leverage) / (1 - maintenanceRate);
  if (side === 'short') return entry * (1 + 1 / leverage) / (1 + maintenanceRate);
  throw new RangeError("side must be 'long' or 'short'");
}

// How far price can move against the position before liquidation, as a fraction of the entry (0.095 = 9.5%).
export function distanceToLiquidation(opts) {
  const liq = liquidationPrice(opts);
  return Math.abs(liq - opts.entry) / opts.entry;
}
