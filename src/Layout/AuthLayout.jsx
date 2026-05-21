import "./AuthLayout.css";

import AuthLeftSection from "../Components/AuthLeftSection";

const AuthLayout = ({
  children,
  title,
  description,
  variant,
}) => {
  return (
    <div className="auth-page">

      <div className="auth-card">

        <AuthLeftSection
          variant={variant}
          heading={title}
          text={description}
        />

        <div className="auth-right">
          {children}
        </div>

      </div>

    </div>
  );
};

export default AuthLayout;