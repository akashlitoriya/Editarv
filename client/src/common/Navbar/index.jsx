import { useState } from "react";
import { Link } from "react-router-dom";
import NavLinks from "@common/Navbar/components/NavLinks";
import { RiMenu3Line } from "react-icons/ri";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const logo = () => (
    <Link to="/" className="font-inter text-primary-yellow text-md font-semibold tracking-wider">
      EDITARV
    </Link>
  );
  return (
    <section className="fixed top-0 left-0 w-full z-40 bg-black/5 backdrop-blur-2xl">
      <section className="w-full max-w-7xl h-16 mx-auto px-4 flex justify-between items-center bg-transparent">
        {logo()}
        <section>
          <NavLinks isOpen={isOpen} toggleMenu={toggleMenu} />
          <button onClick={toggleMenu} className="md:hidden text-white">
            <RiMenu3Line size={24} />
          </button>
        </section>
      </section>
    </section>
  );
};

export default Navbar;
