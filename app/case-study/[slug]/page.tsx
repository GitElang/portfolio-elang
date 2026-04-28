import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FaTimes, FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[currentIndex];

  if (!project) notFound();

  return (
    <main className="bg-black text-white min-h-screen py-12 px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Top Navigation: Close Button */}
        <div className="flex justify-end">
          <Link 
            href="/#projects" 
            className="p-3 bg-neutral-900 hover:bg-neutral-800 rounded-full text-white transition-all transform hover:scale-110"
            aria-label="Close"
          >
            <FaTimes size={20} />
          </Link>
        </div>

        {/* Hero & Meta Bar */}
        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">{project.title}</h1>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-neutral-800 py-6">
            <div>
              <p className="text-neutral-500 text-[10px] uppercase tracking-widest">Role</p>
              <p className="font-semibold text-sm">{project.role}</p>
            </div>
            <div>
              <p className="text-neutral-500 text-[10px] uppercase tracking-widest">Duration</p>
              <p className="font-semibold text-sm">{project.duration}</p>
            </div>
            <div>
              <p className="text-neutral-500 text-[10px] uppercase tracking-widest">Stack</p>
              <p className="font-semibold text-sm">{project.tech.slice(0, 2).join(', ')}</p>
            </div>
            <div>
              <p className="text-neutral-500 text-[10px] uppercase tracking-widest">Status</p>
              <p className="font-semibold text-sm">{project.liveLink ? 'Live' : 'Internal'}</p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <section className="prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl font-semibold mb-4 text-white">The Challenge</h2>
          <p className="text-neutral-400 leading-relaxed">{project.challenge}</p>
          
          <h2 className="text-2xl font-semibold mb-4 mt-8 text-white">My Solution</h2>
          <p className="text-neutral-400 leading-relaxed">{project.solution}</p>
        </section>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.images.slice(0, 4).map((img, i) => (
            <img 
              key={i} 
              src={img} 
              alt={`${project.title} screenshot ${i + 1}`} 
              className="rounded-2xl border border-neutral-800 hover:border-neutral-600 transition-colors w-full h-auto" 
            />
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-neutral-800">
           {/* Previous Project */}
           <div className="flex flex-col items-start gap-2">
             {projects[currentIndex - 1] ? (
               <>
                 <span className="text-xs text-neutral-500 uppercase tracking-widest">Previous Project</span>
                 <Link href={`/case-study/${projects[currentIndex - 1].slug}`} className="text-lg font-medium hover:text-white transition flex items-center gap-2">
                   <FaArrowLeft size={12} /> {projects[currentIndex - 1].title}
                 </Link>
               </>
             ) : <div />}
           </div>
           
           {/* Next Project */}
           <div className="flex flex-col items-end gap-2 text-right">
             {projects[currentIndex + 1] ? (
               <>
                 <span className="text-xs text-neutral-500 uppercase tracking-widest">Next Project</span>
                 <Link href={`/case-study/${projects[currentIndex + 1].slug}`} className="text-lg font-medium hover:text-white transition flex items-center gap-2">
                   {projects[currentIndex + 1].title} <FaArrowRight size={12} />
                 </Link>
               </>
             ) : <div />}
           </div>
        </div>
      </div>
    </main>
  );
}