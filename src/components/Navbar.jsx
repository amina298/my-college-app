import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "20px", backgroundColor: "#ddd" }}>
      <Link to="/" style={{ marginRight: "10px" }}>
        Apply
      </Link>
      <Link to="/review" style={{ marginRight: "10px" }}>
        Review
      </Link>
      <Link to="/submit">Submit</Link>
    </nav>
  );
}

export default Navbar;
