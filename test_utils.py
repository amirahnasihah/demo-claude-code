import unittest
from datetime import date

from utils import format_tarikh, kira_peratus


class UjianUtils(unittest.TestCase):
    def test_peratus(self):
        self.assertEqual(kira_peratus(1, 4), 25.0)

    def test_peratus_jumlah_sifar(self):
        self.assertEqual(kira_peratus(5, 0), 0.0)

    def test_format_tarikh(self):
        self.assertEqual(format_tarikh(date(2026, 12, 10)), "10/12/2026")


if __name__ == "__main__":
    unittest.main()
