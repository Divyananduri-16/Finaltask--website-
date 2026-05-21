import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import AuthLayout from "../../../Layout/AuthLayout";
import InputField from "../../../Components/InputField";
import Button from "../../../Components/Button";

function Login() {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!values.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!values.password) {
      newErrors.password = "Password is required";
    } else if (values.password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
    }

    return newErrors;
  };

  const handleLogin = () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      navigate("/admin/dashboard");
    }
  };

  return (
    <AuthLayout
      title="AI Fashion & Styling"
      description="Welcome back to your AI styling journey."
      variant="admin"
    >
      <h1>Login</h1>

      <p className="sub-text">Continue to your account</p>

      <InputField
        label="Email"
        type="email"
        name="email"
        placeholder="Enter your email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />

      <InputField
        label="Password"
        type="password"
        name="password"
        placeholder="Enter your password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
      />

      <div className="row">
        <div>
          <input type="checkbox" />
          <span> Remember me</span>
        </div>

        <Link to="/admin/reset-password">
          Forgot Password?
        </Link>
      </div>

      <Button text="Login" onClick={handleLogin} />

      <p className="bottom-text">
        Don’t have an account?
        <Link to="/admin/signup"> Sign Up</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;