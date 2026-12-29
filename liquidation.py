"""Liquidation price for an isolated position on a USDT-margined perpetual future.

Long:  entry x (1 - 1 / leverage) / (1 - maintenance rate)
Short: entry x (1 + 1 / leverage) / (1 + maintenance rate)

Before fees and funding. Exchanges trigger liquidation on the mark price and raise the maintenance rate in tiers for
large positions, so treat the result as a careful estimate.
Online calculator: https://coretrading.ai/tools/liquidation-price-calculator
"""


def liquidation_price(entry: float, leverage: float, side: str = "long", maintenance_rate: float = 0.005) -> float:
    if not entry > 0:
        raise ValueError("entry must be a positive number")
    if not leverage >= 1:
        raise ValueError("leverage must be 1 or more")
    if not 0 <= maintenance_rate < 1:
        raise ValueError("maintenance_rate must be between 0 and 1")
    if side == "long":
        return entry * (1 - 1 / leverage) / (1 - maintenance_rate)
    if side == "short":
        return entry * (1 + 1 / leverage) / (1 + maintenance_rate)
    raise ValueError("side must be 'long' or 'short'")


def distance_to_liquidation(entry: float, leverage: float, side: str = "long", maintenance_rate: float = 0.005) -> float:
    """How far price can move against the position before liquidation, as a fraction of the entry (0.095 = 9.5%)."""
    return abs(liquidation_price(entry, leverage, side, maintenance_rate) - entry) / entry


if __name__ == "__main__":
    print(round(liquidation_price(60000, 10), 2))           # 54271.36
    print(round(liquidation_price(60000, 10, "short"), 2))  # 65671.64
