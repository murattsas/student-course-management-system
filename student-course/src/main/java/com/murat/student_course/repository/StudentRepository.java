package com.murat.student_course.repository;

import com.murat.student_course.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByEmail(String email);
}
   // JpaRepository<Student, Long> → Student tablosuyla CRUD işlemlerini otomatik sağladığı için kullanıyoruz.
   // findByEmail → email’e göre arama yapmanı sağlamak için var.
