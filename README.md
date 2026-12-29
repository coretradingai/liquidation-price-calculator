# Liquidation price calculator (crypto perpetual futures)

A tiny, dependency-free function in **JavaScript** and **Python** that returns the liquidation price of an isolated
long or short position on a USDT-margined perpetual future, plus how far price can move against it before liquidation.

Prefer a web page? Use the free online version: **https://coretrading.ai/tools/liquidation-price-calculator**

## The formula

A leveraged position is liquidated when the margin left in it falls to the maintenance margin.

- **Long:** liquidation price = entry x (1 - 1 / leverage) / (1 - maintenance rate)
- **Short:** liquidation price = entry x (1 + 1 / leverage) / (1 + maintenance rate)

Example: a 10x long on BTC at 60,000 with a 0.5% maintenance rate is liquidated near **54,271**; the same short near
**65,671**. Roughly, the distance to liquidation is one divided by the leverage minus the maintenance rate:

| Leverage | Distance to liquidation (0.5% maintenance) |
|---|---|
| 2x | 49.7% |
| 5x | 19.6% |
| 10x | 9.5% |
| 20x | 4.5% |
| 50x | 1.5% |

## JavaScript

```js
import { liquidationPrice, distanceToLiquidation } from './liquidation.js';

liquidationPrice({ entry: 60000, leverage: 10 });                    // 54271.36
liquidationPrice({ entry: 60000, leverage: 10, side: 'short' });     // 65671.64
distanceToLiquidation({ entry: 60000, leverage: 20 });               // 0.045 (4.5%)
liquidationPrice({ entry: 3000, leverage: 25, maintenanceRate: 0.01 });
```

Run the tests: `node --test`

## Python

```python
from liquidation import liquidation_price, distance_to_liquidation

liquidation_price(60000, 10)                 # 54271.36
liquidation_price(60000, 10, "short")        # 65671.64
distance_to_liquidation(60000, 20)           # 0.045
```

Run the tests: `python -m unittest`

## Why your exchange may show a different number

- Exchanges trigger liquidation on the **mark price**, not the last traded price on your chart.
- The maintenance rate rises in **tiers** as the position grows, which moves the liquidation price closer.
- **Fees and funding** payments reduce the margin over time.
- **Cross margin** works differently: the whole balance backs every position.

Treat the result as a careful estimate and check the figure your exchange shows before you trade.

## Learn more

- What is a crypto liquidation: https://coretrading.ai/blog/what-is-crypto-liquidation
- Live BTC liquidation heatmap: https://coretrading.ai/liquidation-heatmap
- Weekly crypto liquidation data (open, CC BY 4.0): https://github.com/coretradingai/crypto-liquidation-reports

MIT licensed. Made by [CORE Trading](https://coretrading.ai). Education only, not financial advice.
