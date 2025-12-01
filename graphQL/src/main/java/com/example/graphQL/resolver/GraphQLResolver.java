package com.example.graphQL.resolver;

import com.example.graphQL.model.*;
import com.example.graphQL.repository.*;
import com.example.graphQL.input.CourseInput;
import com.example.graphQL.input.StudentInput;
import com.example.graphQL.input.UniversityInput;
import com.example.graphQL.input.StudentCourseInput;
import com.example.graphQL.input.TranslateInput;
import com.example.graphQL.input.SummarizeInput;
import com.example.graphQL.model.TranslateResponse;
import com.example.graphQL.model.SummarizeResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.graphql.data.method.annotation.*;
import org.springframework.stereotype.Controller;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.http.MediaType;
import reactor.core.publisher.Mono;

import java.util.List;
import java.util.Optional;
import java.util.Map;

@Controller
public class GraphQLResolver {

    @Autowired
    private UniversityRepository universityRepository;
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private CourseRepository courseRepository;
    
    @Autowired
    private StudentCourseRepository studentCourseRepository;

    private final WebClient chatbotWebClient;

    public GraphQLResolver() {
        this.chatbotWebClient = WebClient.builder()
                .baseUrl("http://localhost:8002/chatbot")
                .build();
    }

    // University Queries
    @QueryMapping
    public List<University> universities() {
        return universityRepository.findAll();
    }

    @QueryMapping
    public University university(@Argument Long id) {
        return universityRepository.findById(id).orElse(null);
    }

    // Student Queries
    @QueryMapping
    public List<Student> students() {
        return studentRepository.findAll();
    }

    @QueryMapping
    public Student student(@Argument Long id) {
        return studentRepository.findById(id).orElse(null);
    }

    @QueryMapping
    public List<Student> studentsByUniversity(@Argument Long universityId) {
        return studentRepository.findByUniversityId(universityId);
    }

    @QueryMapping
    public List<Student> searchStudents(@Argument String query) {
        return studentRepository.searchStudents(query);
    }

    // Course Queries
    @QueryMapping
    public List<Course> courses() {
        return courseRepository.findAll();
    }

    @QueryMapping
    public Course course(@Argument Long id) {
        return courseRepository.findById(id).orElse(null);
    }

    @QueryMapping
    public List<Course> searchCourses(@Argument String query) {
        return courseRepository.searchCourses(query);
    }

    // StudentCourse Queries
    @QueryMapping
    public List<StudentCourse> studentCourses() {
        return studentCourseRepository.findAll();
    }

    @QueryMapping
    public StudentCourse studentCourse(@Argument Long id) {
        return studentCourseRepository.findById(id).orElse(null);
    }

    @QueryMapping
    public List<Course> coursesByStudent(@Argument Long studentId) {
        return studentCourseRepository.findByStudentId(studentId)
                .stream()
                .map(StudentCourse::getCourse)
                .toList();
    }

    @QueryMapping
    public List<Student> studentsByCourse(@Argument Long courseId) {
        return studentCourseRepository.findByCourseId(courseId)
                .stream()
                .map(sc -> sc.getStudent())
                .toList();
    }

    // University Mutations
    @MutationMapping
    @Transactional
    public University createUniversity(@Argument UniversityInput input) {
        University university = new University();
        university.setName(input.name());
        university.setLocation(input.location());
        return universityRepository.save(university);
    }

