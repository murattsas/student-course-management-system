package com.murat.student_course.controller;

import com.murat.student_course.model.Student;
import com.murat.student_course.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController // Bu sınıfın REST API olduğunu belirtir
@RequestMapping("/api/students") // Tüm istekler /api/students ile başlar
@CrossOrigin // Frontend bağlantılarına izin verir
public class StudentController {

    private final StudentService service;

    // Constructor: Service otomatik olarak buraya verilir
    public StudentController(StudentService service) {
        this.service = service;
    }

    // Tüm öğrencileri getir (GET /api/students)
    @GetMapping
    public List<Student> getAllStudents() {
        return service.findAll();
    }

    // Yeni öğrenci oluştur (POST /api/students)
    @PostMapping
    public Student createStudent(@Valid @RequestBody Student s) {
        return service.create(s);
    }

    // ID’ye göre tek öğrenci getir (GET /api/students/{id})
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable Long id) {
        return service.get(id);
    }

    // Öğrenciyi güncelle (PUT /api/students/{id})
    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable Long id, @Valid @RequestBody Student s) {
        return service.update(id, s);
    }

    // Öğrenciyi sil (DELETE /api/students/{id})
    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable Long id) {
        service.delete(id);
    }

    // Öğrenciye ders ekle (POST /api/students/{studentId}/courses/{courseId})
    @PostMapping("/{studentId}/courses/{courseId}")
    public Student addCourseToStudent(@PathVariable Long studentId, @PathVariable Long courseId) {
        return service.addCourse(studentId, courseId);
    }

    // Öğrenciden dersi kaldır (DELETE /api/students/{studentId}/courses/{courseId})
    @DeleteMapping("/{studentId}/courses/{courseId}")
    public Student removeCourseFromStudent(@PathVariable Long studentId, @PathVariable Long courseId) {
        return service.removeCourse(studentId, courseId);
    }
}
