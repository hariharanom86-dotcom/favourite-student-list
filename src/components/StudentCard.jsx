function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function StudentCard({
  student,
  isFavourite = false,
  onAdd,
  onRemove,
  index = 0,
}) {
  return (
    <article
      className="student-card"
      style={{ '--card-index': index }}
    >
      <div className="student-card__top">
        <div className="student-avatar" aria-hidden="true">
          {getInitials(student.name)}
        </div>
        <span className={`status-pill${isFavourite ? ' status-pill--added' : ''}`}>
          {isFavourite ? 'Favourite' : 'Student'}
        </span>
      </div>

      <div className="student-card__body">
        <h2>{student.name}</h2>
        <p className="student-roll">
          <span aria-hidden="true">#</span>
          {student.rollNumber}
        </p>

        <div className="student-details">
          <div className="detail-row">
            <span className="detail-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 2.8 7.3 12 11.7l7.4-3.5V15h2V7.3L12 3Zm-6.7 7.1v5.2L12 18.8l6.7-3.5v-5.2L12 13.7l-6.7-3.6Z" />
              </svg>
            </span>
            <div>
              <span>Course</span>
              <strong>{student.course}</strong>
            </div>
          </div>
          <div className="detail-row">
            <span className="detail-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 2h10a2 2 0 0 1 2 2v16H5V4a2 2 0 0 1 2-2Zm2 4v2h6V6H9Zm0 4v2h6v-2H9Zm0 4v2h6v-2H9Z" />
              </svg>
            </span>
            <div>
              <span>Academic year</span>
              <strong>{student.year}</strong>
            </div>
          </div>
        </div>
      </div>

      {onRemove ? (
        <button
          type="button"
          className="action-button action-button--remove"
          onClick={() => onRemove(student.id)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 7V5h8v2h5v2h-2l-1 12H6L5 9H3V7h5Zm2 0h4V6h-4v1Zm-2 4 1 8h6l1-8H8Z" />
          </svg>
          Remove from Favourite
        </button>
      ) : (
        <button
          type="button"
          className={`action-button${isFavourite ? ' action-button--added' : ''}`}
          disabled={isFavourite}
          onClick={() => onAdd(student)}
        >
          {isFavourite ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9.2 16.2-4-4 1.4-1.4 2.6 2.6 8.2-8.2 1.4 1.4-9.6 9.6Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9L12 2.8Z" />
            </svg>
          )}
          {isFavourite ? 'Added to Favourite' : 'Add to Favourite'}
        </button>
      )}
    </article>
  )
}

export default StudentCard
