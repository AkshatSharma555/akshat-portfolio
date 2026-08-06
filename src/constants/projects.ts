export const projectsHeader = {
  badge: "03 — FEATURED WORK",
  title: "Products I've Built.",
  description: "A showcase of scalable full-stack applications, AI integrations, data analytics, and hardware-software ecosystems."
};

export interface ProjectType {
  id: string;
  title: string;
  badge?: string; 
  description: string;
  thumbnail: string; 
  techStack: string[];
  links: {
    github?: string;
    live?: string;
    video?: string;
  };
}

export const projectsData: ProjectType[] = [
  {
    id: "engiverse",
    title: "EngiVerse – Unified Ecosystem",
    badge: "Flagship Product",
    description: "A comprehensive, scalable platform built for engineering students, integrating custom authentication, AI Resume Studio, mock interviewer, collaborative whiteboard (EngiBoard), job listings, and a skill-exchange marketplace.",
    thumbnail: "/images/projects/engiverse.png", 
    techStack: ["React.js", "Node.js", "Socket.io", "MongoDB", "Gemini AI"],
    links: {
      github: "https://github.com/AkshatSharma555/EngiVerse",
      live: "https://engiverse-ten.vercel.app",
      video: "https://youtu.be/29wNNnYij68"
    }
  },
  {
    id: "wordautomate",
    title: "WordAutomate",
    badge: "Productivity Tool",
    description: "An intelligent documentation tool built for SIES GST students to automate lab document creation and PDF generation, significantly reducing repetitive academic work.",
    thumbnail: "/images/projects/wordautomate.png",
    techStack: ["MERN Stack", "PDF Processing", "Microsoft Auth"],
    links: {
      github: "https://github.com/AkshatSharma555/WordAutomate",
      live: "https://word-automate.vercel.app"
    }
  },
  {
    id: "smart-vault",
    title: "Smart Vault OS",
    badge: "Hardware + IoT",
    description: "An AI-powered IoT security system featuring remote unlocking, biometric authentication, and real-time Telegram threat alerts integrated via ESP32.",
    thumbnail: "/images/projects/smart-vault.png",
    techStack: ["ESP32", "Firebase", "Node.js", "React.js", "Telegram API"],
    links: {
      github: "https://github.com/AkshatSharma555/smart-vault-system",
      video: "https://youtu.be/j0hKNxp_IzY?si=qsdx6nrNR4wB1tRW"
    }
  },
  {
    id: "whatsapp-analyzer",
    title: "WhatsApp Chat Analyzer",
    badge: "Data Science & NLP",
    description: "A privacy-focused analytics dashboard that uses Python, NLP, and data visualization to extract insights, sentiment trends, and activity patterns from exported WhatsApp chats.",
    thumbnail: "/images/projects/whatsapp-analyzer.png",
    techStack: ["Python", "Streamlit", "NLP", "Data Visualization"],
    links: {
      github: "https://github.com/AkshatSharma555/whatsapp-chat-analyzer",
      live: "https://whatsapp-chat-analyzer-nvh5sfm45pwjntt3vpgvkk.streamlit.app"
    }
  },
  {
    id: "ai-resume-builder",
    title: "AI Resume Builder",
    badge: "AI Utility",
    description: "A full-stack MERN application that helps users generate ATS-friendly resumes using AI-assisted content generation, with instant PDF export and a clean, intuitive UI.",
    thumbnail: "/images/projects/ai-resume.png",
    techStack: ["MERN Stack", "AI Integration", "PDF Parsing"],
    links: {
      github: "https://github.com/AkshatSharma555/ai-resume-builder",
      live: "https://ai-resume-builder-murex-one.vercel.app"
    }
  },
  {
    id: "my-estate-portal",
    title: "My Estate Portal",
    badge: "Full Stack Portal",
    description: "A modern real estate portfolio management platform featuring a dynamic frontend, project showcases, and a secure admin panel for content management.",
    thumbnail: "/images/projects/my-estate.png",
    techStack: ["MERN Stack", "Cloudinary", "Animated UI"],
    links: {
      github: "https://github.com/AkshatSharma555/my-estate-portal",
      live: "https://my-estate-portal.vercel.app"
    }
  },
  {
    id: "mca-analyzer",
    title: "MCA Analyzer",
    badge: "SIH Project (Round 1)",
    description: "An AI-powered web application developed for the Ministry of Corporate Affairs (MoCA) to analyze large volumes of public feedback on draft legislations using NLP.",
    thumbnail: "/images/projects/mca-analyzer.png",
    techStack: ["AI", "NLP", "Data Analysis", "Dashboard Analytics"],
    links: {
      github: "https://github.com/AkshatSharma555/mca-analyzer",
      video: "https://youtu.be/-Q39cIpNnV8"
    }
  },
  {
    id: "ai-news-summarizer",
    title: "AI News Summarizer",
    badge: "1st Place Ideathon",
    description: "An AI-powered application that fetches top news articles, summarizes them using NLP models, performs sentiment analysis, and supports multilingual output.",
    thumbnail: "/images/projects/ai-news.png",
    techStack: ["FastAPI", "React.js", "Python", "Machine Learning"],
    links: {
      github: "https://github.com/AkshatSharma555/AI-news-summarizer"
    }
  },
  {
    id: "mern-auth",
    title: "MERN Authentication System",
    badge: "Production Backend",
    description: "A production-ready authentication system built using the MERN stack with JWT security, bcrypt hashing, and email verification. Currently integrated into EngiVerse.",
    thumbnail: "/images/projects/mern-auth.png",
    techStack: ["React", "Node.js", "MongoDB", "JWT", "bcrypt"],
    links: {
      github: "https://github.com/AkshatSharma555/mern-authentication-system",
      live: "https://www.linkedin.com/posts/akshat-sharma-6664422b3_mern-nodejs-reactjs-activity-7367873102136934400"
    }
  },
  {
    id: "js-mini-projects",
    title: "JavaScript Mini-Projects",
    badge: "Frontend Core",
    description: "A collection of 17+ interactive frontend projects (Quiz Game, Expense Tracker, Drag & Drop, etc.) built using Vanilla JavaScript, HTML, and CSS.",
    thumbnail: "/images/projects/js-mini.png",
    techStack: ["JavaScript", "HTML5", "CSS3", "DOM Manipulation"],
    links: {
      github: "https://github.com/AkshatSharma555/BasicProjects"
    }
  }
];