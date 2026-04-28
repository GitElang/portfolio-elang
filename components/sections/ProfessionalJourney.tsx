"use client";
import { FadeInView } from "../ui/FadeInView";

export default function ProfessionalJourney() {
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-5xl mx-auto">
        <FadeInView delay={0.2}>
          <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-16 text-center">
            Professional Journey
          </h2>
        </FadeInView>

        {/* Grid 50/50 yang akan membagi dua di desktop */}
        <div className="grid md:grid-cols-2 gap-0">
          
          {/* KOLOM KIRI: Experience */}
          <div className="md:border-r border-neutral-800 md:pr-12 space-y-12">
            <h3 className="text-xl font-bold text-white mb-8">Experience</h3>
            <div className="space-y-8">
              <FadeInView delay={0.3}>
                <div>
                  <h4 className="text-lg font-bold text-white">Backend / Android Developer</h4>
                  <p className="text-neutral-400 text-sm mb-2">Bangkit Academy | Feb 2024 - Jun 2024</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Engineered robust backend services, integrated RESTful APIs, and led the UI/UX design lifecycle for mobile projects.
                  </p>
                </div>
              </FadeInView>

              <FadeInView delay={0.4}>
                <div>
                  <h4 className="text-lg font-bold text-white">Lecturer Admin Support</h4>
                  <p className="text-neutral-400 text-sm mb-2">Gunadarma University | Feb 2024 - Present</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Optimized administrative workflows and facilitated cross-departmental communication for daily faculty operations.
                  </p>
                </div>
              </FadeInView>
            </div>
          </div>

          {/* KOLOM KANAN: Education */}
          <div className="md:pl-12 mt-12 md:mt-0 space-y-12">
            <h3 className="text-xl font-bold text-white mb-8">Education</h3>
            <div className="space-y-8">
              <FadeInView delay={0.3}>
                <div>
                  <h4 className="text-lg font-bold text-white">Information Systems</h4>
                  <p className="text-neutral-400 text-sm mb-2">Gunadarma University | 2021 - 2025</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Focused on system analysis, database management, and full-stack development methodologies.
                  </p>
                </div>
              </FadeInView>

              <FadeInView delay={0.4}>
                <div>
                  <h4 className="text-lg font-bold text-white">Certified System Analyst</h4>
                  <p className="text-neutral-400 text-sm mb-2">BNSP | 2025 - 2028</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    National professional certification ensuring standardized competence in system analysis and requirements gathering.
                  </p>
                </div>
              </FadeInView>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}