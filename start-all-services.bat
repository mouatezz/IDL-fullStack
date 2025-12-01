@echo off
echo Starting all microservices...

echo Starting Course Service (Django) on port 8001...
start "Course Service" cmd /k "cd /d %~dp0Course\courseProj && python manage.py runserver 0.0.0.0:8001"

echo Starting Student Service (Spring Boot) on port 8081...
start "Student Service" cmd /k "cd /d %~dp0Student\Student && mvnw spring-boot:run"

echo Starting Chatbot Service (Django) on port 8002...
start "Chatbot Service" cmd /k "cd /d %~dp0chatbot-service && python manage.py runserver 0.0.0.0:8002"

timeout /t 10 /nobreak >nul

echo Starting API Gateway (Spring Boot) on port 8085...
start "API Gateway" cmd /k "cd /d %~dp0projectGateWay && mvnw spring-boot:run"

echo.
echo All services are starting...
echo Gateway will be available at: http://localhost:8085
echo.
echo API Endpoints:
echo - Course Service: http://localhost:8085/api/courses/
echo - Student Service: http://localhost:8085/api/students/
echo - Chatbot Service: http://localhost:8085/api/chatbot/
echo.
echo Press any key to exit...
pause >nul
