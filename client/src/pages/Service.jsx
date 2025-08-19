import Services from '@components/Services'
import React from 'react'
import ScrollUpObserver from '@/common/ScrollUpObserver'
import { isMobileDevice } from '@/utils/mobileDevices'

const Service = () => {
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
        <ScrollUpObserver to="/projects" />
      )}
      <Services />
    </>
  )
}

export default Service
