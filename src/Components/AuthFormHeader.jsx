const AuthFormHeader = ({
  title,
  subtitle,
}) => {
  return (
    <div>
      <h1>{title}</h1>

      <p className="auth-subtitle">
        {subtitle}
      </p>
    </div>
  );
};

export default AuthFormHeader;