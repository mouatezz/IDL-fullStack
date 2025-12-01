@echo off
echo Complete Microservices Setup Verification
echo ==========================================

echo.
echo Testing all services individually...
echo.

echo 1. Testing Course Service (Django) - Port 8001...
curl -X GET http://localhost:8001/courses/ -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ Course Service is responding
) else (
    echo    ✗ Course Service is not responding
)

echo.
echo 2. Testing Student Service (Spring Boot) - Port 8081...
curl -X GET http://localhost:8081/students/ -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ Student Service is responding
) else (
    echo    ✗ Student Service is not responding
)

echo.
echo 3. Testing Chatbot Service (Django) - Port 8002...
curl -X GET http://localhost:8002/chatbot/ -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ Chatbot Service is responding
) else (
    echo    ✗ Chatbot Service is not responding
)

echo.
echo 4. Testing GraphQL Service (Spring Boot) - Port 8088...
curl -X GET http://localhost:8088/graphql -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ GraphQL Service is responding
) else (
    echo    ✗ GraphQL Service is not responding
)

echo.
echo 5. Testing API Gateway - Port 8090...
curl -X GET http://localhost:8090/actuator/health -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ API Gateway is responding
) else (
    echo    ✗ API Gateway is not responding
)

echo.
echo Testing Gateway Routes...
echo.

echo 6. Testing Courses through Gateway...
curl -X GET http://localhost:8090/api/courses/ -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ Courses route working through Gateway
) else (
    echo    ✗ Courses route not working through Gateway
)

echo.
echo 7. Testing Students through Gateway...
curl -X GET http://localhost:8090/api/students/ -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ Students route working through Gateway
) else (
    echo    ✗ Students route not working through Gateway
)

echo.
echo 8. Testing Chatbot through Gateway...
curl -X GET http://localhost:8090/api/chatbot/ -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ Chatbot route working through Gateway
) else (
    echo    ✗ Chatbot route not working through Gateway
)

echo.
echo 9. Testing GraphQL through Gateway...
curl -X GET http://localhost:8090/api/graphql/graphql -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ GraphQL route working through Gateway
) else (
    echo    ✗ GraphQL route not working through Gateway
)

echo.
echo Testing GraphQL Functionality...
echo.

echo 10. Testing GraphQL Query...
curl -X POST http://localhost:8088/graphql ^
  -H "Content-Type: application/json" ^
  -d "{\"query\": \"{ universities { id name location } }\"}" ^
  -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ GraphQL queries working
) else (
    echo    ✗ GraphQL queries not working
)

echo.
echo 11. Testing GraphQL Mutation...
curl -X POST http://localhost:8088/graphql ^
  -H "Content-Type: application/json" ^
  -d "{\"query\": \"mutation { createUniversity(input: { name: \\\"Test University\\\", location: \\\"Test Location\\\" }) { id name location } }\"}" ^
  -w "\n   Status: %{http_code}\n" -s -o nul
if %errorlevel% equ 0 (
    echo    ✓ GraphQL mutations working
) else (
    echo    ✗ GraphQL mutations not working
)

echo.
echo ==========================================
echo Setup Verification Complete!
echo ==========================================
echo.
echo Summary URLs:
echo - Course Service: http://localhost:8001/courses/
echo - Student Service: http://localhost:8081/students/
echo - Chatbot Service: http://localhost:8002/chatbot/
echo - GraphQL Service: http://localhost:8088/graphql
echo - GraphQL GraphiQL: http://localhost:8088/graphiql
echo - API Gateway: http://localhost:8090
echo.
echo Through Gateway:
echo - Courses: http://localhost:8090/api/courses/
echo - Students: http://localhost:8090/api/students/
echo - Chatbot: http://localhost:8090/api/chatbot/
echo - GraphQL: http://localhost:8090/api/graphql/graphql
echo - GraphQL GraphiQL: http://localhost:8090/api/graphql/graphiql
echo.
echo If any service shows ✗, check that:
echo 1. The service is running (check console windows)
echo 2. The correct port is being used
echo 3. PostgreSQL databases exist (myDB, myDB1, myDB2)
echo 4. No firewall blocks are preventing connections
echo.
pause
