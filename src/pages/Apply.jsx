import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Apply() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    // pass data to Review page via state
    navigate("/review", { state: formData });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Apply for College</h2>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px" }}
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px" }}
      />
      <button onClick={handleNext}>Next: Review</button>
    </div>
  );
}

export default Apply;
