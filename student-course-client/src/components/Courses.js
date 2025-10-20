import React, { useState, useEffect } from "react";
import axios from "axios";

function Courses({ language, text }) {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");

  // Sayfa yüklendiğinde kursları getir
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/courses");
      setCourses(response.data);
    } catch (error) {
      console.error("Dersler getirilemedi:", error);
    }
  };

  const addCourse = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/courses", {
        title,
      });
      setTitle("");
      fetchCourses(); // ekledikten sonra listeyi yenile
    } catch (error) {
      console.error("Ders eklenemedi:", error);
    }
  };

  return (
    <div className="card p-3 shadow-sm">
      <h4 className="text-center mb-3">
        {language === "tr" ? text.tr.courses : text.en.courses}
      </h4>

      <form onSubmit={addCourse} className="mb-3">
        <div className="mb-2">
          <input
            type="text"
            className="form-control"
            placeholder={language === "tr" ? "Ders Adı" : "Course Title"}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-success w-100">
          {language === "tr" ? "Ekle" : "Add"}
        </button>
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>{language === "tr" ? "Ders Adı" : "Course Title"}</th>
          </tr>
        </thead>
        <tbody>
          {courses.length > 0 ? (
            courses.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.title}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2" className="text-center text-muted">
                {language === "tr" ? "Henüz ders yok" : "No courses yet"}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Courses;
