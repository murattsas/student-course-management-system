package com.murat.student_course.controller;

import com.murat.student_course.model.Course;
import com.murat.student_course.service.CourseService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    // Tüm dersleri getir (GET /api/courses)
    @GetMapping
    public List<Course> getAllCourses() {
        return service.findAll();
    }

    // Yeni ders oluştur (POST /api/courses)
    @PostMapping
    public Course createCourse(@Valid @RequestBody Course c) {
        return service.create(c);
    }

    // ID’ye göre ders getir (GET /api/courses/{id})
    @GetMapping("/{id}")
    public Course getCourseById(@PathVariable Long id) {
        return service.get(id);
    }

    // Dersi güncelle (PUT /api/courses/{id})
    @PutMapping("/{id}")
    public Course updateCourse(@PathVariable Long id, @Valid @RequestBody Course c) {
        return service.update(id, c);
    }

    // Dersi sil (DELETE /api/courses/{id})
    @DeleteMapping("/{id}")
    public void deleteCourse(@PathVariable Long id) {
        service.delete(id);
    }
}
