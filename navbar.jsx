
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        My Notes
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add" className="add-link">
          + Add Note
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
