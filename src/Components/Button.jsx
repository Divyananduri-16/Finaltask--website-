import "./Button.css";

function Button({ text,
                type = "button",
                onClick,
}) {
  return (
    <button
      type={type}
      className="custom-button"
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;