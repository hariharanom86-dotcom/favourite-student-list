import { useStudentContext } from '../context/useStudentContext'
import { students } from '../data/students'
import StudentCard from '../components/StudentCard'

function StudentListPage() {
  const { addFavourite, isFavourite } = useStudentContext()

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Student directory</p>
          <h1>Student List</h1>
          <p className="page-description">
            Discover and save students to your favourite collection.
          </p>
        </div>
        <div className="metric-card" aria-label={`${students.length} total students`}>
          <span className="metric-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm-10 9a6 6 0 0 1 12 0H6Z" />
            </svg>
          </span>
          <div>
            <strong>{students.length}</strong>
            <span>Total Students</span>
          </div>
        </div>
      </header>

      <section className="student-grid" aria-label="Student list">
        {students.map((student, index) => (
          <StudentCard
            key={student.id}
            student={student}
            isFavourite={isFavourite(student.id)}
            onAdd={addFavourite}
            index={index}
          />
        ))}
      </section>
    </div>
  )
}

export default StudentListPage
