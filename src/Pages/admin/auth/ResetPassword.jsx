import { Link } from "react-router-dom";
import AuthLayout from "../../../Layout/AuthLayout";
import InputField from "../../../Components/InputField";
import Button from "../../../Components/Button";

function ResetPassword() {
  return (
    <AuthLayout
      title="Reset Password"
      description="Recover your account password."
    >
      <h1>Reset Password</h1>

      <p className="sub-text">
        Enter your email address
      </p>

      <InputField
        label="Email"
        type="email"
        placeholder="Enter your email"
      />

      <Button text="Send Reset Link" />

      <p className="bottom-text">
        Back to
        <Link to="/admin/login"> Login</Link>
      </p>
    </AuthLayout>
  );
}

export default ResetPassword;