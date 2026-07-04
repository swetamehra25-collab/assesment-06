import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <nav
        style={{
          padding: "30px",
          background: "#524f4f",
        }}
      >
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "white" : "black",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize:"30px"
          })}
        >
          CryptoDash
        </NavLink>
      </nav>

      <Outlet />
    </>
  );
}

export default Layout;