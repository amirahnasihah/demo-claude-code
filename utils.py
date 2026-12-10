"""Fungsi utiliti kecil untuk demo Claude Code."""
from datetime import date


def kira_peratus(bahagian, jumlah):
    """Pulangkan peratus bahagian daripada jumlah, dibundarkan 1 tempat perpuluhan."""
    if jumlah == 0:
        return 0.0
    return round(bahagian / jumlah * 100, 1)


def format_tarikh(d: date) -> str:
    """Format tarikh sebagai DD/MM/YYYY."""
    return d.strftime("%d/%m/%Y")
