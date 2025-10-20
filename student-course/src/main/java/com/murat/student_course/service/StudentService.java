package com.murat.student_course.service;

import com.murat.student_course.model.Course;
import com.murat.student_course.model.Student;
import com.murat.student_course.repository.CourseRepository;
import com.murat.student_course.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    // Veritabanına erişmek için repository’leri kullanacağız
    private final StudentRepository studentRepo;
    private final CourseRepository courseRepo;
    
    // Constructor: bu iki repository dışarıdan (Spring tarafından) otomatik verilir
    public StudentService(StudentRepository studentRepo, CourseRepository courseRepo) {
        this.studentRepo = studentRepo;
        this.courseRepo = courseRepo;
    }
    
    // Tüm öğrencileri getirir (SELECT FROM student)
    public List<Student> findAll() {
        return studentRepo.findAll();
    }
    
    // Yeni öğrenci kaydı ekler (INSERT)
    public Student create(Student s) {
        return studentRepo.save(s);
    }
    
    // ID’ye göre öğrenci bulur, yoksa hata fırlatır
    public Student get(Long id) {
        return studentRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("student not found"));
    }
    
     // Var olan öğrenciyi günceller (UPDATE)
    public Student update(Long id, Student payload) {
        Student s = get(id);
        s.setName(payload.getName());
        s.setEmail(payload.getEmail());
        return studentRepo.save(s);
    }
    
    // Öğrenciyi siler (DELETE)
    public void delete(Long id) {
        studentRepo.deleteById(id);
    }
    
    // Öğrenciye ders ekler (student_course tablosuna ilişki eklenir)
    public Student addCourse(Long studentId, Long courseId) {
        Student s = get(studentId);
        Course c = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("course not found"));
        s.getCourses().add(c);
        return studentRepo.save(s);
    }
    
    // Öğrenciden dersi kaldırır (ilişkiyi siler)
    public Student removeCourse(Long studentId, Long courseId) {
        Student s = get(studentId);
        Course c = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("course not found"));
        s.getCourses().remove(c);
        return studentRepo.save(s);
    }
}
