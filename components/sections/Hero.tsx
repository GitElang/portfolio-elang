"use client";
import { FadeInView } from "../ui/FadeInView";

export default function Hero() {
  // Fungsi dipindahkan ke sini (di dalam komponen, sebelum return)
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center px-6 md:px-12 overflow-hidden">
      
      {/* 1. Background Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg.jpg')" }} 
      />
      
      {/* 2. Overlay Layer */}
      <div className="absolute inset-0 z-0 bg-black/60 backdrop-blur-[2px]" />

      {/* 3. Content Layer */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
        
        <FadeInView delay={0.2}>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none text-white">
            Elang Fadillah.
          </h1>
        </FadeInView>
        
        {/* GARIS PEMISAH */}
        <FadeInView delay={0.3}>
          {/* Mengganti w-150 yang non-standar menjadi w-32 untuk keamanan layout */}
          <div className="w-32 h-px bg-white/50 mx-auto my-8" />
        </FadeInView>

        <FadeInView delay={0.4}>
          <p className="text-xl md:text-2xl text-gray-200 max-w-lg font-light mx-auto">
            Full Stack Developer & UI/UX Designer. 
            <span className="block text-gray-400 mt-2">Crafting digital experiences with precision.</span>
          </p>
        </FadeInView>
        
        <FadeInView delay={0.6}>
          <div className="mt-12 flex justify-center">
            <button 
              onClick={scrollToProjects}
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-all duration-300 transform hover:scale-105"
            >
              View Projects
            </button>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}