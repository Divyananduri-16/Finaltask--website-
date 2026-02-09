import { Link, Routes, Route } from "react-router-dom";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Accounts from "./Pages/Accounts";
import Loans from "./Pages/Loans";
import Contact from "./Pages/Contact";

export default function App() {
  return (
    <>
      <nav className="navbar">
      <div className="logo">@MyBank</div>

      <div className="menu">
        <Link to="/">Home</Link>
        <Link to="/accounts">Accounts</Link>
        <Link to="/loans">Loans</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/loans" element={<Loans/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>

      <Footer />
    </>
  );
}

