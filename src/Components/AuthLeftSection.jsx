import heroImg from "../assets/hero.png";
import adminLeftImg from "../assets/admin-left.png";

const AuthLeftSection = ({ variant, heading, text }) => {

  const image = variant === "admin" ? adminLeftImg : heroImg;

  return (
    <div className="auth-left">

      //for bg image
      <img
        src={image}
        alt="auth visual"
        className="auth-bg-image"
      />

      // for overlay content
      <div className="auth-overlay">
        <h2>{heading}</h2>
        <p>{text}</p>
      </div>

    </div>
  );
};

export default AuthLeftSection;