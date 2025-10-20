import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function Students({ language, text }) {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [newStudent, setNewStudent] = useState({ name: "", email: "" });

  const apiBase = "http://localhost:8080/api";

  // Tüm öğrencileri getir
  const fetchStudents = () => {
    axios.get(`${apiBase}/students`).then((res) => setStudents(res.data));
  };

  // Tüm dersleri getir (dropdown için)
  const fetchCourses = () => {
    axios.get(`${apiBase}/courses`).then((res) => setCourses(res.data));
  };

  useEffect(() => {
    fetchStudents();
    fetchCourses();
  }, []);

  // Yeni öğrenci ekle
  const handleAddStudent = () => {
    axios.post(`${apiBase}/students`, newStudent).then(() => {
  fetchStudents();
  setNewStudent({ name: "", email: "" });
  toast.success("✅ Öğrenci başarıyla eklendi!");
});

  };

  // Öğrenciye kurs ekle
  const handleAddCourse = (studentId) => {
    if (!selectedCourse) {
      alert("Lütfen bir ders seçin!");
      return;
    }
    axios
  .post(`${apiBase}/students/${studentId}/courses/${selectedCourse}`)
  .then(() => {
    fetchStudents();
    toast.info("📚 Ders eklendi!");
  });

  };

  // Öğrenciden kursu kaldır
  const handleRemoveCourse = (studentId, courseId) => {
    axios
  .delete(`${apiBase}/students/${studentId}/courses/${courseId}`)
  .then(() => {
    fetchStudents();
    toast.warn("🗑️ Ders kaldırıldı!");
  });

  };

  // Öğrenciyi sil
  const handleDelete = (id) => {
    axios.delete(`${apiBase}/students/${id}`).then(() => {
  fetchStudents();
  toast.error("🚫 Öğrenci silindi!");
});

  };

  return (
    <div className="card p-4">
      <h4 className="mb-3">
        {language === "tr" ? text.tr.students : text.en.students}
      </h4>

      {/* Yeni öğrenci formu */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Name"
          className="form-control mb-2"
          value={newStudent.name}
          onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="form-control mb-2"
          value={newStudent.email}
          onChange={(e) =>
            setNewStudent({ ...newStudent, email: e.target.value })
          }
        />
        <button onClick={handleAddStudent} className="btn btn-success w-100">
          {language === "tr" ? "Öğrenci Ekle" : "Add Student"}
        </button>
        <ToastContainer position="bottom-right" autoClose={2000} theme="colored" />

      </div>

      {/* Kurs seçimi */}
      <div className="mb-3">
        <select
          className="form-select"
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          <option value="">{language === "tr" ? "Ders Seçin" : "Select Course"}</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      {/* Öğrenci tablosu */}
      <table className="table table-striped text-center">
        <thead>
          <tr>
            <th>ID</th>
            <th>{language === "tr" ? "İsim" : "Name"}</th>
            <th>Email</th>
            <th>{language === "tr" ? "Dersler" : "Courses"}</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>
                {s.courses && s.courses.length > 0
                  ? s.courses.map((c) => (
                      <div key={c.id} className="mb-1">
                        {c.title}{" "}
                        <button
                          onClick={() => handleRemoveCourse(s.id, c.id)}
                          className="btn btn-sm btn-outline-danger ms-2"
                        >
                          ✖
                        </button>
                      </div>
                    ))
                  : "-"}
              </td>
              <td>
                <button
                  onClick={() => handleAddCourse(s.id)}
                  className="btn btn-sm btn-primary me-2"
                >
                  {language === "tr" ? "Ders Ekle" : "Add Course"}
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="btn btn-sm btn-danger"
                >
                  {language === "tr" ? "Sil" : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
