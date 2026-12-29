import { useState } from 'react'

export function StudentCard({ id, name, department }) {
  return (
    <li className="card student-card">
      <h3>{name}</h3>
      <p>{department}</p>
      <p>ID: {id}</p>
    </li>
  )
}

export default function StudentList({ students }) {
  const [showStudents, setShowStudents] = useState(true)
  const visibleStudents = showStudents ? students : []

  return (
    <>
      {visibleStudents.length === 0 ? (
        <p role="status">No students found.</p>
      ) : (
        <ul className="card-grid student-list">
          {visibleStudents.map((student) => <StudentCard key={student.id} {...student} />)}
        </ul>
      )}
      {students.length > 0 && (
        <button type="button" onClick={() => setShowStudents((current) => !current)}>
          {showStudents ? 'Show empty list' : 'Restore student list'}
        </button>
      )}
    </>
  )
}
