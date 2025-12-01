# Microservices Project with API Gateway and GraphQL

This project consists of four microservices managed by a Spring Cloud Gateway, including a unified GraphQL API.

## Architecture

### Services Overview

1. **Course Service** (Django)
   - Port: 8001
   - Technology: Django REST Framework
   - Database: PostgreSQL (myDB1)
   - Base Path: `/api/courses/`

2. **Student Service** (Spring Boot)
   - Port: 8081
   - Technology: Spring Boot with JPA
   - Database: PostgreSQL (myDB)
   - Base Path: `/api/students/`

3. **Chatbot Service** (Django)
   - Port: 8002
   - Technology: Django REST Framework
   - Database: None (stateless service)
   - Base Path: `/api/chatbot/`

4. **GraphQL Service** (Spring Boot)
   - Port: 8088
   - Technology: Spring Boot with GraphQL
   - Database: PostgreSQL (myDB2)
   - Base Path: `/api/graphql/`

5. **API Gateway** (Spring Cloud Gateway)
   - Port: 8090
   - Technology: Spring Cloud Gateway WebFlux
   - Routes all traffic to microservices

## Quick Start

### Prerequisites
- Java 17+
- Python 3.8+
- PostgreSQL running on localhost:5432
- Maven

### Database Setup
Create three databases:
```sql
CREATE DATABASE myDB;
CREATE DATABASE myDB1;
CREATE DATABASE myDB2;
```

### Running All Services

#### Option 1: Using the Startup Script (Windows)
```bash
start-all-services-with-graphql.bat
```

#### Option 2: Manual Startup

1. **Start Course Service:**
   ```bash
   cd Course/courseProj
   python manage.py runserver 0.0.0.0:8001
   ```

2. **Start Student Service:**
   ```bash
   cd Student/Student
   mvnw spring-boot:run
   ```

3. **Start Chatbot Service:**
   ```bash
   cd chatbot-service
   python manage.py runserver 0.0.0.0:8002
   ```

4. **Start GraphQL Service:**
   ```bash
   cd graphQL
   mvnw spring-boot:run
   ```

5. **Start API Gateway:**
   ```bash
   cd projectGateWay
   mvnw spring-boot:run
   ```

## API Endpoints

### Through Gateway (http://localhost:8090)

#### Course Service
- `GET /api/courses/` - List all courses
- `POST /api/courses/` - Create new course
- `GET /api/courses/{id}/` - Get course by ID
- `PUT /api/courses/{id}/` - Update course
- `DELETE /api/courses/{id}/` - Delete course
- `POST /api/courses/enroll/` - Enroll student
- `GET /api/courses/search/` - Search courses
- `GET /api/courses/student/{student_id}/` - Get student's courses
- `GET /api/courses/{course_id}/students/` - Get students in course

#### Student Service
- `GET /api/students/` - List all students
- `POST /api/students/` - Create new student
- `GET /api/students/{id}/` - Get student by ID
- `PUT /api/students/{id}/` - Update student
- `DELETE /api/students/{id}/` - Delete student
- `GET /api/students/search?query={text}` - Search students

#### Chatbot Service
- `POST /api/chatbot/chatbot/translate/` - Translate text
- `POST /api/chatbot/chatbot/summarize/` - Summarize text

#### GraphQL Service
- `POST /api/graphql/graphql` - GraphQL endpoint for queries and mutations
- `GET /api/graphql/graphiql` - GraphQL playground interface
- Supports all CRUD operations for Students, Universities, Courses, and Enrollments

### Direct Service Access

If needed, you can access services directly:
- Course Service: http://localhost:8001/courses/
- Student Service: http://localhost:8081/students/
- Chatbot Service: http://localhost:8002/chatbot/
- GraphQL Service: http://localhost:8088/graphql
- GraphQL GraphiQL: http://localhost:8088/graphiql

## Gateway Configuration

The API Gateway is configured in `projectGateWay/src/main/resources/application.yml` with:
- Route predicates for path-based routing
- CORS configuration for cross-origin requests
- Load balancing capabilities (ready for scaling)
- GraphQL service routing support

## Development Notes

- All services are configured for development with DEBUG=True
- PostgreSQL credentials are hardcoded for development (update for production)
- Gateway strips the `/api/{service}` prefix before routing
- Services can be scaled independently behind the gateway

## Troubleshooting

1. **Port conflicts**: Ensure ports 8001, 8002, 8081, 8088, and 8090 are available
2. **Database connection**: Verify PostgreSQL is running and databases exist (myDB, myDB1, myDB2)
3. **Python dependencies**: Install requirements in Django projects
4. **Java dependencies**: Maven will handle Spring Boot dependencies automatically
5. **GraphQL testing**: Use GraphiQL interface at http://localhost:8088/graphiql or through gateway

## Testing

Use the provided test scripts:
- `test-graphql-setup.bat` - Test GraphQL service functionality
- `complete-setup-verification.bat` - Verify all services are working
- `start-all-services-with-graphql.bat` - Start all services including GraphQL
