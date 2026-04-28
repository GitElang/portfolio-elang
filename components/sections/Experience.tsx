"use client";
import { FadeInView } from "../ui/FadeInView";

const experiences = [
  {
    role: "Product Architect",
    company: "Rumah Digital Agency",
    date: "2026 - Present",
    desc: "Memimpin arsitektur web untuk UMKM dan online coach, memastikan skalabilitas dan performa tinggi."
  },
  {
    role: "Full Stack Developer",
    company: "Freelance Projects",
    date: "2024 - 2026",
    desc: "Membangun berbagai dashboard finansial dan aplikasi web menggunakan React, Firebase, dan Tailwind CSS."
  },
];

export default function Experience() {
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <FadeInView delay={0.2}>
          <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-16 text-center">
            Professional Experience
          </h2>
        </FadeInView>

        <div className="relative border-l border-neutral-800 ml-3 space-y-12">
          {experiences.map((exp, index) => (
            <FadeInView key={index} delay={0.3 + index * 0.1}>
              <div className="mb-10 ml-8 p-6 rounded-2xl bg-neutral-900/30 border border-neutral-800 hover:border-neutral-700 transition-all duration-300">
                {/* Titik Timeline */}
                <span className="absolute flex items-center justify-center w-6 h-6 bg-black rounded-full -left-3 ring-8 ring-black">
                  <div className="w-2.5 h-2.5 bg-neutral-600 rounded-full"></div>
                </span>
                
                <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                <p className="text-sm font-medium text-neutral-400 mb-4">{exp.company} | {exp.date}</p>
                <p className="text-gray-300 leading-relaxed text-sm">{exp.desc}</p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}