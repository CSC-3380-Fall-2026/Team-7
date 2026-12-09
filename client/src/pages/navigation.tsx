import { Link, NavLink, useNavigate } from "react-router-dom";
import "../styles/navigate.css";

function Navigation(){
    const navigate = useNavigate();

    function logout(){
        // When pressing logout, remove all data and send user to login page
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
        navigate("/login");
    }

    return(
        <header className="profile-navbar">
        <Link className="login-logo" to="/">
        <img src="/globetrotter-background.jpg" alt="" />
          Globetrotter<span>.</span>
        </Link>

        <nav className="profile-nav-links">
          {/*When adding new pages if needed, add them here so we can navigate to them from another page*/}
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/discover">Discover</NavLink>
          <NavLink to="/itinerary">Itinerary</NavLink>
          <NavLink to="/budget">Budget</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/squad">Squad</NavLink>
        </nav>

        <button className="logout-button" onClick={logout}>
          Log Out
        </button>
      </header>
    );
}

export default Navigation;