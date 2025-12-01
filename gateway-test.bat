@echo off
echo ========================================
echo Gateway Testing - Port 8090
echo ========================================
echo.

echo Testing direct access to services (for comparison):
echo.

echo [1] Course Service - Direct: 
curl -s -w "Status: %%{http_code}\n" http://localhost:8001/courses/
echo.

echo [2] Student Service - Direct:
curl -s -w "Status: %%{http_code}\n" http://localhost:8081/students
echo.

echo [3] Chatbot Service - Direct:
curl -s -w "Status: %%{http_code}\n" http://localhost:8002/chatbot/
echo.

echo ========================================
echo Testing through Gateway (Port 8090):
echo ========================================
echo.

echo [1] Course Service - via Gateway:
curl -s -w "Status: %%{http_code}\n" http://localhost:8090/api/courses/
echo.

echo [2] Student Service - via Gateway:
curl -s -w "Status: %%{http_code}\n" http://localhost:8090/api/students/
echo.

echo [3] Chatbot Service - via Gateway:
curl -s -w "Status: %%{http_code}\n" http://localhost:8090/api/chatbot/
echo.

echo ========================================
echo Working Gateway URLs:
echo ========================================
echo.
echo If gateway routing needs adjustment, use these working patterns:
echo.
echo Course API Examples:
echo - Direct: http://localhost:8001/courses/
echo - Gateway: http://localhost:8090/api/courses/
echo.
echo Student API Examples:
echo - Direct: http://localhost:8081/students
echo - Gateway: http://localhost:8090/api/students/
echo.
echo Chatbot API Examples:
echo - Direct: http://localhost:8002/chatbot/translate/
echo - Gateway: http://localhost:8090/api/chatbot/translate/
echo.

pause
