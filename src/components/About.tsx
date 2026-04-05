"use client";

import { motion } from "framer-motion";
import Image from "next/image"; 
import aboutimg from "../assets/images/aboutimage.jpg";

export default function About() {
  return (
    <section id="about" className="min-h-screen bg-[#f5f2ed] pt-28 px-6 relative overflow-hidden">
      
      {/* Decorative element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[#a67c52]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-semibold tracking-tight text-center text-gray-800"
        >
          About <span className="text-[#a67c52]">Us</span>
        </motion.h1>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg text-gray-600 text-center max-w-3xl mx-auto leading-relaxed"
        >
          Empowering businesses and individuals through strategic talent 
          acquisition and professional placement on a global scale.
        </motion.p>

        {/* Content */}
        <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
          
          {/* Image Container */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="p-2 bg-white/50 rounded-3xl shadow-sm border border-white/40 overflow-hidden"
          >
            <Image
              src={aboutimg}
              alt="Global Recruitment Solutions"
              className="rounded-2xl shadow-lg grayscale-[20%] hover:grayscale-0 transition-all duration-500 object-cover"
              placeholder="blur" 
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-medium text-gray-800 mb-6 tracking-tight flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#a67c52]"></span>
              Who We Are
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              We are a dedicated consultancy specializing in connecting high-caliber 
              professionals with industry-leading organizations. Our mission is to 
              streamline the hiring process by matching specialized skills with 
              specific business needs, ensuring a seamless fit for both the 
              employer and the candidate.
            </p>

            <p className="text-gray-600 leading-relaxed">
              With a focus on opportunities and placements, 
              we help companies build resilient teams and assist job seekers in 
              finding meaningful roles that align with their expertise and 
              career aspirations.
            </p>
          </motion.div>
        </div>

        <div className="mt-20 border-t border-gray-300/50 w-1/2 mx-auto"></div>
      </div>
    </section>
  );
}