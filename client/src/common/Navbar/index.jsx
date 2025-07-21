import { useState } from 'react';
import NavLinks from "@common/Navbar/components/NavLinks";
import { RiMenu3Line } from "react-icons/ri";


const Navbar = () => {
    const[isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }
    const logo = () => (
        <h1>EDITARV</h1>
    )
    return (
        <section className="w-full max-w-7xl h-16 mx-auto px-4 border border-red-600 flex justify-between items-center">
            {logo()}
            <section>
                <NavLinks isOpen={isOpen} toggleMenu={toggleMenu}/>
                <button onClick={toggleMenu} className="md:hidden">
                    <RiMenu3Line size={24} />
                </button>
            </section>

        </section>
    )
}

export default Navbar;
