package com.example.graphQL.repository;

import com.example.graphQL.model.StudentCourse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentCourseRepository extends JpaRepository<StudentCourse, Long> {
    List<StudentCourse> findByStudentId(Long studentId);
    List<StudentCourse> findByCourseId(Long courseId);
    
    @Query("SELECT sc FROM StudentCourse sc WHERE sc.studentId = :studentId AND sc.course.id = :courseId")
    Optional<StudentCourse> findByStudentIdAndCourseId(@Param("studentId") Long studentId, @Param("courseId") Long courseId);
    
    @Query("SELECT sc.course FROM StudentCourse sc WHERE sc.studentId = :studentId")
    List<Object> findCoursesByStudentId(@Param("studentId") Long studentId);
    
    @Query("SELECT sc.student FROM StudentCourse sc WHERE sc.course.id = :courseId")
    List<Object> findStudentsByCourseId(@Param("courseId") Long courseId);
}
