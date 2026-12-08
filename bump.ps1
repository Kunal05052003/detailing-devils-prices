# ---------------------------------------------------------------
#  Detailing Devils - cache version bumper
#
#  WHY: GitHub Pages tells browsers to keep data.js / details.js for
#  10 minutes. After a push your browser can still be holding the old
#  copies, which makes the site look unchanged (or blank).
#
#  Changing the ?v= number makes the browser treat them as new files,
#  so your changes show up immediately.
#
#  HOW TO USE: double-click bump.bat, or run  .\bump.ps1
#  Then commit and push as usual.
# ---------------------------------------------------------------

$ErrorActionPreference = "Stop"

$dir   = Split-Path -Parent $MyInvocation.MyCommand.Path
$files = @("car.html", "index.html") | ForEach-Object { Join-Path $dir $_ }

# find the highest ?v= number currently in use
$cur = 0
foreach ($f in $files) {
    if (-not (Test-Path $f)) { continue }
    $text = [System.IO.File]::ReadAllText($f)
    foreach ($m in [regex]::Matches($text, '\?v=(\d+)')) {
        $n = [int]$m.Groups[1].Value
        if ($n -gt $cur) { $cur = $n }
    }
}

if ($cur -eq 0) {
    Write-Output "No '?v=' version tag found in car.html / index.html - nothing to bump."
    exit 1
}

$next    = $cur + 1
$touched = 0
$utf8    = New-Object System.Text.UTF8Encoding($false)   # no BOM

foreach ($f in $files) {
    if (-not (Test-Path $f)) { continue }
    $text = [System.IO.File]::ReadAllText($f)
    $new  = [regex]::Replace($text, '\?v=\d+', "?v=$next")
    if ($new -ne $text) {
        [System.IO.File]::WriteAllText($f, $new, $utf8)
        $touched++
        Write-Output ("  updated " + (Split-Path -Leaf $f))
    }
}

Write-Output ""
Write-Output "Cache version bumped:  v=$cur  ->  v=$next   ($touched file(s))"
Write-Output "Now commit and push, then hard-refresh with Ctrl+Shift+R."
