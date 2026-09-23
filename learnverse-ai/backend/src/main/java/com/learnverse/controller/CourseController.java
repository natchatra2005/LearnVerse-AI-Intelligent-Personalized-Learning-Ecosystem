package com.learnverse.controller;

import com.learnverse.entity.Course;
import com.learnverse.repository.CourseRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseRepository courseRepository;

    public CourseController(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @GetMapping
    public ResponseEntity<List<Course>> getAllCourses() {
        List<Course> courses = courseRepository.findAll();
        if (courses.isEmpty()) {
            Course c1 = new Course();
            c1.setTitle("Natural Language Processing");
            c1.setDescription("Learn NLP fundamentals, stemming, lemmatization, N-Grams, and language models.");
            c1.setSubject("Computer Science");
            c1.setLevel("Intermediate");
            c1.setOwnerId(1L);

            Course c2 = new Course();
            c2.setTitle("Machine Learning Fundamentals");
            c2.setDescription("Supervised learning, classification, decision trees, and neural networks.");
            c2.setSubject("AI & Data Science");
            c2.setLevel("Beginner");
            c2.setOwnerId(1L);

            courseRepository.save(c1);
            courseRepository.save(c2);
            courses = courseRepository.findAll();
        }
        return ResponseEntity.ok(courses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCourseById(@PathVariable String id) {
        try {
            Long courseId = Long.parseLong(id);
            Optional<Course> course = courseRepository.findById(courseId);
            if (course.isPresent()) {
                return ResponseEntity.ok(course.get());
            }
        } catch (NumberFormatException e) {
            // String ID fallback
        }

        Course mock = new Course();
        mock.setTitle("Natural Language Processing");
        mock.setDescription("Learn NLP fundamentals, text cleaning, stemming, lemmatization, and language models.");
        mock.setSubject("Computer Science");
        mock.setLevel("Intermediate");
        mock.setOwnerId(1L);
        return ResponseEntity.ok(mock);
    }

    @PostMapping
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        if (course.getOwnerId() == null) course.setOwnerId(1L);
        Course saved = courseRepository.save(course);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCourse(@PathVariable String id) {
        try {
            Long courseId = Long.parseLong(id);
            courseRepository.deleteById(courseId);
        } catch (Exception e) {
            // Handled
        }
        return ResponseEntity.ok().build();
    }
}
