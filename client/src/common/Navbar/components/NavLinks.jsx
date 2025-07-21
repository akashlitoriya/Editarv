import { navLinks } from "@common/Navbar/constants";
import { useNavigate } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { motion } from "motion/react";

const variants = {
  enter: {
    transition: { staggerChildren: 1, delayChildren: 0.2 },
  },
  exit: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const NavLinks = ({ isOpen, toggleMenu }) => {
  const navigate = useNavigate();

  const handleLinkClick = (path) => {
    navigate(path);
    toggleMenu();
  };
  return (
    <section
      className={`w-screen md:w-fit h-screen md:h-full absolute md:static top-0 ${
        isOpen ? "right-0" : "-right-full"
      } transition-all duration-300 z-10`}
    >
      <motion.ul
        variants={variants}
        initial="exit"
        animate={isOpen ? "enter" : "exit"}
        exit="exit"
        className="w-full h-full flex flex-col md:flex-row gap-0 md:gap-4 items-center justify-center bg-black md:bg-transparent"
      >
        {navLinks.map((link) => (
          <motion.li
            key={link.name}
            className="uppercase text-white md:text-black cursor-pointer w-full md:w-fit text-center hover:bg-gray-800 md:hover:bg-transparent p-4 md:p-2 transition-colors duration-300"
            onClick={()=> handleLinkClick(link.path)}
          >
            {link.name}
          </motion.li>
        ))}
      </motion.ul>
      <button
        onClick={toggleMenu}
        className="absolute top-4 right-4 md:hidden text-white cursor-pointer"
      >
        <RxCross2 size={24} />
      </button>
    </section>
  );
};

export default NavLinks;
