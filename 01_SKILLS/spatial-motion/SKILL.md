---
name: spatial-motion
description: Canvas spasial 2D/2,5D, motion terukur dan visual interaktif tanpa beban berlebih.
---

# spatial-motion

1. Pilih DOM/CSS atau React Flow untuk artboard interaktif. 2,5D = lapisan visual dan perspective/translate; bukan jaminan Stitch menggunakan teknologi tertentu. Simpan koordinat dunia (x,y) berbeda dari viewport/zoom.
2. CSS transform, opacity, parallax halus/pointer, rAF, stop ketika hidden; kurangi efek pada perangkat lemah. Prefer reduced motion; keyboard/list substitute; perhitungan hit target tetap datar dan presisi. Jangan WebGL/Three.js hanya demi gaya.
3. Gunakan level-of-detail: thumbnail di zoom kecil, komponen preview hanya dekat viewport/aktif. Jangan mount puluhan iframe live; detach offscreen, debounce revision, stop video/interval.
4. Remotion skill berguna bila memang membuat video programatik; bukan syarat canvas runtime, lisensi harus diperiksa dan tidak dianggap gratis komersial tanpa batas. Nano-banana-parallax dapat menjadi teknik referensi layer; dependency SDK/asset generation berpotensi memerlukan API berbayar, tidak dipakai secara otomatis.
5. Uji pan/zoom wheel/pinch, pointer capture, selection, drag, fit, visual latency, focus, low-end HP, reduced motion. 
Sumber: https://github.com/remotion-dev/skills ; https://github.com/google-gemini/demolab ; https://reactflow.dev/learn/customization/custom-nodes ; https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/perspective .
