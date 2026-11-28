$env:APP_DATA_DIRECTORY = "c:\Users\DELL\Desktop\venkyAi\presenton\app_data"
$env:TEMP_DIRECTORY = "c:\Users\DELL\Desktop\venkyAi\presenton\app_data\temp"
$env:USER_CONFIG_PATH = "c:\Users\DELL\Desktop\venkyAi\presenton\app_data\userConfig.json"
$env:DATABASE_URL = "postgresql://postgres:postgres123@localhost:5432/presenton"
$env:DISABLE_AUTH = "true"
$env:LLM_PROVIDER = "google"
if (-not $env:GOOGLE_API_KEY) {
    if (Test-Path "c:\Users\DELL\Desktop\venkyAi\AI-Application\backend\.env") {
        $envLine = Get-Content "c:\Users\DELL\Desktop\venkyAi\AI-Application\backend\.env" | Select-String "GEMINI_API_KEY="
        if ($envLine) {
            $env:GOOGLE_API_KEY = ($envLine -split "=", 2)[1].Trim('"').Trim("'")
        }
    }
}
$env:GOOGLE_MODEL = "models/gemini-flash-lite-latest"
$env:OLLAMA_MODEL = "qwen2.5-coder:3b"
$env:OLLAMA_URL = "http://localhost:11434"
$env:DISABLE_IMAGE_GENERATION = "false"
$env:LITEPARSE_NODE_BINARY = "C:\Program Files\nodejs\node.exe"
$env:EXPORT_PACKAGE_ROOT = "c:\Users\DELL\Desktop\venkyAi\presenton\presentation-export"
$env:PUPPETEER_EXECUTABLE_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"

Set-Location "c:\Users\DELL\Desktop\venkyAi\presenton\servers\fastapi"
& "C:\Program Files\Python312\python.exe" server.py --port 5001

