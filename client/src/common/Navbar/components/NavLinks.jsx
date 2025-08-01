import { navLinks } from "@common/Navbar/constants";
import { useNavigate, useLocation } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { motion } from "motion/react";

const containerVariants = {
  enter: {
    transition: { 
      staggerChildren: 0.1, 
      delayChildren: 0.2 
    },
  },
  exit: {
    transition: { 
      staggerChildren: 0.05, 
      staggerDirection: -1 
    },
  },
};

const itemVariants = {
  enter: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  },
};

const NavLinks = ({ isOpen, toggleMenu }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === `/${path}`;
  }

  const handleLinkClick = (path) => {
    navigate(path);
    toggleMenu();
  };
  return (
    <section
      className={`w-screen md:w-fit h-screen md:h-full absolute md:static top-0 ${
        isOpen ? "right-0" : "-right-full"
      } transition-all duration-300 z-50 bg-black md:bg-transparent`}
    >
      <motion.ul
        variants={containerVariants}
        initial="exit"
        animate={ isOpen || window.innerWidth > 768 ? "enter" : "exit" }
        exit="exit"
        className="w-full h-full flex flex-col md:flex-row gap-0 md:gap-4 items-center justify-center font-inter"
      >
        {navLinks.map((link) => (
          <motion.li
            key={link.name}
            variants={itemVariants}
            className={`uppercase cursor-pointer text-sm w-full md:w-fit text-center hover:bg-gray-800 md:hover:text-primary-yellow md:hover:bg-transparent p-4 md:p-2 transition-colors duration-300 ${isActive(link.path) ? "text-primary-yellow" : " text-white"} ${link.name === "Home" ? "hidden" : ""}`}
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
