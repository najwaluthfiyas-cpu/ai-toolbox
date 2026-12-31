---
name: project-handoff
description: Melanjutkan proyek antar sesi dan AI dari checkpoint kecil; proyek tetap terisolasi.
---

# project-handoff

1. Cek git status, HEAD, branch, worktree, uncommitted changes dan source of truth dari owner. Jangan reset/merge overwrite.
2. Buat satu handoff per milestone: task ID, goal, current source SHA/file hash, exact output, tests, known blockers, next one action, owner approval state. Satu AI author, lainnya reviewer; worktree terpisah jika paralel.
3. Project-local AGENTS.md/HANDOFF.md/BACKLOG.md; jangan campur data antar proyek atau menyimpan token. Tidak perlu plugin memori permanen untuk kasus sederhana.
4. Orca adalah orkestrator eksternal, Claude-Mem menangkap tindakan/observasi dan dapat membawa risiko logging, GitNexus mengindeks graph & dapat menulis hooks/skills. Jangan otomatis menjalankan atau memakai index graph pada repositori privat. GitNexus license PolyForm Noncommercial pada commit audit, bukan pilihan otomatis bagi bisnis; alternatif git grep, TypeScript import graph dan symbol search lokal.
5. Jika kerja antar AI melalui Drive, versi dan status harus atomik, file lengkap, bukti hash, stop/single writer. Tidak ada perintah eksternal otomatis atau polling model tanpa kebutuhan dan izin.
Rujukan: https://github.com/stablyai/orca ; https://github.com/thedotmack/claude-mem ; https://github.com/abhigyanpatwari/GitNexus ; https://github.com/agentsmd/agents.md .
