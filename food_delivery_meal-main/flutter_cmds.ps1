<#
Simple helper script to run Flutter commands from the repository root.
Usage (run from c:\ProjectFinal\food_delivery_meal-main):

  # run clean
  .\flutter_cmds.ps1 clean

  # fetch packages
  .\flutter_cmds.ps1 get

  # run app
  .\flutter_cmds.ps1 run

  # other: doctor, devices
  .\flutter_cmds.ps1 doctor
  .\flutter_cmds.ps1 devices

This script locates the real Flutter project at:
  .\food_delivery_meal-main\pubspec.yaml

If your project is located elsewhere, edit the $projectRelPath below.
#>

param(
  [Parameter(Mandatory=$true)]
  [ValidateSet('clean','get','run','doctor','devices')]
  [string]
  $Action
)

$projectRelPath = 'food_delivery_meal-main'
$projectPath = Join-Path -Path $PSScriptRoot -ChildPath $projectRelPath

if (-not (Test-Path (Join-Path $projectPath 'pubspec.yaml'))) {
  Write-Error "pubspec.yaml not found at $projectPath. Update \$projectRelPath if needed."
  exit 1
}

Push-Location $projectPath
try {
  switch ($Action) {
    'clean'   { flutter clean }
    'get'     { flutter pub get }
    'run'     { flutter run }
    'doctor'  { flutter doctor -v }
    'devices' { flutter devices }
  }
} finally {
  Pop-Location
}
