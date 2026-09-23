package com.learnverse.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @GetMapping
    public ResponseEntity<Map<String, Object>> getDashboardSummary() {
        Map<String, Object> summary = new HashMap<>();

        List<Map<String, Object>> courses = new ArrayList<>();
        Map<String, Object> c1 = new HashMap<>();
        c1.put("id", "c-nlp-101");
        c1.put("title", "Natural Language Processing");
        c1.put("description", "Tokenization, stemming, lemmatization, N-grams, and transformers.");
        c1.put("subject", "Computer Science");
        c1.put("level", "Intermediate");
        c1.put("materialsCount", 3);
        c1.put("quizzesCount", 2);
        c1.put("progress", 68);
        courses.add(c1);

        summary.put("courses", courses);
        summary.put("avgQuizScore", 72);
        summary.put("topicsMasteredCount", 4);

        List<Map<String, Object>> weakTopics = new ArrayList<>();
        Map<String, Object> wt1 = new HashMap<>();
        wt1.put("topic", "Stemming Algorithms");
        wt1.put("score", 40);
        wt1.put("courseId", "c-nlp-101");
        weakTopics.add(wt1);
        summary.put("weakTopics", weakTopics);

        summary.put("streakDays", 5);

        Map<String, Object> recAction = new HashMap<>();
        recAction.put("title", "Revise Stemming Algorithms");
        recAction.put("description", "Your accuracy on Stemming is 40%. Review notes and attempt targeted quiz.");
        recAction.put("link", "/courses/c-nlp-101/recommendations");
        summary.put("recommendedNextAction", recAction);

        return ResponseEntity.ok(summary);
    }
}
