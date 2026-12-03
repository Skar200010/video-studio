param(
  [string]$Entry = "src/index.ts",
  [string]$Comp = "Reel",
  [string]$Out = "out/reel.mp4",
  [string]$Stills = ""
)

$chrome = @(
  "C:\Program Files\Google\Chrome\Application\chrome.exe",
  "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

$cmd = @("remotion", "render", $Entry, $Comp, $Out, "--codec=h264", "--crf=18")
if ($chrome) { $cmd += "--browser-executable=$chrome" }

New-Item -ItemType Directory -Force (Split-Path $Out -Parent) | Out-Null
& npx.cmd @cmd

if ($Stills.Trim().Length -gt 0) {
  $frames = $Stills -split "," | ForEach-Object { [int]$_.Trim() }
  foreach ($f in $frames) {
    $stillArgs = @("remotion", "still", $Entry, $Comp, "out\qa-$f.png", "--frame=$f")
    if ($chrome) { $stillArgs += "--browser-executable=$chrome" }
    & npx.cmd @stillArgs
  }
  Write-Host "Stills: out\qa-*.png"
}
