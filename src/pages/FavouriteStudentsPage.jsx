import EmptyState from '../components/EmptyState'
import StudentCard from '../components/StudentCard'
import { useStudentContext } from '../context/useStudentContext'

function FavouriteStudentsPage() {
  const { favouriteStudents, favouriteCount, removeFavourite } = useStudentContext()

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Your collection</p>
          <h1>Favourite Students</h1>
          <p className="page-description">
            Students you have saved for quick access.
          </p>
        </div>
        <div className="metric-card metric-card--star" aria-label={`${favouriteCount} favourite students`}>
          <span className="metric-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9L12 2.8Z" />
            </svg>
          </span>
          <div>
            <strong>{favouriteCount}</strong>
            <span>Favourite Students</span>
          </div>
        </div>
      </header>

      {favouriteStudents.length === 0 ? (
        <EmptyState
          message="No favourite students added yet"
          actionLabel="Browse Students"
          actionTo="/"
        />
      ) : (
        <section className="student-grid" aria-label="Favourite student list">
          {favouriteStudents.map((student, index) => (
            <StudentCard
              key={student.id}
              student={student}
              isFavourite
              onRemove={removeFavourite}
              index={index}
            />
          ))}
        </section>
      )}
    </div>
  )
}

export default FavouriteStudentsPage
