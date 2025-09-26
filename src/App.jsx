import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [student, setStudent] = useState(null);
  const [courseStudents, setCourseStudents] = useState([]);
  const [course, setCourse] = useState("");
  const [error, setError] = useState(null);

  // ✅ Fetch all students
  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch students");
        return res.json();
      })
      .then(data => {
        console.log("✅ All students:", data);
        setStudents(data);
      })
      .catch(err => {
        console.error("❌ Error fetching students:", err);
        setError("Cannot connect to backend. Make sure it's running.");
      });
  }, []);

  // ✅ Fetch student by ID
  const getStudentById = (id) => {
    fetch(`http://localhost:5000/students/${id}`)
      .then(res => res.json())
      .then(data => setStudent(data))
      .catch(err => console.error("❌ Error fetching student:", err));
  };

  // ✅ Fetch students by course (query)
  const filterByCourse = () => {
    fetch(`http://localhost:5000/students/filter?course=${course}`)
      .then(res => res.json())
      .then(data => setCourseStudents(data))
      .catch(err => console.error("❌ Error filtering students:", err));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🎓 Students API (React + Vite Frontend)</h1>

      {/* If there's an error */}
      {error && (
        <div style={{ color: "red", marginBottom: "10px" }}>
          {error}
        </div>
      )}

      {/* All Students */}
      <h2>All Students</h2>
      {students.length > 0 ? (
        <ul>
          {students.map(s => (
            <li key={s.id}>
              {s.name} ({s.course})
              <button
                onClick={() => getStudentById(s.id)}
                style={{ marginLeft: "10px" }}
              >
                View Details
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No students found.</p>
      )}

      {/* Student by ID */}
      {student && (
        <div style={{ marginTop: "20px" }}>
          <h2>Student Details</h2>
          <p><b>ID:</b> {student.id}</p>
          <p><b>Name:</b> {student.name}</p>
          <p><b>Course:</b> {student.course}</p>
        </div>
      )}

      {/* Filter by Course */}
      <div style={{ marginTop: "30px" }}>
        <h2>Filter Students by Course</h2>
        <input
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="Enter course (e.g., BSIT)"
        />
        <button onClick={filterByCourse} style={{ marginLeft: "10px" }}>
          Filter
        </button>

        <ul style={{ marginTop: "10px" }}>
          {courseStudents.map(s => (
            <li key={s.id}>{s.name} ({s.course})</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
