import os
import sys
import argparse
from pathlib import Path
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.environ.get("DEEPSEEK_API_KEY_KINETIX"),
    base_url="https://api.deepseek.com"
)

# Ekstensi yang dianggap "file proyek" (bisa Anda sesuaikan)
EKSTENSI_DIIZINKAN = {
    ".html", ".htm", ".css", ".js", ".jsx", ".ts", ".tsx",
    ".json", ".md", ".txt", ".py", ".php", ".vue", ".svelte",
    ".yml", ".yaml", ".env.example"
}

# Folder yang dilewati saat membaca seluruh proyek
FOLDER_DILEWATI = {"node_modules", ".git", "__pycache__", "dist", "build", ".venv", "venv"}

# Batas total karakter yang dikirim (sekitar ~4 karakter = 1 token)
BATAS_KARAKTER = 60_000


def baca_file(path: Path) -> str:
    """Baca satu file sebagai teks, kembalikan string kosong jika gagal."""
    try:
        return path.read_text(encoding="utf-8", errors="ignore")
    except Exception as e:
        return f"[Gagal membaca {path}: {e}]"


def kumpulkan_file(target: Path) -> list[Path]:
    """Kembalikan daftar file proyek dari satu file atau folder."""
    if target.is_file():
        return [target]
    hasil = []
    for p in target.rglob("*"):
        if p.is_file() and p.suffix.lower() in EKSTENSI_DIIZINKAN:
            if any(bagian in FOLDER_DILEWATI for bagian in p.parts):
                continue
            hasil.append(p)
    return hasil


def bangun_konteks(target: Path) -> str:
    """Gabungkan isi file menjadi satu blok konteks, dengan batas ukuran."""
    files = kumpulkan_file(target)
    if not files:
        return "[Tidak ada file proyek yang ditemukan.]"

    potongan = []
    total = 0
    for f in files:
        isi = baca_file(f)
        relatif = f.relative_to(target) if target.is_dir() else f.name
        blok = f"\n=== FILE: {relatif} ===\n{isi}\n=== END FILE ===\n"
        if total + len(blok) > BATAS_KARAKTER:
            potongan.append("\n[...konteks dipotong karena melebihi batas ukuran...]\n")
            break
        potongan.append(blok)
        total += len(blok)
    return "".join(potongan)


def bantu_coding(instruksi: str, target: Path | None) -> str:
    konteks = ""
    if target:
        konteks = (
            "\n\nBerikut isi file/folder proyek yang relevan:\n"
            + bangun_konteks(target)
        )

    response = client.chat.completions.create(
        model="deepseek-flash",
        messages=[
            {"role": "system", "content": (
                "Anda adalah asisten coding untuk proyek web Kinetix (platform pembelajaran kimia). "
                "Analisis file proyek yang diberikan, lalu berikan perubahan yang konkret: "
                "tunjukkan kode sebelum/sesudah atau blok kode lengkap yang siap disalin. "
                "Jelaskan singkat file mana yang diubah dan mengapa. "
                "Jangan mengarang isi file yang tidak ada dalam konteks."
            )},
            {"role": "user", "content": instruksi + konteks},
        ],
        stream=False,
    )
    return response.choices[0].message.content


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Asisten coding Kinetix")
    parser.add_argument("instruksi", nargs="+", help="Perintah/pertanyaan untuk model")
    parser.add_argument("--file", "-f", help="Path ke satu file yang ingin dianalisis")
    parser.add_argument("--folder", "-d", help="Path ke folder proyek yang ingin dianalisis")
    args = parser.parse_args()

    target = None
    if args.file:
        target = Path(args.file)
    elif args.folder:
        target = Path(args.folder)

    if target and not target.exists():
        print(f"[Error] Path tidak ditemukan: {target}")
        sys.exit(1)

    instruksi = " ".join(args.instruksi)
    print(bantu_coding(instruksi, target))