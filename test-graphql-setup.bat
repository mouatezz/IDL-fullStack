@echo off
echo Testing GraphQL Service Integration
echo ====================================

echo.
echo Step 1: Testing GraphQL Service Direct Connection
echo Testing GraphQL endpoint...
curl -X GET http://localhost:8088/graphql -H "Content-Type: application/json" -w "\nHTTP Status: %{http_code}\n" -s

echo.
echo Testing GraphiQL interface...
curl -X GET http://localhost:8088/graphiql -w "\nHTTP Status: %{http_code}\n" -s -o nul

echo.
echo Step 2: Testing GraphQL Through Gateway
echo Testing GraphQL endpoint through gateway...
curl -X GET http://localhost:8090/api/graphql/graphql -H "Content-Type: application/json" -w "\nHTTP Status: %{http_code}\n" -s

echo.
echo Testing GraphiQL through gateway...
curl -X GET http://localhost:8090/api/graphql/graphiql -w "\nHTTP Status: %{http_code}\n" -s -o nul

echo.
echo Step 3: Testing GraphQL Queries
echo Creating test university...
curl -X POST http://localhost:8088/graphql ^
  -H "Content-Type: application/json" ^
  -d "{\"query\": \"mutation { createUniversity(input: { name: \\\"Test University\\\", location: \\\"Test Location\\\" }) { id name location } }\"}" ^
  -w "\nHTTP Status: %{http_code}\n"

echo.
echo Creating test student...
curl -X POST http://localhost:8088/graphql ^
  -H "Content-Type: application/json" ^
  -d "{\"query\": \"mutation { createStudent(input: { firstName: \\\"John\\\", lastName: \\\"Doe\\\", email: \\\"john.doe@test.com\\\", universityId: 1 }) { id firstName lastName email university { name } } }\"}" ^
  -w "\nHTTP Status: %{http_code}\n"

echo.
echo Creating test course...
curl -X POST http://localhost:8088/graphql ^
  -H "Content-Type: application/json" ^
  -d "{\"query\": \"mutation { createCourse(input: { name: \\\"Test Course\\\", instructor: \\\"Dr. Smith\\\", category: \\\"Computer Science\\\", schedule: \\\"MWF 10:00 AM\\\" }) { id name instructor category schedule } }\"}" ^
  -w "\nHTTP Status: %{http_code}\n"

echo.
echo Querying all students...
curl -X POST http://localhost:8088/graphql ^
  -H "Content-Type: application/json" ^
  -d "{\"query\": \"{ students { id firstName lastName email university { name } } }\"}" ^
  -w "\nHTTP Status: %{http_code}\n"

echo.
echo Querying all courses...
curl -X POST http://localhost:8088/graphql ^
  -H "Content-Type: application/json" ^
  -d "{\"query\": \"{ courses { id name instructor category schedule } }\"}" ^
  -w "\nHTTP Status: %{http_code}\n"

echo.
echo Step 4: Testing GraphQL Through Gateway
echo Querying through gateway...
curl -X POST http://localhost:8090/api/graphql/graphql ^
  -H "Content-Type: application/json" ^
  -d "{\"query\": \"{ universities { id name location } }\"}" ^
  -w "\nHTTP Status: %{http_code}\n"

echo.
echo ====================================
echo GraphQL Testing Complete!
echo ====================================
pause
