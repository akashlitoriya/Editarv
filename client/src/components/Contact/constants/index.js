import { MdOutlineMailOutline } from "react-icons/md";
import { FaXTwitter, FaInstagram, FaLinkedinIn, FaBehance } from "react-icons/fa6";

export const CONTACT_LINKS = [
    {
        id: 'email',
        icon: MdOutlineMailOutline,
        link: 'mailto:example@example.com'
    },
    {
        id: 'twitter',
        icon: FaXTwitter,
        link: 'https://twitter.com/example'
    },
    {
        id: 'instagram',
        icon: FaInstagram,
        link: 'https://instagram.com/example'
    },
    {
        id: 'linkedin',
        icon: FaLinkedinIn,
        link: 'https://linkedin.com/in/example'
    },
    {
        id: 'behance',
        icon: FaBehance,
        link: 'https://behance.net/example'
    }
];