# PowerShell script to test all services
Write-Host "Testing Microservices Gateway Configuration" -ForegroundColor Green

# Test if ports are available
function Test-Port($port) {
    try {
        $tcp = New-Object System.Net.Sockets.TcpClient
        $tcp.Connect("localhost", $port)
        $tcp.Close()
        return $true
    }
    catch {
        return $false
    }
}

Write-Host "`nChecking service status..." -ForegroundColor Yellow

$services = @{
    "Course Service" = 8001
    "Student Service" = 8081  
    "Chatbot Service" = 8002
    "API Gateway" = 8085
}

foreach ($service in $services.GetEnumerator()) {
    if (Test-Port $service.Value) {
        Write-Host "✓ $($service.Key) is running on port $($service.Value)" -ForegroundColor Green
    } else {
        Write-Host "✗ $($service.Key) is NOT running on port $($service.Value)" -ForegroundColor Red
    }
}

Write-Host "`nTesting Gateway Routes (if Gateway is running)..." -ForegroundColor Yellow

if (Test-Port 8085) {
    try {
        # Test course service through gateway
        $response = Invoke-WebRequest -Uri "http://localhost:8085/api/courses/" -Method GET -TimeoutSec 5 -ErrorAction Stop
        Write-Host "✓ Course service route working" -ForegroundColor Green
    } catch {
        Write-Host "✗ Course service route failed: $($_.Exception.Message)" -ForegroundColor Red
    }

    try {
        # Test student service through gateway
        $response = Invoke-WebRequest -Uri "http://localhost:8085/api/students/" -Method GET -TimeoutSec 5 -ErrorAction Stop
        Write-Host "✓ Student service route working" -ForegroundColor Green
    } catch {
        Write-Host "✗ Student service route failed: $($_.Exception.Message)" -ForegroundColor Red
    }

    try {
        # Test chatbot service through gateway
        $response = Invoke-WebRequest -Uri "http://localhost:8085/api/chatbot/chatbot/" -Method GET -TimeoutSec 5 -ErrorAction Stop
        Write-Host "✓ Chatbot service route working" -ForegroundColor Green
    } catch {
        Write-Host "✗ Chatbot service route failed: $($_.Exception.Message)" -ForegroundColor Red
    }
} else {
    Write-Host "Gateway is not running. Start services first." -ForegroundColor Yellow
}

Write-Host "`nTest completed." -ForegroundColor Green
