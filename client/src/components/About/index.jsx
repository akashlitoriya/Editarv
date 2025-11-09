import React from "react";
import { motion } from "motion/react";
import AboutImage from '@assets/about.avif';
import DeskSetup from '@assets/Desksetup.avif';
import { ABOUT_CONTENT, EXPERTISE, BRANDS } from "./constants";

const About = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', '#contact');
    }
  };

  return (
    <motion.div 
      className="min-w-screen min-h-screen px-4 h-fit w-full bg-black pb-10 space-y-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.img 
        src={AboutImage} 
        alt="About" 
        className="w-full h-[300px] object-cover"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <section className="max-w-7xl mx-auto space-y-8">
        <motion.h1 
          className="text-center text-2xl text-primary-yellow pt-6 uppercase"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          About
        </motion.h1>
        <motion.section 
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="space-y-4">
            <h1 className="text-md md:text-xl text-primary-yellow leading-7 font-inter">Hii! I Am Atharv Sulakhiya</h1>
            {
              ABOUT_CONTENT.map((content, index) => (
                <p key={index} className="text-primary-white text-sm md:text-lg leading-6 font-inter">{content}</p>
              ))
            }
          </div>
          <div>
            <img src={DeskSetup} alt="Desk Setup" className="mx-auto w-4/5 h-[250px] object-cover rounded-2xl border border-white" />
            <div className="mx-auto w-fit">
              <p className="text-sm md:text-lg text-white text-center w-fit mx-auto">Creative Workspace</p>
              <p className="text-primary-white text-center w-fit mx-auto">Where ideas come to life</p>
            </div>
          </div>
        </motion.section>
        <motion.section 
          id="about-details" 
          className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div 
            className="p-4 md:p-8 bg-gradient-to-b from-[#050505] to-[#202020] border border-[#343434] rounded-2xl space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h1 className="text-primary-yellow text-md md:text-xl uppercase">Location</h1>
            <p className="text-primary-white text-sm md:text-lg">Based in India</p>
          </motion.div>
          <motion.div 
            className="md:col-span-2 p-4 md:p-8 bg-gradient-to-b from-[#050505] to-[#202020] border border-[#343434] rounded-2xl space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h1 className="text-primary-yellow text-md md:text-xl uppercase">Experience</h1>
            <p className="text-primary-white text-sm md:text-lg">Over 5+ years of professional video editing experience</p>
          </motion.div>
          <motion.div 
            className="md:row-span-2 md:col-span-1 p-4 md:p-8 bg-gradient-to-b from-[#050505] to-[#202020] border border-[#343434] rounded-2xl space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h1 className="text-primary-yellow text-md md:text-xl uppercase">Expertise</h1>
            <ul>
              {
                EXPERTISE.map((item, index) => (
                  <li key={index} className="text-primary-white text-sm md:text-lg list-disc ml-5">{item}</li>
                ))
              }
            </ul>
          </motion.div>
          <motion.div 
            className="md:col-span-3 p-4 md:p-8 bg-gradient-to-b from-[#050505] to-[#202020] border border-[#343434] rounded-2xl space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h1 className="text-primary-yellow text-md md:text-xl uppercase">Why work with me?</h1>
            <p className="text-primary-white text-sm md:text-lg">I see every project as an opportunity to blend my creativity with your vision to create something unique and special for the audience u wanted to reach</p>
          </motion.div>
        </motion.section>
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <h1 className="text-md md:text-xl text-primary-yellow uppercase text-center">Client Work</h1>
          <p className="text-sm md:text-lg text-primary-white text-center">I proudly delivered impactful projects for leading brands, turning complex concepts into compelling visuals.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {BRANDS.map((brand, index) => (
              <motion.div 
                key={index} 
                className="flex flex-col items-center space-y-4 p-4 md:p-8 rounded-xl bg-gradient-to-b from-[#050505] to-[#202020] border border-[#343434]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <img src={brand.logo} alt={brand.name} className="w-12 h-12 object-contain rounded-full mx-auto" />
                <div className="space-y-2">
                  <h2 className="text-primary-yellow text-md md:text-xl text-center">{brand.name}</h2>
                  <p className="text-primary-white text-sm md:text-lg">{brand.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
        <motion.section 
          className="flex flex-col items-center space-y-4 p-4 md:p-8 rounded-xl bg-gradient-to-b from-[#050505] to-[#202020] border border-[#343434]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
        >
            <h1 className="text-sm md:text-lg text-primary-white text-center">I am very excited to work next with your ideas.</h1>
            <button onClick={handleContactClick} className="px-6 py-3 w-full bg-primary-yellow text-white text-center font-semibold rounded-lg hover:bg-yellow-600 transition">Get in Touch</button>
        </motion.section>
      </section>
    </motion.div>
  );
};

export default About;
