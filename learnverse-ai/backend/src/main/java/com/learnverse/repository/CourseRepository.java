package com.learnverse.repository;

import com.learnverse.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByOwnerId(Long ownerId);
}
