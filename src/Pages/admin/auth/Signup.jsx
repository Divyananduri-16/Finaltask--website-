import { Link } from "react-router-dom";
import AuthLayout from "../../../Layout/AuthLayout";
import InputField from "../../../Components/InputField";
import Button from "../../../Components/Button";

function Signup() {
  return (
    <AuthLayout
      title="Create Account"
      description="Join AI Fashion & Styling today."
    >
      <h1>Sign Up</h1>

      <p className="sub-text">
        Create your new account
      </p>

      <InputField
        label="Full Name"
        type="text"
        placeholder="Enter your full name"
      />

      <InputField
        label="Email"
        type="email"
        placeholder="Enter your email"
      />

      <InputField
        label="Password"
        type="password"
        placeholder="Create password"
      />

      <Button text="Create Account" />

      <p className="bottom-text">
        Already have an account?
        <Link to="/admin/login"> Login</Link>
      </p>
    </AuthLayout>
  );
}

export default Signup;