import unittest

from liquidation import distance_to_liquidation, liquidation_price


class LiquidationTest(unittest.TestCase):
    def test_long(self):
        self.assertAlmostEqual(liquidation_price(60000, 10), 54271.36, places=2)

    def test_short(self):
        self.assertAlmostEqual(liquidation_price(60000, 10, "short"), 65671.64, places=2)

    def test_distance(self):
        self.assertAlmostEqual(distance_to_liquidation(60000, 10), 0.095, places=3)
        self.assertAlmostEqual(distance_to_liquidation(60000, 20), 0.045, places=3)

    def test_bad_input(self):
        with self.assertRaises(ValueError):
            liquidation_price(0, 10)
        with self.assertRaises(ValueError):
            liquidation_price(100, 10, "up")


if __name__ == "__main__":
    unittest.main()
