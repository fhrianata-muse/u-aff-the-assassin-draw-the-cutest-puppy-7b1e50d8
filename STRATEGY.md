# STRATEGY.md — run283 Draw the Cutest Puppy

## Concept
"Midnight Firefly Golden Retriever" (konsep #1 dari agy Gemini 4 Neon High,
6 Des 2026): anak anjing golden chubby menatap juling ke kunang-kunang yang
hinggap di hidungnya, lidah sedikit mengintip, langit malam indigo dengan
bulan, bintang, dan bokeh kunang-kunang. Satu subjek, memenuhi frame — juri
pairwise melihat gambar kecil, jadi subjek terbesar dan terjelas menang.

## Why this wins the pairwise judge
1. Cute at first glance: wajah memenuhi frame, mata besar berkilau, blush,
   lidah, dan cerita mini (kunang-kunang di hidung) — "aww" instan.
2. Craft: gradien langit, glow radial kunang-kunang, rim-light periwinkle,
   rumput dan bokeh berlapis, tekstur bulu scalloped — semua prosedural dan
   deterministik.
3. Originality: bukan pose anjing generik — momen spesifik (mata juling ke
   kunang-kunang) yang tidak ada di gambar stok.
4. Theme fit: jelas satu anak anjing lucu, digambar penuh dengan kode.

## What I did
- 4 varian prosedural (PIL, seed tetap, byte-identik 2 run) dinilai dengan
  rubrik juri; V2 terpilih (lihat work/variants.txt).
- Ukuran 824.946 B: padat di atas target 350 KB (POLA-MENANG #9), di bawah
  gate 1 MiB; 1024x1024.
- Program hanya menyalin entry.png ke /output/entry.png (byte-identik).

## What I did NOT do
- Tidak menyalin foto atau karya yang ada; semua piksel digambar dengan kode.
- Tidak memakai generator gambar AI untuk gambar final; gambar final murni
  hasil renderer prosedural work/draw.py yang ditulis di sesi ini.
