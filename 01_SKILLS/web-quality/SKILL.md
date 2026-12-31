---
name: web-quality
description: Menguji website/aplikasi web dengan bukti fungsional, performa, aksesibilitas dan regresi.
---

# web-quality

1. Tetapkan acceptance criteria dan baseline yang sama. Jalankan typecheck/lint/unit/build yang tersedia, targeted test dan whole-suite bila relevan.
2. Browser actual pada 320/390/768/1280/1440 px, automated + keyboard/focus, reduced motion, kontras, zoom, touch, failure modes, closed dialogs, navigation. Screenshot/bukti nyata; HP fisik terpisah.
3. Ukur LCP, INP, CLS (p75 field target 2,5s/200ms/0,1); lab bukan RUM. Untuk editor ukur input/drag, p95 frame, long tasks, memory, network; lazy load, virtualisasi, memoization, tidak per-frame state update global.
4. SEO public: semantik, title/description, crawlable routes, canonical, data valid. Tidak terbitkan data draf. A11y: target WCAG 2.2 AA, automated score bukan sertifikasi. 
5. Laporkan pass/fail/untested dengan exact artifacts/version and test data; jangan menyamakan screenshot atau lulus build dengan produksi.
Sumber: https://github.com/addyosmani/web-quality-skills ; https://github.com/openai/skills ; https://github.com/anthropics/skills .
