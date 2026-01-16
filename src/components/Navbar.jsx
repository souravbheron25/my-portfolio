import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* LEFT ICONS */}
      <div className="nav-left">
        <a href="https://github.com/souravbheron25" target="_blank" rel="noopener noreferrer">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/SouravBheron" target="_blank" rel="noopener noreferrer">
          <FaLinkedin />
        </a>
      </div>

      {/* HAMBURGER */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        <GiHamburgerMenu />
      </div>

      {/* RIGHT LINKS */}
      <div className={`nav-right ${open ? "active" : ""}`}>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
        <a href="#certifications" onClick={() => setOpen(false)}>Certifications</a>
        <a href="#contact" className="hire-btn" onClick={() => setOpen(false)}>Hire Me</a>
      </div>
    </nav>
  );
}
