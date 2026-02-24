import { useLocation, useNavigate } from "react-router-dom";

function Review() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state || { name: "", email: "" };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Review Your Application</h2>
      <p>
        <strong>Name:</strong> {data.name}
      </p>
      <p>
        <strong>Email:</strong> {data.email}
      </p>

      <button onClick={() => navigate("/submit")}>Submit Application</button>
      <button onClick={() => navigate("/")}>Back to Apply</button>
    </div>
  );
}

export default Review;
