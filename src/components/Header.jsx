import { Link } from "react-router-dom";

function Header() {
  return (
    <nav
      style={{
        backgroundColor: "#2563eb",
        padding: "15px 30px",
      }}
    >
      <ul
        style={{
          display: "flex",
          gap: "20px",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link
            to="/"
            style={{
              textDecoration: "none",
              color: "white",
              fontSize: "18px",
              fontWeight: "500",
            }}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            style={{
              textDecoration: "none",
              color: "white",
              fontSize: "18px",
              fontWeight: "500",
            }}
          >
            About
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            style={{
              textDecoration: "none",
              color: "white",
              fontSize: "18px",
              fontWeight: "500",
            }}
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Header;