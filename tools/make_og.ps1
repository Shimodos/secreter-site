# Draws public/og.png, the picture shown when the site is shared (1200 x 630).
#   pwsh tools/make_og.ps1
Add-Type -AssemblyName System.Drawing
$out = Join-Path $PSScriptRoot '..\public\og.png'
$picture = [Drawing.Bitmap]::new(1200, 630, [Drawing.Imaging.PixelFormat]::Format24bppRgb)
$g = [Drawing.Graphics]::FromImage($picture)
$g.SmoothingMode = 'AntiAlias'
$g.TextRenderingHint = 'AntiAliasGridFit'
$color = { param($hex, $alpha = 255) [Drawing.Color]::FromArgb($alpha, [Drawing.ColorTranslator]::FromHtml($hex)) }

$g.Clear((& $color '#0a110f'))
# A glow of green on the right, as on the site.
$glow = [Drawing.Drawing2D.GraphicsPath]::new()
$glow.AddEllipse(520, -160, 1000, 900)
$brush = [Drawing.Drawing2D.PathGradientBrush]::new($glow)
$brush.CenterColor = (& $color '#1f5c4a' 190)
$brush.SurroundColors = @((& $color '#0a110f' 0))
$g.FillPath($brush, $glow)

# The woven lines.
$pen = [Drawing.Pen]::new((& $color '#9fd6c0' 34), 1.2)
foreach ($k in 0..21) {
    $phase = $k / 22 * [Math]::PI * 2
    $points = foreach ($x in 0..150) {
        $t = $x / 150 * [Math]::PI * 6
        $y = 330 + [Math]::Sin($t + $phase) * 150 * [Math]::Sin($t / 3.1 + 0.6) + [Math]::Sin($t * 0.5 + $phase * 2) * 60
        [Drawing.PointF]::new($x * 8, $y)
    }
    $g.DrawLines($pen, [Drawing.PointF[]]$points)
}

# The mark: a card and its back.
$g.TranslateTransform(80, 70); $g.ScaleTransform(1.25, 1.25)
$tile = [Drawing.Drawing2D.GraphicsPath]::new()
$tile.AddArc(0, 0, 32, 32, 180, 90); $tile.AddArc(36, 0, 32, 32, 270, 90); $tile.AddArc(36, 36, 32, 32, 0, 90); $tile.AddArc(0, 36, 32, 32, 90, 90); $tile.CloseFigure()
$g.FillPath([Drawing.SolidBrush]::new((& $color '#1f5c4a')), $tile)
$back = [Drawing.Pen]::new((& $color '#9fd6c0'), 3.5); $back.StartCap = $back.EndCap = 'Round'
$line = [Drawing.Drawing2D.GraphicsPath]::new()
$line.AddLine(23, 15.5, 53, 15.5); $line.AddArc(48, 15.5, 10, 10, 270, 90); $line.AddArc(48, 35.5, 10, 10, 0, 90)
$g.DrawPath($back, $line)
$front = [Drawing.Drawing2D.GraphicsPath]::new()
$front.AddArc(10, 22.5, 10, 10, 180, 90); $front.AddArc(40, 22.5, 10, 10, 270, 90); $front.AddArc(40, 42.5, 10, 10, 0, 90); $front.AddArc(10, 42.5, 10, 10, 90, 90); $front.CloseFigure()
$g.FillPath([Drawing.Brushes]::White, $front)
$ink = [Drawing.SolidBrush]::new((& $color '#1f5c4a'))
$g.FillRectangle($ink, 17, 29.5, 9, 10); $g.FillRectangle($ink, 31, 30.5, 12, 3); $g.FillRectangle($ink, 31, 36.5, 9, 3); $g.FillRectangle($ink, 17, 43.5, 26, 3)
$g.ResetTransform()

$name = [Drawing.Font]::new('Segoe UI Semibold', 34)
$g.DrawString('Secreter', $name, [Drawing.SolidBrush]::new((& $color '#e9f1ec')), 186, 82)
$big = [Drawing.Font]::new('Segoe UI', 92, [Drawing.FontStyle]::Bold)
$g.DrawString('Both sides.', $big, [Drawing.SolidBrush]::new((& $color '#e9f1ec')), 66, 210)
$g.DrawString('One vault.', $big, [Drawing.SolidBrush]::new((& $color '#e9f1ec')), 66, 320)
$g.DrawString('No cloud.', $big, [Drawing.SolidBrush]::new((& $color '#9fd6c0')), 66, 430)

$picture.Save($out, [Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $picture.Dispose()
