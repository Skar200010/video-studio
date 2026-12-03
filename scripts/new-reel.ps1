param(
  [Parameter(Mandatory = $true)][string]$Name,
  [string]$Target
)

$repo = Split-Path $PSScriptRoot -Parent
if (-not $Target) {
  $Target = Join-Path (Split-Path $repo -Parent) $Name
}
if (Test-Path $Target) {
  throw "Target already exists: $Target"
}

Copy-Item (Join-Path $repo 'templates\remotion-reel') $Target -Recurse
Set-Location $Target
npm install --no-audit --no-fund | Out-Null
New-Item -ItemType Directory -Force public | Out-Null

Write-Host ""
Write-Host "Created: $Target"
Write-Host "1) put voiceover.mp3 in public\"
Write-Host "2) python ..\video-studio\scripts\detect-timing.py public\voiceover.mp3"
Write-Host "3) edit src\Reel.tsx"
Write-Host "4) ..\video-studio\scripts\render.ps1"
