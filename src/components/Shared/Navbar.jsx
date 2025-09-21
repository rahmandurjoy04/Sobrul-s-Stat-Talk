import { Link, NavLink } from "react-router";
import Logo from "../Logo";


const Navbar = () => {
 


  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/articles"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Articles
        </NavLink>
      </li>
     
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          About
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Contact
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="bg-gradient-to-br from-[#2c3e50] to-[#4a6580]  sticky top-0 z-50 min-w-sm">
      <div className="navbar max-w-11/12 mx-auto px-0 text-white">
        {/* Left (Logo + Mobile Menu) */}
        <div className="navbar-start">
          {/* Mobile Menu */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost p-0 lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-text"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu bg-gradient-to-br from-[#2c3e50] to-[#4a6580] menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-secondary text-text rounded-box w-52"
            >
              {navLinks}
            </ul>
          </div>

          {/* Logo */}
          <Link className="" to="/">
            <Logo></Logo>
          </Link>
         
        </div>

        {/* Center (Links for lg+) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-text text-lg">{navLinks}</ul>
        </div>

        {/* Right (User Info or Login Button) */}
        <div className="navbar-end  gap-2">
         <Link to={'/posts/create'} className="btn">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;