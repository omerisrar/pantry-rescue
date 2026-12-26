import { NavLink } from 'react-router'

function Navbar() {
  return (
    <header className="navbar">
      <h2>Pantry Rescue</h2>
      <nav>
        <NavLink to="/">Meals</NavLink> | <NavLink to="/shopping">Shopping List</NavLink>
      </nav>
    </header>
  )
}

export default Navbar