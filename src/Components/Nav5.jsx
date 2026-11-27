
import { NavLink, Link } from 'react-router-dom'

function Nav5() {
  return (
    <header className="navbar">

      <Link to="/" className="nav-logo">
        <span className="logo-icon">L</span>
        <span>learnora<span className="logo-dot">.</span></span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/About">About</NavLink>
        <NavLink to="/Courses">Courses</NavLink>
        <NavLink to="/Syllabus">Syllabus</NavLink>
      </nav>

      <div className="nav-actions">
        <Link to="/Login" className="nav-login">
          Sign in <span>↗</span>
        </Link>
      </div>

    </header>
  )
}

export default Nav5
