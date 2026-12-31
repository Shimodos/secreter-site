# Makes public/og.png, the picture shown when the site is shared (1200 x 630): Edge draws tools/og.html.
# The fonts come from node_modules, so `npm install` goes first.
#   pwsh tools/make_og.ps1
Add-Type -AssemblyName System.Drawing
$out = Join-Path $PSScriptRoot '..\public\og.png'
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$page = (Join-Path $PSScriptRoot 'og.html') -replace '\\', '/'
$drawn = Join-Path ([IO.Path]::GetTempPath()) "secreter-og-$PID.png"
$edgeData = Join-Path ([IO.Path]::GetTempPath()) "secreter-edge-$PID"

# A profile of its own, so a running Edge is not asked to do it. Local files may read local fonts.
& $edge --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 `
    --allow-file-access-from-files --virtual-time-budget=3000 `
    "--user-data-dir=$edgeData" "--screenshot=$drawn" "file:///$page" | Out-Null
for ($i = 0; $i -lt 50 -and -not (Test-Path $drawn); $i++) { Start-Sleep -Milliseconds 200 }
if (-not (Test-Path $drawn)) { throw 'Edge drew nothing' }

# Without transparency: 24 bits make a smaller file, and some sites show transparency as black.
$shot = [Drawing.Image]::FromFile($drawn)
$picture = [Drawing.Bitmap]::new(1200, 630, [Drawing.Imaging.PixelFormat]::Format24bppRgb)
$g = [Drawing.Graphics]::FromImage($picture)
$g.DrawImage($shot, 0, 0, 1200, 630)
$picture.Save($out, [Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $picture.Dispose(); $shot.Dispose()
Remove-Item $drawn -Force
Remove-Item $edgeData -Recurse -Force -ErrorAction SilentlyContinue
