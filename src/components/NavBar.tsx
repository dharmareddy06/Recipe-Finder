import { NavLink, useNavigate } from "react-router-dom"
import logo from '../img/cooking.png'

function NavBar() {
  const navigate = useNavigate();
  return (
    <>
        <div className="nav-container">
            <img src={logo} alt="logo" width="60px" height="60px"/>
            <div className="nav-links">
                <NavLink to = '/'>Home</NavLink>
                <NavLink to = '/top'>Top Recipes</NavLink>
                <NavLink to = '/favorite'>Favorite Recipees</NavLink>
            </div>
            <button onClick={() => navigate('login')}>Login</button>
        </div>
    </>
  )
}

export default NavBar