import React from 'react'
import Projects from '@components/Projects'
import ScrollUpObserver from '@/common/ScrollUpObserver'
import { isMobileDevice } from '@/utils/mobileDevices'

const ProjectsPage = () => {
    const [isSmallDevice, setIsSmallDevice] = React.useState(isMobileDevice(window.innerWidth));

    React.useEffect(() => {
        const handleResize = () => {
            setIsSmallDevice(isMobileDevice(window.innerWidth));
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <>
            {isSmallDevice && (
                <ScrollUpObserver to="/" />
            )}
            <Projects />
        </>
    )
}

export default ProjectsPage
