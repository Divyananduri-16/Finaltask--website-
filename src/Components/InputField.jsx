import "./InputField.css";

function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  error,
}) {
  return (
    <div className="input-group">

      {/* Label */}
      <label>{label}</label>

      {/* Input */}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "input-error" : ""}
      />

      {/* Error Message */}
      {error && <p className="error-text">{error}</p>}

    </div>
  );
}

export default InputField;