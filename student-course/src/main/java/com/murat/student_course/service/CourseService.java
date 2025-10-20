package com.murat.student_course.service;

import com.murat.student_course.model.Course;
import com.murat.student_course.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepo;

    public CourseService(CourseRepository courseRepo) {
        this.courseRepo = courseRepo;
    }
    
    // Tüm dersleri getirir
    public List<Course> findAll() {
        return courseRepo.findAll();
    }
    
    // Yeni ders ekler
    public Course create(Course c) {
        return courseRepo.save(c);
    }
    
    // ID’ye göre dersi getirir, yoksa hata verir
    public Course get(Long id) {
        return courseRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("course not found"));
    }
    
    // Dersi günceller
    public Course update(Long id, Course payload) {
        Course c = get(id);
        c.setTitle(payload.getTitle());
        return courseRepo.save(c);
    }
    
    // Dersi siler
    public void delete(Long id) {
        courseRepo.deleteById(id);
    }
}
