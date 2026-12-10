# demo-claude-code

Repo contoh kecil untuk tutorial **Claude Code (app desktop)**: clone → buka dalam Claude → baiki pepijat → semak diff → commit → push → pull request.

## Isi

| Fail | Apa |
|---|---|
| `index.html`, `style.css`, `script.js` | Halaman "Senarai Tugasan" ringkas (buka dalam pane Browser) |
| `utils.py` | Fungsi kecil `kira_peratus()` dan `format_tarikh()` |
| `test_utils.py` | Ujian unit. **2 ujian gagal dengan sengaja** |

## Cara jalankan

```bash
python3 -m unittest        # ujian (2 gagal: itulah tugasan pertama anda)
open index.html            # atau minta Claude buka dalam pane Browser
```

## Tugasan latihan

1. Baiki 2 ujian yang gagal dalam `utils.py`.
2. Butang **Tambah** dalam `index.html` tidak menambah tugasan kosong dengan betul: semak `script.js`.
3. Tambah butang **Padam semua**.
