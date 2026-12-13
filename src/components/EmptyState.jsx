import { Link } from 'react-router-dom'

function EmptyState({ message, actionLabel, actionTo }) {
  return (
    <section className="empty-state" role="status">
      <div className="empty-state__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9L12 2.8Z" />
        </svg>
      </div>
      <h2>{message}</h2>
      {actionLabel && actionTo && (
        <Link className="empty-state__action" to={actionTo}>
          {actionLabel}
        </Link>
      )}
    </section>
  )
}

export default EmptyState
