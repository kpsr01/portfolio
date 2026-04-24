import { NavLink } from 'react-router-dom'

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    isActive ? 'nav-link nav-link-active' : 'nav-link'

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Primary navigation">
        <NavLink className="brand-link" to="/" end aria-label="Pranav Suhas Konduru home">
          <span className="brand-mark">PK</span>
          <span className="brand-copy">
            <strong>Pranav Konduru</strong>
            <span>CS student + AI builder</span>
          </span>
        </NavLink>

        <div className="nav-links">
          <NavLink className={getLinkClass} to="/" end>
            Home
          </NavLink>
          <NavLink className={getLinkClass} to="/projects">
            Projects
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
