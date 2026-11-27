import { NavLink } from "react-router-dom";
function Navbar(){
    return(
       <nav>
        <NavLink to="/">Page1</NavLink>{" | "}
        <NavLink to="/Page2">Page2</NavLink>{" | "}
        <NavLink to="/Page3">Page3</NavLink>
       </nav>
    )
}
export default Navbar;