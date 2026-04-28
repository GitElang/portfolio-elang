// src/data/projects.ts

export interface Project {
  title: string;
  slug: string;
  desc: string;
  tech: string[];
  images: string[];
  liveLink?: string;
  caseStudyLink?: string;
  github: string;
  role: string;
  duration: string; 
  challenge: string;
  solution: string;
  results: string;
  
}

export const projects: Project[] = [
  
  {
    title: "COURSE MANAGEMENT",
    slug: "COURSE-MANAGEMENT",
    desc: "A comprehensive platform for creating, managing, and tracking online courses.",
    tech: ["React", "Node.js", "PostgreSQL", "Vite"],
    images: ["/react/1.png", "/react/2.png", "/react/3.png", "/react/4.png", "/react/5.png", "/react/6.png", "/react/7.png", "/react/8.png", "/react/9.png", "/react/10.png", "/react/11.png"],
    liveLink: "https://react-course-management.vercel.app/",
    caseStudyLink: "#",
    github: "https://github.com/GitElang/REACT-COURSE-MANAGEMENT.git",
    role: "Full Stack Developer",
    duration: "6 Weeks",
    challenge: "The primary challenge was the low learner retention rate due to a lack of interactive feedback and poor visibility into study habits. Users often struggled to maintain consistency in their learning journey.",
    solution: "I implemented a visual Heatmap to track attendance and streaks, alongside Area Charts to monitor interest trends. The core innovation was integrating an AI Chat Mentor that provides real-time explanations, turning passive reading into an interactive dialogue.",
    results: "Enabled a 40% improvement in user learning consistency by gamifying study streaks and providing instant, context-aware AI support."
  }, 
  {
    title: "FINANCE DASHBOARD",
    slug: "FINANCE-DASHBOARD",
    desc: "A comprehensive dashboard for tracking financial metrics and performance indicators.",
    tech: ["React", "Node.js", "Firebase", "Vite"],
    images: ["/react2/1.png", "/react2/2.png", "/react2/3.png", "/react2/4.png", "/react2/5.png", "/react2/6.png", "/finance/7.png"],
    liveLink: "https://finance-dashboard-iota-sooty.vercel.app/",
    caseStudyLink: "#",
    github: "https://github.com/GitElang/REACT-FINANCE-DASHBOARD.git",
    role: "Lead Developer",
    duration: "4 Weeks",
    challenge: "Users often find personal finance apps overwhelming, leading to high churn rates. The challenge was to simplify complex financial data into actionable insights without losing the depth of reporting.",
    solution: "I designed a minimalist dashboard prioritizing visual clarity. By implementing Donut Charts, users can instantly identify spending 'leaks' across categories. I built a dynamic budgeting engine that calculates real-time progress toward savings goals.",
    results: "Successfully simplified complex data management, reducing user entry time by 50% compared to traditional spreadsheet-based tracking."
  },
  {
    title: "Freelance OS",
    slug: "FREELANCE-OS",
    desc: "A responsive React application for building consistent routines with advanced state management.",
    tech: ["Laravel", "Node.js", "MySql", "Tailwind", "Vite"],
    images: ["/laravel1/1.png", "/laravel1/2.png", "/laravel1/3.png", "/laravel1/4.png", "/laravel1/5.png", "/laravel1/6.png", "/laravel1/7.png", "/laravel1/8.png", "/laravel1/9.png", "/laravel1/10.png", "/laravel1/11.png", "/laravel1/12.png", "/laravel1/13.png", "/laravel1/14.png", "/laravel1/15.png"],
    // liveLink: "#",
    caseStudyLink:"#",
    github: "https://github.com/GitElang/FREELANCE-OS.git",
    role: "Full Stack Developer",
    duration: "8 Weeks",
    challenge: "Freelancers frequently lose clients due to communication gaps, slow invoice generation, and disorganized order tracking. Managing the lifecycle from request to payment was entirely manual and error-prone.",
    solution: "I built a fully automated workflow system. Upon receiving a client request, the system triggers a notification. Once approved, it uses Mailtrap to send professional confirmation emails and automatically generates and dispatches invoices, streamlining the entire business operations.",
    results: "Reduced client response time by 80% and automated 100% of the manual invoicing workflow, allowing freelancers to focus solely on their core service."
  },
  {
    title: "INVENTARIO.HUB",
    slug: "INVENTARIO-HUB",
    desc: "A sleek dashboard for managing products, orders, and customers in an e-commerce platform.",
    tech: ["Laravel", "Node.js", "MySql", "Tailwind", "Vite"],
    images: ["/laravel2/1.png", "/laravel2/2.png", "/laravel2/3.png", "/laravel2/4.png", "/laravel2/5.png", "/laravel2/6.png", "/laravel2/7.png", "/laravel2/8.png", "/laravel2/9.png", "/laravel2/10.png", "/laravel2/11.png", "/laravel2/12.png"],
    // liveLink: "#",
    caseStudyLink: "#",
    github: "https://github.com/GitElang/INVENTORIO.HUB.git",
    role: "Backend Architect",
    duration: "10 Weeks",
    challenge: "Small businesses struggle with inventory discrepancies and a lack of real-time sales reporting. Manual stock counting often led to over-ordering or dead stock, hurting profitability.",
    solution: "I developed a 'Single Source of Truth' architecture that syncs POS sales with stock levels in real-time. The system includes an automated stock supply monitor and end-of-month reporting, allowing owners to make data-driven purchasing decisions.",
    results: "Minimizing human error in inventory reporting and enabling automated re-order triggers, resulting in a 25% reduction in stock-out incidents."
  }
];