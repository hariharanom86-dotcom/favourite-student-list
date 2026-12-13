import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="empty-state not-found" role="main">
      <p className="not-found__code">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="empty-state__action" to="/">
        Return to Students
      </Link>
    </section>
  )
}

export default NotFoundPage
