# Pasang skill AI Toolbox untuk Claude Code (Windows PowerShell 5.1 atau 7).
# Hanya menyalin teks: tanpa hook, daemon, MCP, atau unduhan.
# Jalankan dari folder ini:  powershell -ExecutionPolicy Bypass -File .\install.ps1
#   -DryRun     tampilkan yang akan dilakukan, tanpa mengubah apa pun
#   -SkipClaudeMd  jangan sentuh CLAUDE.md global
param([switch]$DryRun, [switch]$SkipClaudeMd)
$ErrorActionPreference = 'Stop'

$src      = Split-Path -Parent $MyInvocation.MyCommand.Path
$claude   = Join-Path $env:USERPROFILE '.claude'
$skillDir = Join-Path $claude 'skills'
$stamp    = Get-Date -Format 'yyyyMMdd-HHmmss'
$backup   = Join-Path $claude "backups\ai-toolbox-$stamp"
$marker   = '.ai-toolbox'

function Do-It($msg, [scriptblock]$act) {
    if ($DryRun) { Write-Host "[dry-run] $msg" } else { Write-Host $msg; & $act }
}

$skills = Get-ChildItem -Path (Join-Path $src 'skills') -Directory
if (-not $skills) { throw "Folder skills kosong: $src\skills" }

Do-It "Buat folder $skillDir dan cadangan $backup" {
    New-Item -ItemType Directory -Force -Path $skillDir, (Join-Path $backup "skills") | Out-Null
}

foreach ($s in $skills) {
    $dest = Join-Path $skillDir $s.Name
    if (Test-Path $dest) {
        Do-It "Cadangkan skill lama $($s.Name)" {
            Copy-Item -Recurse -Force $dest (Join-Path $backup "skills\$($s.Name)")
            Remove-Item -Recurse -Force $dest
        }
    }
    Do-It "Pasang skill $($s.Name)" {
        Copy-Item -Recurse $s.FullName $dest
        Set-Content -Path (Join-Path $dest $marker) -Value "ai-toolbox $stamp" -Encoding UTF8
    }
}

if (-not $SkipClaudeMd) {
    $target = Join-Path $claude 'CLAUDE.md'
    $block  = Get-Content -Raw -Encoding UTF8 (Join-Path $src 'CLAUDE.md')
    if (Test-Path $target) {
        $old = [string](Get-Content -Raw -Encoding UTF8 $target)
        Do-It "Cadangkan CLAUDE.md lama" { Copy-Item $target (Join-Path $backup 'CLAUDE.md') }
        $pattern = '(?s)<!-- ai-toolbox:start -->.*?<!-- ai-toolbox:end -->\r?\n?'
        if ($old -match '<!-- ai-toolbox:start -->') {
            $new = [regex]::Replace($old, $pattern, $block)
            Do-It "Perbarui blok ai-toolbox di CLAUDE.md (isi lain tetap)" {
                [IO.File]::WriteAllText($target, $new, (New-Object Text.UTF8Encoding $false))
            }
        } else {
            Do-It "Tambahkan blok ai-toolbox di akhir CLAUDE.md (isi lama tetap)" {
                [IO.File]::WriteAllText($target, $old.TrimEnd() + "`r`n`r`n" + $block, (New-Object Text.UTF8Encoding $false))
            }
        }
    } else {
        Do-It "Buat CLAUDE.md baru" {
            [IO.File]::WriteAllText($target, $block, (New-Object Text.UTF8Encoding $false))
        }
    }
}

Write-Host ""
Write-Host "Selesai. Cadangan: $backup"
Write-Host "Cek: buka Claude Code baru, ketik /skills (atau tanya 'skill apa yang tersedia?')."
