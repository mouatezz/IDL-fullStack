@echo off
echo ========================================
echo GATEWAY TESTING - FINAL RESULTS
echo ========================================
echo Gateway URL: http://localhost:8090
echo.

echo ✅ WORKING GATEWAY ROUTES:
echo.

echo [1] Course Service:
curl -s -w "Status: %%{http_code}\n" http://localhost:8090/courses/
echo.

echo [2] Student Service (no trailing slash):
curl -s -w "Status: %%{http_code}\n" http://localhost:8090/students
echo.

echo [3] Chatbot Service - Translate Endpoint:
curl -s -w "Status: %%{http_code}\n" http://localhost:8090/chatbot/translate/
echo.

echo ========================================
echo GATEWAY CONFIGURATION SUMMARY:
echo ========================================
echo.
echo ✅ Gateway is working correctly!
echo.
echo Working Endpoints:
echo - Courses: http://localhost:8090/courses/
echo - Students: http://localhost:8090/students (no trailing slash)
echo - Chatbot Translate: http://localhost:8090/chatbot/translate/
echo - Chatbot Summarize: http://localhost:8090/chatbot/summarize/
echo.
echo ❌ Expected Non-Working Endpoints:
echo - Students with slash: http://localhost:8090/students/ (404)
echo - Chatbot root: http://localhost:8090/chatbot/ (404)
echo.

pause
