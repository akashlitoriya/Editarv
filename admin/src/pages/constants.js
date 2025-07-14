import { IoMdAddCircle } from "react-icons/io";
import { IoListCircle } from "react-icons/io5";
export const tabs = [
    {
        id: 'create-project',
        redirect: 'create-project',
        icon: IoMdAddCircle,
        title: 'Add Project'
    },
    {
        id: 'list-projects',
        redirect: 'projects',
        icon: IoListCircle,
        title: 'Projects'
    }
];

