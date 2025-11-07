import { NavLink } from "react-router-dom";
import logo from "../assets/images/logo.webp";
import icon_user from "../assets/icons/icon_user.svg";
import "../assets/css/navbar.scss";

export default function Navbar({ basePath = "", menuItems = [] }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} />
        <p>Medhjani Services</p>
      </div>

      <ul className="menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={`${basePath}/${item.path}`}
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
              end
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="profile">
        <img src={icon_user} />
      </div>
    </nav>
  );
}
