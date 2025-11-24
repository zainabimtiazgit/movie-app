import {Link} from "react-router-dom"
import "../css/Navbar.css"
function NavBar(){
    return<nav className="navbar">
        <div className="navbar-brand">
            <Link to="/">Movie APP</Link>
        </div>
        <div className="navbar-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/Favourite" className="nav-link">Favourites</Link>
            <Link to="/OfflineMovies" className="nav-link">Offline Movies</Link>
        </div>
    </nav>
}
export default NavBar