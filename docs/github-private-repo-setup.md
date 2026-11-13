# Menyiapkan GitHub privat

Di konektor GitHub yang tersedia pada sesi ekspor ini, repository yang terlihat adalah `webai-source-code` dan `pyramid-ai-bimbel`. Tidak ada repository Pyramid Group yang sesuai. Konektor yang tersedia menyediakan pembacaan repo dan pembuatan branch, tetapi tidak menyediakan pembuatan repository baru. Karena itu repository privat baru dan branch remote belum dibuat; source tidak diunggah ke repo proyek lain.

Owner dapat membuat repository **Private** bernama `pyramid-group-web-builder`, mengunggah isi paket ini, lalu membuat branch terpisah:

```bash
git switch -c gemini-development
git push -u origin gemini-development
```

Pertahankan `main` sebagai baseline hasil ekspor. Jangan menambahkan secret Cloudflare atau file R2 hasil export ke GitHub.
