package com.murat.student_course.repository;  // kendi paket yapına göre ismin yazacak benimki com.murat.student_course 

import com.murat.student_course.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByTitle(String title);
}
