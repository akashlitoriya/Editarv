import React from 'react'
import Pricing from '@components/Pricing'
import ScrollUpObserver from '@/common/ScrollUpObserver'
import { isMobileDevice } from '@/utils/mobileDevices'

const PricingPage = () => {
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
                <ScrollUpObserver to="/services" />
            )}
            <Pricing />
        </>
    )
}

export default PricingPage
