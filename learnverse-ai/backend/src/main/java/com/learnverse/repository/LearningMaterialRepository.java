package com.learnverse.repository;

import com.learnverse.entity.LearningMaterial;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LearningMaterialRepository extends JpaRepository<LearningMaterial, Long> {
    List<LearningMaterial> findByCourseId(Long courseId);
    List<LearningMaterial> findByCourseIdAndOwnerId(Long courseId, Long ownerId);
}
