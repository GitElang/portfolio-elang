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

        <div className="grid md:grid-cols-2 gap-12 md:gap-0">

          {/* KOLOM KIRI: Experience */}
          <div className="md:border-r border-neutral-800 md:pr-12 space-y-12">
            <h3 className="text-xl font-bold text-white mb-8">Experience</h3>
            <div className="space-y-10">

              {/* PT INFOMEDIA */}
              <FadeInView delay={0.3}>
                <div>
                  <h4 className="text-lg font-bold text-white">
                    Technical Documentation / System Analyst Intern
                  </h4>
                  <p className="text-neutral-400 text-sm mb-4">
                    PT Infomedia | 2026 - Present
                  </p>
                  <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 leading-relaxed">
                    <li>
                      Developed and maintained Standard Maintenance Procedure (SMP)
                      documentation for enterprise applications, supporting
                      operational maintenance and system troubleshooting.
                    </li>
                    <li>
                      Analyzed application workflows, system architecture, and
                      supporting technologies to produce structured technical
                      documentation.
                    </li>
                    <li>
                      Collaborated with developers and technical stakeholders to
                      gather system information, validate technical details, and
                      document application maintenance procedures.
                    </li>
                    <li>
                      Documented application processes, technology stacks,
                      development repositories, deployment workflows, and
                      monitoring procedures.
                    </li>
                    <li>
                      Contributed to improving technical knowledge accessibility
                      and documentation consistency for application maintenance
                      and support activities.
                    </li>
                  </ul>
                </div>
              </FadeInView>

              {/* BANGKIT ACADEMY */}
              <FadeInView delay={0.4}>
                <div>
                  <h4 className="text-lg font-bold text-white">
                    Backend / Android Developer
                  </h4>
                  <p className="text-neutral-400 text-sm mb-4">
                    Bangkit Academy (GoTo) | Feb 2024 - Jun 2024
                  </p>
                  <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 leading-relaxed">
                    <li>
                      Engineered robust backend logic and integrated RESTful APIs
                      to ensure seamless data flow for Android applications.
                    </li>
                    <li>
                      Spearheaded the UI/UX design process, from comprehensive
                      user research and wireframing to iterative usability testing.
                    </li>
                    <li>
                      Participated in the end-to-end app development lifecycle,
                      ensuring scalability from concept to successful deployment.
                    </li>
                    <li>
                      Maintained code quality through collaborative Git version
                      control and rigorous team code reviews.
                    </li>
                  </ul>
                </div>
              </FadeInView>

              {/* GUNADARMA */}
              <FadeInView delay={0.5}>
                <div>
                  <h4 className="text-lg font-bold text-white">
                    Lecturer Admin Support (Part-time)
                  </h4>
                  <p className="text-neutral-400 text-sm mb-4">
                    Gunadarma University | Feb 2024 - Present
                  </p>
                  <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 leading-relaxed">
                    <li>
                      Orchestrated attendance records for 30+ lecturers,
                      developing structured weekly recap reports for faculty management.
                    </li>
                    <li>
                      Facilitated efficient cross-departmental communication to
                      optimize daily faculty operations and workflow.
                    </li>
                    <li>
                      Managed critical administrative documentation, ensuring
                      100% data accuracy and compliance with university standards.
                    </li>
                  </ul>
                </div>
              </FadeInView>

            </div>
          </div>

          {/* KOLOM KANAN: Education */}
          <div className="md:pl-12 mt-12 md:mt-0 space-y-12">
            <h3 className="text-xl font-bold text-white mb-8">Education</h3>
            <div className="space-y-10">

              <FadeInView delay={0.3}>
                <div>
                  <h4 className="text-lg font-bold text-white">
                    Bachelor of Information Systems
                  </h4>
                  <p className="text-neutral-400 text-sm mb-4">
                    Gunadarma University | 2021 - 2025
                  </p>
                  <p className="text-gray-400 text-sm mb-4">
                    GPA: 3.75/4.00
                  </p>
                  <p className="text-gray-400 text-sm mb-4">
                    Focused on software development, web development, and system analysis.
                  </p>
                  <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 leading-relaxed">
                    <li>
                      Developed strong foundational knowledge in System Analysis,
                      Database Design, and the Software Development Life Cycle (SDLC).
                    </li>
                    <li>
                      Built an inventory website catalogue using a full-stack
                      approach (HTML, CSS, PHP, and JavaScript).
                    </li>
                    <li>
                      Applied user-centric design methodologies in mobile
                      application development, focusing on prototyping and UX testing.
                    </li>
                  </ul>
                </div>
              </FadeInView>

              <FadeInView delay={0.4}>
                <div>
                  <h4 className="text-lg font-bold text-white">
                    Certified System Analyst
                  </h4>
                  <p className="text-neutral-400 text-sm mb-4">
                    BNSP | 2025 - 2028
                  </p>
                  <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 leading-relaxed">
                    <li>
                      Nationally accredited certification validating competence
                      in system analysis and requirement gathering.
                    </li>
                    <li>
                      Specialized in translating business requirements into clear
                      technical documentation for development teams.
                    </li>
                  </ul>
                </div>
              </FadeInView>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
