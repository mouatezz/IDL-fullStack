package com.example.graphQL.repository;

import com.example.graphQL.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByUniversityId(Long universityId);
    Optional<Student> findByEmail(String email);
    
    @Query("SELECT s FROM Student s WHERE " +
           "LOWER(s.firstName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.lastName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.email) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.university.name) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "CAST(s.id AS string) LIKE CONCAT('%', :query, '%')")
    List<Student> searchStudents(@Param("query") String query);
}
