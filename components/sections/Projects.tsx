"use client";
import { useState, useEffect } from "react";
import { projects } from "@/data/projects";
import { FaExternalLinkAlt, FaGithub, FaChevronLeft, FaChevronRight, FaTimes, FaSearchPlus } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  // 1. State untuk Carousel (Mandiri per proyek)
  const [activeIndices, setActiveIndices] = useState(projects.map(() => 0));

  // 2. State untuk Lightbox (Modal Zoom)
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState<number | null>(null);

  // Logika Carousel (Next/Prev)
  const nextSlide = (projIndex: number) => {
    setActiveIndices(prev => prev.map((idx, i) => 
      i === projIndex ? (idx + 1) % projects[projIndex].images.length : idx
    ));
    // Jika lightbox terbuka, update gambar di lightbox
    if (selectedImage && currentProjectIndex === projIndex) {
        const nextIdx = (activeIndices[projIndex] + 1) % projects[projIndex].images.length;
        setSelectedImage(projects[projIndex].images[nextIdx]);
    }
  };

  const prevSlide = (projIndex: number) => {
    setActiveIndices(prev => prev.map((idx, i) => 
      i === projIndex ? (idx - 1 + projects[projIndex].images.length) % projects[projIndex].images.length : idx
    ));
    // Jika lightbox terbuka, update gambar di lightbox
    if (selectedImage && currentProjectIndex === projIndex) {
        const prevIdx = (activeIndices[projIndex] - 1 + projects[projIndex].images.length) % projects[projIndex].images.length;
        setSelectedImage(projects[projIndex].images[prevIdx]);
    }
  };

  // Fungsi untuk membuka Lightbox
  const openLightbox = (projIndex: number, imgPath: string) => {
    setSelectedImage(imgPath);
    setCurrentProjectIndex(projIndex);
    document.body.style.overflow = 'hidden'; // Disable scroll di background
  };

  // Fungsi untuk menutup Lightbox
  const closeLightbox = () => {
    setSelectedImage(null);
    setCurrentProjectIndex(null);
    document.body.style.overflow = 'auto'; // Enable scroll kembali
  };

  // Tutup lightbox dengan tombol ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="projects" className="py-24 px-6 bg-black relative z-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-20 text-center">
          Selected Projects
        </h2>

        <div className="space-y-32">
          {projects.map((proj, index) => (
            <div 
              key={proj.title} 
              className={`flex flex-col gap-12 items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              
              {/* --- IMAGE CAROUSEL ZONE --- */}
              <div className="w-full md:w-1/2 relative group z-20">
                <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-neutral-800 relative bg-neutral-900 shadow-2xl">
                  
                  {/* Gambar Utama (Carousel) */}
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={activeIndices[index]}
                      src={proj.images[activeIndices[index]]}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-full object-cover"
                      alt={proj.title}
                    />
                  </AnimatePresence>

                  {/* Overlay Tombol Zoom (Muncul saat hover di gambar) */}
                  <div 
                    onClick={() => openLightbox(index, proj.images[activeIndices[index]])}
                    className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer z-10"
                  >
                    <FaSearchPlus className="text-white text-5xl opacity-70" />
                  </div>

                  {/* Tombol Navigasi Carousel (Diatas Overlay Zoom) */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevSlide(index); }} 
                    className="absolute left-4 top-1/2 p-3 bg-black/60 hover:bg-black transition rounded-full text-white opacity-0 group-hover:opacity-100 z-30 transform -translate-y-1/2"
                  >
                    <FaChevronLeft size={18} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextSlide(index); }} 
                    className="absolute right-4 top-1/2 p-3 bg-black/60 hover:bg-black transition rounded-full text-white opacity-0 group-hover:opacity-100 z-30 transform -translate-y-1/2"
                  >
                    <FaChevronRight size={18} />
                  </button>
                </div>
              </div>
              
              {/* --- CONTENT ZONE (Teks Tetap Aman) --- */}
              <div className="w-full md:w-1/2 space-y-6 z-10">
                <h3 className="text-3xl font-bold text-white">{proj.title}</h3>
                <p className="text-neutral-400 leading-relaxed text-lg">{proj.desc}</p>
                
                <div className="flex gap-2 flex-wrap">
                  {proj.tech.map(t => (
                    <span key={t} className="px-4 py-1.5 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-white">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
  {/* Tombol View Live (Tampil HANYA jika link ada) */}
  {proj.liveLink && (
    <a 
      href={proj.liveLink} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-sm font-semibold hover:text-white transition group"
    >
      View Live <FaExternalLinkAlt size={12} className="group-hover:translate-x-1 transition-transform"/>
    </a>
  )}

  {/* Tombol Case Study (Tampil SELALU - Wajib) */}
 <a 
  href={`/case-study/${proj.slug}`} // Pastikan ini menggunakan proj.slug
  className="flex items-center gap-2 text-sm font-semibold hover:text-white transition group"
>
  Read Case Study <FaExternalLinkAlt size={12} className="group-hover:translate-x-1 transition-transform"/>
</a>

  {/* Tombol Code (Wajib) */}
  <a 
    href={proj.github} 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center gap-2 text-sm font-semibold hover:text-white transition group"
  >
    Code <FaGithub size={14} className="group-hover:scale-110 transition-transform"/>
  </a>
</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- CUSTOM LIGHTBOX MODAL (Di luar Max-Width agar Full Screen) --- */}
      <AnimatePresence>
        {selectedImage && currentProjectIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4 md:p-12 cursor-pointer"
            onClick={closeLightbox} // Klik background untuk tutup
          >
            {/* Kontainer Gambar Zoom */}
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-full max-h-full cursor-default"
              onClick={(e) => e.stopPropagation()} // Cegah klik gambar ikut nutup
            >
              <img 
                src={selectedImage} 
                alt="Zoomed Project" 
                className="w-auto h-auto max-w-[90vw] max-h-[90vh] rounded-xl shadow-2xl border border-neutral-800 object-contain"
              />

              {/* Tombol Navigasi DI DALAM Mode Zoom (Ini yang kamu mau, King!) */}
              <button 
                onClick={() => prevSlide(currentProjectIndex)} 
                className="absolute left-[-60px] top-1/2 p-4 bg-neutral-800 hover:bg-neutral-700 transition rounded-full text-white transform -translate-y-1/2 shadow-xl"
              >
                <FaChevronLeft size={24} />
              </button>
              <button 
                onClick={() => nextSlide(currentProjectIndex)} 
                className="absolute right-[-60px] top-1/2 p-4 bg-neutral-800 hover:bg-neutral-700 transition rounded-full text-white transform -translate-y-1/2 shadow-xl"
              >
                <FaChevronRight size={24} />
              </button>

              {/* Tombol Tutup (Pojok Kanan Atas) */}
              <button 
                onClick={closeLightbox}
                className="absolute top-[-50px] right-[-50px] p-3 bg-neutral-800 hover:bg-neutral-700 transition rounded-full text-white shadow-xl"
              >
                <FaTimes size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}