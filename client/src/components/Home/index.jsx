import React from "react";
import { motion } from "motion/react";
import HeroImg from "@assets/Hero.png";
import Observer from "@/common/Observer";
import { isMobileDevice } from "@/utils/mobileDevices";

const Home = () => {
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
      <div className="w-full h-full pt-16 bg-black flex flex-col items-center justify-center gap-6 z-0 relative">
        {/* Background image with opacity */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${HeroImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.1, // 10% opacity
          }}
        ></div>
        <motion.h1
          initial={{
            scale: 0.8,
            filter: "drop-shadow(0 0 0px #fff) blur(10px)",
          }}
          animate={{
            scale: 1,
            filter: "drop-shadow(0 0 5px #fff) blur(0px)",
          }}
          transition={{
            duration: 1,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="sm:text-8xl text-6xl text-white tracking-wider uppercase relative z-10"
        >
          Editarv
        </motion.h1>
        <motion.p
          initial={{ translateY: -20, scale: 0.8, filter: "blur(10px)" }}
          animate={{ translateY: 0, scale: 1, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
          className="text-primary-yellow text-sm sm:text-lg uppercase relative z-10"
        >
          Motion and 3D works
        </motion.p>
      </div>
      {isSmallDevice && (
        <Observer to="/projects" />
      )}
    </>
  );
};

export default Home;
