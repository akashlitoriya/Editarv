import React from 'react'
import { PRICING } from '@components/Pricing/constants'
import Cards from '@components/Services/Cards'
import PriceImg from '@assets/pricing.avif'
import Contact from '../Contact'
import Observer from '@/common/Observer'
import { isMobileDevice } from '@/utils/mobileDevices'

const Pricing = () => {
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
    <div className='min-w-screen min-h-screen w-full h-fit bg-black pb-10 space-y-10'>
      <img src={PriceImg} alt="Pricing" className='w-full h-auto' />
      <section className='max-w-7xl mx-auto p-3 space-y-10'>
        <h1 className='text-center text-2xl md:text-3xl text-primary-yellow'>Price Plans</h1>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 [perspective::1000px] [transform-style:preserve-3d]'>
            {
                PRICING.map((plan) => (
                    <Cards key={plan.id} service={plan}/>
                ))
            }
        </div>
        
      </section>
      <Contact />
    </div>
    {isSmallDevice && (
      <Observer to='/about' />
    )}
    </>
  )
}

export default Pricing
