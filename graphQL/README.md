# GraphQL Service

This is the GraphQL microservice for the IDL project, providing a unified GraphQL API for all student and course management operations.

## Overview

- **Port**: 8088
- **Technology**: Spring Boot with GraphQL
- **Database**: PostgreSQL (myDB2)
- **GraphQL Endpoint**: `/graphql`
- **GraphiQL Interface**: `/graphiql`

## Features

### University Management
- Create, Read, Update, Delete universities
- Search universities by name or location

### Student Management  
- Create, Read, Update, Delete students
- Search students by name, email, or university
- Filter students by university

### Course Management
- Create, Read, Update, Delete courses
- Search courses by name, instructor, or category

### Enrollment Management
- Enroll students in courses
- Unenroll students from courses
- Query courses by student
- Query students by course

## Database Schema

### University
- `id` (Long, Primary Key)
- `name` (String, Required)
- `location` (String, Optional)

### Student
- `id` (Long, Primary Key)
- `firstName` (String, Required)
- `lastName` (String, Required)
- `email` (String, Required, Unique)
- `university` (University, Required)

### Course
- `id` (Long, Primary Key)
- `name` (String, Required)
- `instructor` (String, Required)
- `category` (String, Optional)
- `schedule` (String, Optional)

### StudentCourse
- `id` (Long, Primary Key)
- `studentId` (Long, Required)
- `course` (Course, Required)
- `student` (Student, Required)

## GraphQL Schema Examples

### Queries

```graphql
# Get all universities
query {
  universities {
    id
    name
    location
    students {
      id
      firstName
      lastName
      email
    }
  }
}

# Get all students with their university
query {
  students {
    id
    firstName
    lastName
    email
    university {
      name
      location
    }
  }
}

# Search students
query {
  searchStudents(query: "john") {
    id
    firstName
    lastName
    email
    university {
      name
    }
  }
}

# Get courses by student
query {
  coursesByStudent(studentId: 1) {
    id
    name
    instructor
    category
    schedule
  }
}
```

### Mutations

```graphql
# Create a university
mutation {
  createUniversity(input: {
    name: "Test University"
    location: "Test City"
  }) {
    id
    name
    location
  }
}

# Create a student
mutation {
  createStudent(input: {
    firstName: "John"
    lastName: "Doe"
    email: "john.doe@example.com"
    universityId: 1
  }) {
    id
    firstName
    lastName
    email
    university {
      name
    }
  }
}

# Create a course
mutation {
  createCourse(input: {
    name: "Introduction to GraphQL"
    instructor: "Dr. Smith"
    category: "Computer Science"
    schedule: "MWF 10:00 AM"
  }) {
    id
    name
    instructor
    category
    schedule
  }
}

# Enroll a student in a course
mutation {
  enrollStudent(input: {
    studentId: 1
    courseId: 1
  }) {
    id
    student {
      firstName
      lastName
    }
    course {
      name
    }
  }
}
```

## API Endpoints

### Direct Access
- GraphQL Playground: http://localhost:8088/graphiql
- GraphQL Endpoint: http://localhost:8088/graphql

### Through API Gateway
- GraphQL Playground: http://localhost:8090/api/graphql/graphiql
- GraphQL Endpoint: http://localhost:8090/api/graphql/graphql

## Setup Instructions

1. **Create Database**:
   ```sql
   CREATE DATABASE myDB2;
   ```

2. **Update Configuration**:
   - Modify `application.properties` if your PostgreSQL credentials differ

3. **Run Service**:
   ```bash
   mvnw spring-boot:run
   ```

## Testing

Use the provided test script:
```bash
test-graphql-setup.bat
```

Or use the full startup script:
```bash
start-all-services-with-graphql.bat
```

## Integration with Other Services

This GraphQL service provides a unified API that can replace individual REST calls to:
- Student Service (port 8081)
- Course Service (port 8001)

The service maintains its own database (myDB2) but can be configured to integrate with existing databases if needed.

## CORS Configuration

The service is configured to accept requests from any origin with all common HTTP methods for development purposes. Update the CORS configuration for production deployments.
