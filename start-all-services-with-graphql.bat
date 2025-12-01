@echo off
echo Starting all microservices including GraphQL...
echo =============================================

echo.
echo Creating databases if they don't exist...
REM echo CREATE DATABASE myDB; | psql -U postgres -h localhost
REM echo CREATE DATABASE myDB1; | psql -U postgres -h localhost  
REM echo CREATE DATABASE myDB2; | psql -U postgres -h localhost

echo.
echo Starting Course Service (Django) on port 8001...
start "Course Service" cmd /k "cd /d d:\Projects\IDL\Course\courseProj && python manage.py runserver 0.0.0.0:8001"

echo.
echo Starting Student Service (Spring Boot) on port 8081...
timeout /t 5 >nul
start "Student Service" cmd /k "cd /d d:\Projects\IDL\Student\Student && mvnw spring-boot:run"

echo.
echo Starting Chatbot Service (Django) on port 8002...
timeout /t 10 >nul
start "Chatbot Service" cmd /k "cd /d d:\Projects\IDL\chatbot-service && python manage.py runserver 0.0.0.0:8002"

echo.
echo Starting GraphQL Service (Spring Boot) on port 8088...
timeout /t 10 >nul
start "GraphQL Service" cmd /k "cd /d d:\Projects\IDL\graphQL && mvnw spring-boot:run"

echo.
echo Starting API Gateway on port 8090...
timeout /t 15 >nul
start "API Gateway" cmd /k "cd /d d:\Projects\IDL\projectGateWay && mvnw spring-boot:run"

echo.
echo =============================================
echo All services are starting up...
echo.
echo Services will be available at:
echo - Course Service: http://localhost:8001
echo - Student Service: http://localhost:8081
echo - Chatbot Service: http://localhost:8002
echo - GraphQL Service: http://localhost:8088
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
echo Wait 30 seconds for all services to fully start before testing.
echo =============================================
pause
