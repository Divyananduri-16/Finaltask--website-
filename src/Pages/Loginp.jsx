// import "./Login.css";

// import InputField from "../Components/InputField";
// import Button from "../Components/Button";

// function Login() {
//   return (
//     <div className="login-page">

//       <div className="login-card">

//         {/* Left Section */}

//         <div className="left-panel">

//           <h2>AI Fashion & Styling</h2>

//           <p>
//             Your personal AI stylist for every occasion.
//           </p>

//           <img
//             src="https://images.unsplash.com/photo-1496747611176-843222e1e57c"
//             alt="fashion"
//           />

//         </div>

//         {/* Right Section */}

//         <div className="right-panel">

//           <h1>Welcome Back!</h1>

//           <p className="sub-text">
//             Log in to continue to AI Fashion & Styling
//           </p>

//           <InputField
//             label="Email Address"
//             type="email"
//             placeholder="Enter your email"
//           />

//           <InputField
//             label="Password"
//             type="password"
//             placeholder="Enter your password"
//           />

//           <div className="remember-row">

//             <div className="checkbox-section">
//               <input type="checkbox" />
//               <span>Remember me</span>
//             </div>

//             <p className="forgot-text">
//               Forgot Password?
//             </p>

//           </div>

//           <Button text="Log In" />

//           <div className="divider">
//             <span>or continue with</span>
//           </div>

//           <div className="social-buttons">

//             <button className="social-btn">
//               Google
//             </button>

//             <button className="social-btn">
//               Apple
//             </button>

//           </div>

//           <p className="bottom-text">
//             Don’t have an account?
//             <span> Sign up</span>
//           </p>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Login;

//

// import "./Login.css";

// import { Link } from "react-router-dom";

// import InputField from "../components/InputField";
// import Button from "../components/Button";

// function Login() {
//   return (
//     <div className="page">

//       <div className="card">

//         <div className="left-panel">

//           <h2>AI Fashion & Styling</h2>

//           <p>
//             Welcome back to your AI styling journey.
//           </p>

//         </div>

//         <div className="right-panel">

//           <h1>Login</h1>

//           <p className="sub-text">
//             Continue to your account
//           </p>

//           <InputField
//             label="Email"
//             type="email"
//             placeholder="Enter your email"
//           />

//           <InputField
//             label="Password"
//             type="password"
//             placeholder="Enter your password"
//           />

//           <div className="row">

//             <div>
//               <input type="checkbox" />
//               <span> Remember me</span>
//             </div>

//             <Link to="/forgot-password">
//               Forgot Password?
//             </Link>

//           </div>

//           <Button text="Login" />

//           <p className="bottom-text">

//             Don’t have an account?

//             <Link to="/signup">
//               Sign Up
//             </Link>

//           </p>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Login;