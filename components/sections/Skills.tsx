"use client";
import { FadeInView } from "../ui/FadeInView";
import { 
  SiReact, SiNextdotjs, SiTailwindcss, SiFigma, SiGithub, SiPostgresql, 
  SiFirebase, SiTypescript, SiPhp, SiLaravel, SiAndroid, SiMysql, SiKotlin, SiVite
} from "react-icons/si";

// 1. Definisikan Data Stack dengan Warna Hover Spesifik
const techStack = [
  {
    category: "Frontend",
    items: [
      { icon: SiReact, label: "React", color: "hover:text-[#61DAFB]" },
      { icon: SiNextdotjs, label: "Next.js", color: "hover:text-white" },
      { icon: SiTailwindcss, label: "Tailwind", color: "hover:text-[#06B6D4]" },
      { icon: SiVite, label: "Vite", color: "hover:text-[#646CFF]" },
    ],
  },
  {
    category: "Backend & DB",
    items: [
      { icon: SiPhp, label: "PHP", color: "hover:text-[#777BB4]" },
      { icon: SiLaravel, label: "Laravel", color: "hover:text-[#FF2D20]" },
      { icon: SiFirebase, label: "Firebase", color: "hover:text-[#FFCA28]" },
      { icon: SiMysql, label: "MySQL", color: "hover:text-[#4479A1]" },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { icon: SiFigma, label: "Figma", color: "hover:text-[#F24E1E]" },
      { icon: SiGithub, label: "GitHub", color: "hover:text-white" },
      { icon: SiAndroid, label: "Android", color: "hover:text-[#3DDC84]" },
      { icon: SiKotlin, label: "Kotlin", color: "hover:text-[#7F52FF]" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="py-24 px-6 bg-black relative overflow-hidden">
      {/* Opsional: Background Glow Halus agar suasana lebih immersive */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-sky-950/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <FadeInView delay={0.2}>
          <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-16 text-center">
            Mastered Technologies
          </h2>
        </FadeInView>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {techStack.map((cat, catIdx) => (
            <FadeInView key={cat.category} delay={0.3 + (catIdx * 0.1)}>
              <div className="p-8 rounded-3xl border border-neutral-800 bg-neutral-900/20 backdrop-blur-sm">
                <h3 className="text-neutral-500 text-xs font-semibold tracking-widest uppercase mb-10 text-center">{cat.category}</h3>
                
                <div className="grid grid-cols-2 gap-x-6 gap-y-10">
                  {cat.items.map((item, i) => (
                    <div key={i} className="flex flex-col items-center group relative">
                      
                      {/* 2. Container Ikon dengan Efek Border Berputar saat Hover */}
                      <div className="relative p-[2px] overflow-hidden rounded-2xl group-hover:shadow-[0_0_20px_0_rgba(255,255,255,0.1)] transition-shadow duration-500">
                        
                        {/* Animasi Cahaya Berputar (Pseudo-element Murni via CSS) */}
                        <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#000_0%,#000_40%,#fff_50%,#000_60%,#000_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Kotak Ikon Dalam (Harus Relative z-10 agar di atas animasi) */}
                        <div className="relative z-10 p-5 bg-neutral-950 rounded-2xl border border-neutral-800 group-hover:border-transparent transition-colors duration-300">
                          {/* 3. Ikon dengan Warna Hover Spesifik */}
                          <item.icon className={`w-12 h-12 text-neutral-600 ${item.color} transition-colors duration-300`} />
                        </div>
                      </div>
                      
                      {/* Label (Floating & No-Clip) */}
                      <div className="absolute top-[100px] z-50 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none">
                        <span className="text-xs font-medium text-white bg-neutral-800 px-3.5 py-1.5 rounded-full shadow-2xl border border-neutral-700 whitespace-nowrap">
                          {item.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}