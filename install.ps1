param(
  [string]$Target
)

$src = Join-Path $PSScriptRoot "skills\animated-reel"
if (-not (Test-Path $src)) {
  throw "Skill source not found: $src"
}

$bases = @(
  "$env:USERPROFILE\.config\opencode\skills",
  "$env:USERPROFILE\.claude\skills"
)

if ($Target) {
  $bases = @($Target)
}

foreach ($base in $bases) {
  New-Item -ItemType Directory -Force $base | Out-Null
  $dest = Join-Path $base "animated-reel"
  if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
  Copy-Item $src $dest -Recurse -Force
  Write-Host "Installed: $dest"
}

Write-Host ""
Write-Host "Next:"
Write-Host '  $skill = "$env:USERPROFILE\.config\opencode\skills\animated-reel"'
Write-Host '  cd $HOME\projects'
Write-Host '  & "$skill\scripts\new-reel.ps1" -Name my-reel'