    @MutationMapping
    @Transactional
    public University updateUniversity(@Argument Long id, @Argument UniversityInput input) {
        University university = universityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("University not found"));
        university.setName(input.name());
        university.setLocation(input.location());
        return universityRepository.save(university);
    }

    @MutationMapping
    @Transactional
    public Boolean deleteUniversity(@Argument Long id) {
        if (universityRepository.existsById(id)) {
            universityRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // Student Mutations
    @MutationMapping
    @Transactional
    public Student createStudent(@Argument StudentInput input) {
        University university = universityRepository.findById(input.universityId())
                .orElseThrow(() -> new RuntimeException("University not found"));
        
        Student student = new Student();
        student.setFirstName(input.firstName());
        student.setLastName(input.lastName());
        student.setEmail(input.email());
        student.setUniversity(university);
        return studentRepository.save(student);
    }

    @MutationMapping
    @Transactional
    public Student updateStudent(@Argument Long id, @Argument StudentInput input) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        
        University university = universityRepository.findById(input.universityId())
                .orElseThrow(() -> new RuntimeException("University not found"));
        
        student.setFirstName(input.firstName());
        student.setLastName(input.lastName());
        student.setEmail(input.email());
        student.setUniversity(university);
        return studentRepository.save(student);
    }

    @MutationMapping
    @Transactional
    public Boolean deleteStudent(@Argument Long id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // Course Mutations
    @MutationMapping
    @Transactional
    public Course createCourse(@Argument CourseInput input) {
        Course course = new Course();
        course.setName(input.name());
        course.setInstructor(input.instructor());
        course.setCategory(input.category());
        course.setSchedule(input.schedule());
        return courseRepository.save(course);
    }

    @MutationMapping
    @Transactional
    public Course updateCourse(@Argument Long id, @Argument CourseInput input) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        
        course.setName(input.name());
        course.setInstructor(input.instructor());
        course.setCategory(input.category());
        course.setSchedule(input.schedule());
        return courseRepository.save(course);
    }

    @MutationMapping
    @Transactional
    public Boolean deleteCourse(@Argument Long id) {
        if (courseRepository.existsById(id)) {
            courseRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // StudentCourse Mutations
    @MutationMapping
    @Transactional
    public StudentCourse enrollStudent(@Argument StudentCourseInput input) {
        Course course = courseRepository.findById(input.courseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));
        
        Student student = studentRepository.findById(input.studentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        
        // Check if already enrolled
        Optional<StudentCourse> existing = studentCourseRepository
                .findByStudentIdAndCourseId(input.studentId(), input.courseId());
        if (existing.isPresent()) {
            throw new RuntimeException("Student already enrolled in this course");
        }
        
        StudentCourse studentCourse = new StudentCourse();
        studentCourse.setStudentId(input.studentId());
        studentCourse.setCourse(course);
        studentCourse.setStudent(student);
        return studentCourseRepository.save(studentCourse);
    }

    @MutationMapping
    @Transactional
    public Boolean unenrollStudent(@Argument Long studentId, @Argument Long courseId) {
        Optional<StudentCourse> studentCourse = studentCourseRepository
                .findByStudentIdAndCourseId(studentId, courseId);
        if (studentCourse.isPresent()) {
            studentCourseRepository.delete(studentCourse.get());
            return true;
        }
        return false;
    }

    // Chatbot Mutations
    @MutationMapping
    public TranslateResponse translateText(@Argument TranslateInput input) {
        try {
            Map<String, String> requestBody = Map.of(
                    "text", input.text(),
                    "target_lang", input.targetLang() != null ? input.targetLang() : "fr"
            );

            Map<String, Object> response = chatbotWebClient.post()
                    .uri("/translate/")
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            if (response == null) {
                throw new RuntimeException("Translation service returned null response");
            }

            return new TranslateResponse(
                    (String) response.get("input"),
                    (String) response.get("translated"),
                    (String) response.get("target_language")
            );
        } catch (Exception e) {
            throw new RuntimeException("Failed to translate text: " + e.getMessage(), e);
        }
    }

    @MutationMapping
    public SummarizeResponse summarizeText(@Argument SummarizeInput input) {
        try {
            Map<String, String> requestBody = Map.of("text", input.text());

            Map<String, Object> response = chatbotWebClient.post()
                    .uri("/summarize/")
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            if (response == null) {
                throw new RuntimeException("Summarization service returned null response");
            }

            return new SummarizeResponse(
                    (String) response.get("input"),
                    (String) response.get("summary")
            );
        } catch (Exception e) {
            throw new RuntimeException("Failed to summarize text: " + e.getMessage(), e);
        }
    }
}
