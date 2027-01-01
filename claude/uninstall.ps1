# Lepas skill AI Toolbox dari Claude Code. Hanya menghapus skill yang dipasang install.ps1
# (yang punya berkas penanda .ai-toolbox) dan blok ai-toolbox di CLAUDE.md.
#   -DryRun   tampilkan yang akan dilakukan
#   -Restore  setelah melepas, kembalikan skill dan CLAUDE.md dari cadangan terbaru
param([switch]$DryRun, [switch]$Restore)
$ErrorActionPreference = 'Stop'

$claude   = Join-Path $env:USERPROFILE '.claude'
$skillDir = Join-Path $claude 'skills'
$stamp    = Get-Date -Format 'yyyyMMdd-HHmmss'
$backup   = Join-Path $claude "backups\ai-toolbox-uninstall-$stamp"

function Do-It($msg, [scriptblock]$act) {
    if ($DryRun) { Write-Host "[dry-run] $msg" } else { Write-Host $msg; & $act }
}

Do-It "Buat cadangan $backup" { New-Item -ItemType Directory -Force -Path (Join-Path $backup "skills") | Out-Null }

if (Test-Path $skillDir) {
    Get-ChildItem -Path $skillDir -Directory | Where-Object { Test-Path (Join-Path $_.FullName '.ai-toolbox') } | ForEach-Object {
        $d = $_
        Do-It "Lepas skill $($d.Name)" {
            Copy-Item -Recurse $d.FullName (Join-Path $backup "skills\$($d.Name)")
            Remove-Item -Recurse -Force $d.FullName
        }
    }
}

$target = Join-Path $claude 'CLAUDE.md'
if (Test-Path $target) {
    $old = [string](Get-Content -Raw -Encoding UTF8 $target)
    if ($old -match '<!-- ai-toolbox:start -->') {
        Do-It "Hapus blok ai-toolbox dari CLAUDE.md (isi lain tetap)" {
            Copy-Item $target (Join-Path $backup 'CLAUDE.md')
            $new = [regex]::Replace($old, '(?s)\r?\n?\r?\n?<!-- ai-toolbox:start -->.*?<!-- ai-toolbox:end -->\r?\n?', '')
            if ($new.Trim().Length -eq 0) { Remove-Item $target }
            else { [IO.File]::WriteAllText($target, $new, (New-Object Text.UTF8Encoding $false)) }
        }
    }
}

if ($Restore) {
    $last = Get-ChildItem (Join-Path $claude 'backups') -Directory -Filter 'ai-toolbox-2*' -ErrorAction SilentlyContinue |
            Sort-Object Name -Descending | Select-Object -First 1
    if ($last) {
        if (Test-Path (Join-Path $last.FullName 'skills')) {
            Get-ChildItem (Join-Path $last.FullName 'skills') -Directory | ForEach-Object {
                $s = $_
                Do-It "Kembalikan skill lama $($s.Name) dari $($last.Name)" { Copy-Item -Recurse -Force $s.FullName (Join-Path $skillDir $s.Name) }
            }
        }
        if (Test-Path (Join-Path $last.FullName 'CLAUDE.md')) {
            Do-It "Kembalikan CLAUDE.md lama dari $($last.Name)" { Copy-Item -Force (Join-Path $last.FullName 'CLAUDE.md') $target }
        }
    } else { Write-Host "Tidak ada cadangan pemasangan untuk dikembalikan." }
}
Write-Host "Selesai. Cadangan pelepasan: $backup"
