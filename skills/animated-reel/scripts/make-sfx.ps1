param(
  [string]$Out = "public\sfx"
)

$ff = node -e "console.log(require('ffmpeg-static'))"
if (-not (Test-Path $Out)) { New-Item -ItemType Directory -Force $Out | Out-Null }

& $ff -hide_banner -loglevel error -f lavfi -i "anoisesrc=d=0.35:c=pink:a=0.25" `
  -af "highpass=f=500,lowpass=f=4500,afade=t=in:st=0:d=0.05,afade=t=out:st=0.18:d=0.17" `
  -y "$Out\whoosh.wav"

& $ff -hide_banner -loglevel error -f lavfi -i "sine=frequency=1500:duration=0.05" `
  -af "afade=t=out:st=0.01:d=0.04" -y "$Out\click.wav"

& $ff -hide_banner -loglevel error -f lavfi -i "sine=frequency=85:duration=0.32" `
  -af "afade=t=out:st=0.04:d=0.28" -y "$Out\thud.wav"

& $ff -hide_banner -loglevel error -f lavfi -i "sine=frequency=700:duration=0.12" `
  -af "afade=t=out:st=0.02:d=0.1" -y "$Out\pop.wav"

Get-ChildItem $Out | Select-Object Name, Length
