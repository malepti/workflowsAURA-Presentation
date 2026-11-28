$env:PORT = "3001"
$env:FAST_API_INTERNAL_URL = "http://127.0.0.1:5001"
$env:NEXT_PUBLIC_FAST_API = "http://127.0.0.1:5001"
$env:DISABLE_AUTH = "true"
$env:NEXT_PUBLIC_DISABLE_AUTH = "true"

Set-Location "c:\Users\DELL\Desktop\venkyAi\presenton\servers\nextjs"
& "C:\Program Files\nodejs\node.exe" .\node_modules\next\dist\bin\next dev -p 3001
