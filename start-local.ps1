$nodePath = "C:\Users\611ma\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

Set-Location $projectRoot
& $nodePath "server.js"
