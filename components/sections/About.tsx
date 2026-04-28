"use client";
import { FadeInView } from "../ui/FadeInView";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function About() {
  return (
    <section className="py-24 px-6 bg-neutral-900 border-b border-neutral-800">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        
        {/* Foto: Dengan Efek Shiny Border (Sesuai tema tech stack) */}
        <FadeInView delay={0.2}>
          <div className="group relative p-[3px] overflow-hidden rounded-full w-32 h-32 md:w-40 md:h-40 mb-8 hover:shadow-[0_0_30px_0_rgba(255,255,255,0.1)] transition-all duration-500">
            
            {/* Animasi Cahaya Berputar */}
            <div className="absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#171717_0%,#171717_40%,#ffffff_50%,#171717_60%,#171717_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Container Foto */}
            <div className="relative z-10 w-full h-full rounded-full overflow-hidden bg-neutral-950 border-2 border-neutral-800 group-hover:border-transparent transition-colors duration-300">
              <img 
                src="/elang.png" 
                alt="Elang Fadillah" 
                className="w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" 
              />
            </div>
          </div>
        </FadeInView>

        {/* Deskripsi */}
        <FadeInView delay={0.3}>
          <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-6">About Me</h2>
          <p className="text-xl md:text-2xl leading-relaxed text-gray-200 mb-10">
            Information Systems graduate with a strong foundation in <span className="text-white font-semibold">Full Stack Development, system analysis, and data operations.</span> Passionate about the <span className="text-white font-semibold">Software Development Lifecycle (SDLC)</span> and scalable backend architecture. Proven ability to bridge the gap between technical execution and operational efficiency.
          </p>
        </FadeInView>

        {/* Kontak dengan Interaksi */}
        <FadeInView delay={0.4}>
          <div className="flex gap-6">
            <a 
              href="mailto:elangfadillah7@gmail.com" 
              className="p-4 bg-black rounded-full hover:bg-neutral-800 transition text-white hover:text-white border border-neutral-800 hover:scale-110 duration-300"
            >
              <FaEnvelope size={24} />
            </a>
            <a 
              href="https://wa.me/6285774086586" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 bg-black rounded-full hover:bg-neutral-800 transition text-white hover:text-white border border-neutral-800 hover:scale-110 duration-300"
            >
              <FaWhatsapp size={24} />
            </a>
            <a 
              href="https://www.linkedin.com/in/elang-fadillah" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 bg-black rounded-full hover:bg-neutral-800 transition text-white hover:text-white border border-neutral-800 hover:scale-110 duration-300"
            >
              <FaLinkedin size={24} />
            </a>
            <a 
              href="https://github.com/GitElang" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 bg-black rounded-full hover:bg-neutral-800 transition text-white hover:text-white border border-neutral-800 hover:scale-110 duration-300"
            >
              <FaGithub size={24} />
            </a>
          </div>
        </FadeInView>

      </div>
    </section>
  );
}