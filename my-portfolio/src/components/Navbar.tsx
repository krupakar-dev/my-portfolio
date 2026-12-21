import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Education",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B0B1D]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <h1 className="text-white text-3xl font-bold">
            Krupakar
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-10 text-gray-300">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="hover:text-purple-400 transition duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* CV Button */}
          <a
            href="/resume.pdf"
            className="hidden md:block bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg transition"
          >
            Download CV
          </a>

          {/* Mobile Menu */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-[#13132a] rounded-lg p-5">
            <ul className="flex flex-col gap-4 text-gray-300">
              {navLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;