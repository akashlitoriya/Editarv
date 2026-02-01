import { MdOutlineMailOutline } from "react-icons/md";
import { FaXTwitter, FaInstagram, FaLinkedinIn, FaBehance, FaWhatsapp } from "react-icons/fa6";

export const CONTACT_LINKS = [
    {
        id: 'email',
        icon: MdOutlineMailOutline,
        link: 'mailto:example@example.com'
    },
    {
        id: 'whatsapp',
        icon: FaWhatsapp,
        link: 'https://wa.me/1234567890'
    }
    // {
    //     id: 'twitter',
    //     icon: FaXTwitter,
    //     link: 'https://twitter.com/example'
    // },
    // {
    //     id: 'instagram',
    //     icon: FaInstagram,
    //     link: 'https://instagram.com/example'
    // },
    // {
    //     id: 'linkedin',
    //     icon: FaLinkedinIn,
    //     link: 'https://linkedin.com/in/example'
    // },
    // {
    //     id: 'behance',
    //     icon: FaBehance,
    //     link: 'https://behance.net/example'
    // }
];