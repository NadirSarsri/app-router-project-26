import { useState, useRef } from "react";
import { useAuth } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const formRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    name: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:3500/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    if (response.status === 200) {
      // console.log(data);
      const token = response.headers.get("x-auth-token");
      login(token);
      formRef.current.reset();
      navigate("/profile");
    }
    if (response.status !== 200) {
      console.log(data);
    }
  };
  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <h2>Create Account</h2>
      <div>
        <label>Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={handleChange}
          name="email"
        />
      </div>
      <div>
        <label>Full name</label>
        <input
          type="text"
          value={formData.name}
          name="name"
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Password</label>
        <input
          type="password"
          value={formData.password}
          name="password"
          onChange={handleChange}
        />
      </div>
      <div>
        <button type="submit">Create account</button>
      </div>
    </form>
  );
};

export default Register;
