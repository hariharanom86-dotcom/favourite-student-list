import { NavLink } from 'react-router-dom'
import { useStudentContext } from '../context/useStudentContext'

function Navbar() {
  const { favouriteCount } = useStudentContext()

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink className="brand" to="/" aria-label="Favourite Student List home">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <path d="M12 3 2.8 7.3 12 11.7l7.4-3.5V15h2V7.3L12 3Zm-6.7 7.1v5.2L12 18.8l6.7-3.5v-5.2L12 13.7l-6.7-3.6Z" />
            </svg>
          </span>
          <span>
            <strong>StudentHub</strong>
            <small>Directory</small>
          </span>
        </NavLink>

        <nav className="navbar__links" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link${isActive ? ' nav-link--active' : ''}`
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm-10 9a6 6 0 0 1 12 0H6Z" />
            </svg>
            <span>Students</span>
          </NavLink>
          <NavLink
            to="/favourites"
            className={({ isActive }) =>
              `nav-link${isActive ? ' nav-link--active' : ''}`
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9L12 2.8Z" />
            </svg>
            <span>Favourites</span>
            <span className="nav-count" aria-label={`${favouriteCount} favourites`}>
              {favouriteCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
