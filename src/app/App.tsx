import { useState, useEffect } from "react";
import {
  Github, Mail, Linkedin, Download, ExternalLink, Phone, Instagram,
  ChevronLeft, ChevronRight, Code2, Smartphone,
  Database, Wrench, GraduationCap, Award,
  MapPin, Menu, X, ArrowRight, Star, Sun, Moon,
  ChevronDown,
} from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────

const profile = {
  name: "Nayla Faradilla Harmen",
  initial: "NH",
  title: "Software Engineering Student",
  focus: "Web & Mobile Development",
  description:
    "A Software Engineering Technology student passionate about building scalable mobile and web applications. Experienced with Flutter, Laravel, and MySQL. Eager to expand my expertise into Artificial Intelligence, IoT, and Data Science, continuously learning to tackle new technical challenges.",
  location: "Indonesia",
  email: "nayy.frh@gmail.com",
  github: "https://github.com/naylafaradillaharmen",
  linkedin: "https://www.linkedin.com/in/nayla-faradilla-harmen",
  phone: "https://wa.me/62895612553220",
  phoneDisplay: "+62 895-6125-53220",
  instagram: "https://instagram.com/naylfrxll",
  instagramDisplay: "@naylfrxll",
  cvUrl: "./cv-nayla-faradilla-harmen.pdf",
};

const skillGroups = [
  {
    category: "Programming",
    icon: Code2,
    colorClass: "text-rose-300",
    items: ["Python", "PHP", "Dart", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Framework",
    icon: Smartphone,
    colorClass: "text-violet-300",
    items: ["Flutter", "Laravel", "Livewire"],
  },
  {
    category: "Database",
    icon: Database,
    colorClass: "text-pink-300",
    items: ["MySQL", "Firebase"],
  },
  {
    category: "Tools",
    icon: Wrench,
    colorClass: "text-fuchsia-300",
    items: ["Git", "GitHub", "Postman", "VS Code", "Arduino IDE", "XAMPP"],
  },
];

const projects = [
  {
    id: 1,
    name: "Astro Secure",
    tagline: "Parental Monitoring & Digital Safety",
    description:
      "A mobile application designed to help parents monitor their children's digital activities, ensuring safety and productivity. It features an integrated activity monitoring system, user management, and seamless data storage through a REST API.",
    tech: ["Flutter", "Laravel", "MySQL", "REST API", "Sanctum", "BLoC", "Provider"],
    responsibilities: [
      "Designed the database architecture and data relations based on application requirements.",
      "Developed a REST API using Laravel for seamless communication between the mobile app and the database.",
      "Implemented API authentication and security using Laravel Sanctum.",
      "Developed data sources, request-response handling, and state management using BLoC and Provider patterns.",
      "Integrated the backend, database, and frontend while assisting in the implementation of several Flutter UI features.",
    ],
    screenshots: [
      {
        label: "Landing Page",
        url: "/astro-secure.png",
        alt: "Landing page screenshot showing app overview",
      },
      {
        label: "Mobile App",
        url: "/astro-mobile.jpeg",
        alt: "Astro Secure Mobile App",
      },
    ],
    github: [
      { label: "GitHub (Laravel)", url: "https://github.com/naylafaradillaharmen/astro-secure-laravel.git" },
      { label: "GitHub (Flutter)", url: "https://github.com/phafizah077-hash/flutter-astro-secure" }
    ],
    apk: null,
    website: null,
    demo: null,
    featured: true,
  },
  {
    id: 2,
    name: "Learnify",
    tagline: "UTBK Online Learning Platform",
    description:
      "A web-based learning platform designed to help students prepare for the UTBK exam through structured and easily accessible study materials. The platform includes an informative landing page and a fully functional learning system built entirely with Laravel Livewire.",
    tech: ["Laravel", "Livewire", "MySQL", "HTML", "CSS", "JavaScript"],
    responsibilities: [
      "Designed the UI/UX for the learning platform and landing page from scratch.",
      "Structured the application's database and data flow architecture.",
      "Developed interactive learning features using Laravel Livewire.",
      "Built a fully responsive landing page and administrative dashboard.",
      "Managed the project's end-to-end implementation from initial design to deployment.",
    ],
    screenshots: [
      {
        label: "Landing Page",
        url: "/learnify-landing.png",
        alt: "Learnify Landing Page",
      },
      {
        label: "Dashboard",
        url: "/learnify-dashboard.png",
        alt: "Learnify Dashboard",
      },
    ],
    github: "https://github.com/naylafaradillaharmen/learnify.git",
    apk: null,
    website: null,
    demo: null,
    featured: true,
  },
  {
    id: 3,
    name: "Underwater Drone Monitoring System",
    tagline: "IoT-Based Water Quality Dashboard",
    description:
      "An IoT-based monitoring system integrated with an underwater drone to track water quality in real-time. The dashboard displays critical sensor data, including pH, TDS, EC, and temperature, transmitted directly from the device to the monitoring system.",
    tech: ["Firebase", "Arduino", "IoT", "Real-Time Dashboard"],
    responsibilities: [
      "Developed a real-time dashboard for monitoring water quality sensor data.",
      "Integrated real-time data transmission from IoT devices to Firebase.",
      "Designed data visualizations to simplify water quality monitoring and analysis.",
      "Assisted in hardware assembly and Arduino sensor integration.",
      "Collaborated in testing the communication system between sensors and the dashboard.",
    ],
    screenshots: [
      {
        label: "Dashboard",
        url: "/aquasense.png",
        alt: "Dashboard monitoring view",
      },
    ],
    github: "https://github.com/naylafaradillaharmen/underwater-drone-monitor.git",
    apk: null,
    website: null,
    demo: null,
    featured: true,
  },
  {
    id: 4,
    name: "Qurban App",
    tagline: "Digital Qurban Management Platform",
    description:
      "A digital platform that streamlines Qurban management, covering participant registration, beneficiary tracking, meat distribution, and automated WhatsApp notifications. The system features QR Code integration to simplify data validation and distribution processes.",
    tech: ["Laravel", "MySQL", "AI-assisted Dev", "QR Code", "WhatsApp API"],
    responsibilities: [
      "Designed and developed the comprehensive administrative dashboard.",
      "Implemented management systems for Qurban participants and beneficiaries.",
      "Integrated QR Code generation and scanning for data validation and distribution tracking.",
      "Connected the system with a WhatsApp Gateway (Fonte) for automated notifications.",
      "Leveraged AI-assisted development tools to accelerate feature implementation and optimize workflows.",
    ],
    screenshots: [
      {
        label: "Platform",
        url: "https://images.unsplash.com/photo-1555421689-491a97ff2040?w=720&h=480&fit=crop&auto=format",
        alt: "Platform preview",
      },
    ],
    github: "https://github.com/naylafaradillaharmen/qurban-management-system.git",
    apk: null,
    website: null,
    demo: null,
    featured: false,
  },
  {
    id: 5,
    name: "Ticketing System",
    tagline: "Digital Ticket Sales & Payment System",
    description:
      "A ticketing application designed for managing ticket sales with various payment methods, including QRIS, bank transfers, and cash payments. The system also supports automatic printing of transaction receipts.",
    tech: ["Laravel", "MySQL", "Payment Integration", "Thermal Printing"],
    responsibilities: [
      "Developed the core ticket transaction management system.",
      "Integrated multiple payment methods including QRIS and bank transfers.",
      "Implemented automated thermal printing features for payment receipts.",
      "Managed transaction data storage and generated comprehensive reports.",
      "Designed an efficient and user-friendly transaction flow.",
    ],
    screenshots: [
      {
        label: "Ticket Selection",
        url: "/ticketing-home.png",
        alt: "Ticket Selection Screen",
      },
      {
        label: "Payment Method",
        url: "/ticketing-payment.png",
        alt: "Payment Method Screen",
      },
    ],
    github: [
      { label: "GitHub (Laravel)", url: "https://github.com/naylafaradillaharmen/ticketing-laravel.git" },
      { label: "GitHub (Flutter)", url: "https://github.com/naylafaradillaharmen/ticketingFlutter" }
    ],
    apk: null,
    website: null,
    demo: null,
    featured: false,
  },
  {
    id: 6,
    name: "Pengaduan Masyarakat",
    tagline: "Public Complaint Management System",
    description:
      "A web-based platform providing a digital channel for citizens to submit reports, aspirations, and public complaints. The system streamlines the recording, management, and follow-up processes of submitted reports.",
    tech: ["Laravel", "MySQL", "HTML", "CSS", "JavaScript"],
    responsibilities: [
      "Designed the database architecture and reporting system structure.",
      "Developed features for report management and complaint follow-ups.",
      "Built the administrative dashboard and public landing page.",
      "Implemented secure user authentication and role-based management.",
      "Managed the full application development lifecycle from planning to implementation.",
    ],
    screenshots: [
      {
        label: "Landing",
        url: "/lapor.png",
        alt: "Application preview",
      },
      {
        label: "Form Pengaduan",
        url: "/lapor-form.png",
        alt: "Form Pengaduan",
      },
    ],
    github: "https://github.com/naylafaradillaharmen/public-complaint-management-system.git",
    apk: null,
    website: null,
    demo: null,
    featured: false,
  },
  {
    id: 7,
    name: "Echoes of Palestine",
    tagline: "Information & Awareness Website",
    description:
      "An informative website created to provide education, news, and awareness regarding the situation in Palestine, presented in an accessible and easily understandable format for the general public.",
    tech: ["HTML", "CSS", "JavaScript", "Laravel"],
    responsibilities: [
      "Designed the website interface and overall user experience.",
      "Developed an informative and fully responsive landing page.",
      "Managed the content structure and information presentation.",
      "Implemented accessible and well-organized information pages.",
      "Optimized website layout and performance across various devices.",
    ],
    screenshots: [
      {
        label: "Website",
        url: "/echoes.png",
        alt: "Website hero section",
      },
    ],
    github: "https://github.com/naylafaradillaharmen/echoes-of-palestine.git",
    apk: null,
    website: null,
    demo: null,
    featured: false,
  },
];

const experiences = [
  {
    title: "Astro Secure",
    subtitle: "Flutter + Laravel",
    period: "2026",
    description:
      "Developed a full-stack mobile application for parental monitoring with token-based authentication using Laravel Sanctum and REST API integration.",
  },
  {
    title: "Learnify",
    subtitle: "Laravel Livewire",
    period: "2025",
    description:
      "Built an end-to-end online learning platform designed for UTBK preparation, fully developed using Laravel Livewire.",
  },
  {
    title: "Underwater Drone Dashboard",
    subtitle: "Firebase + IoT",
    period: "2026",
    description:
      "Developed a real-time water quality monitoring dashboard integrated directly with an Arduino-based underwater drone.",
  },
  {
    title: "Qurban App",
    subtitle: "Laravel + AI + API",
    period: "2026",
    description:
      "Created a digital Qurban management platform featuring QR Code integration and automated WhatsApp notifications via Fonte.",
  },
  {
    title: "Ticketing System",
    subtitle: "Laravel + Payments",
    period: "2026",
    description:
      "Developed a comprehensive ticket sales system with multi-payment integration (QRIS, transfers) and automated thermal printing support.",
  },
  {
    title: "Pengaduan Masyarakat",
    subtitle: "Laravel",
    period: "2025",
    description:
      "Built a web-based public complaint application streamlining citizen reports with secure administrative workflows.",
  },
  {
    title: "Echoes of Palestine",
    subtitle: "Web Development",
    period: "2025",
    description:
      "Designed and developed a fully responsive informational and educational awareness website.",
  },
];

const education = {
  institution: "Politeknik IDN Jonggol",
  degree: "D4",
  program: "Software Engineering Technology",
  period: "2025 – Present",
  status: "Active Student",
};

const certificates = [
  {
    name: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy & OpenEDG",
    year: "2026",
  },
  {
    name: "JavaScript Essentials 2",
    issuer: "Cisco Networking Academy & OpenEDG",
    year: "2026",
  },
];

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-end gap-6 mb-2">
      <div>
        <p
          className="text-xs text-primary uppercase tracking-[0.2em] font-medium mb-2"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          {subtitle}
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold text-foreground"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {title}
        </h2>
      </div>
      <div className="h-px flex-1 bg-border mb-3 hidden sm:block" />
    </div>
  );
}

function TechBadge({ label }: { label: string }) {
  return (
    <span
      className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 whitespace-nowrap"
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      {label}
    </span>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState<number[]>([1]);
  const [tabs, setTabs] = useState<Record<number, string>>({});
  const [screenshots, setScreenshots] = useState<Record<number, number>>({});
  const [scrolled, setScrolled] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllExperiences, setShowAllExperiences] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.15, rootMargin: "-80px 0px -50% 0px" }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const getTab = (id: number) => tabs[id] || "overview";
  const setTab = (id: number, t: string) => setTabs((p) => ({ ...p, [id]: t }));
  const getSS = (id: number) => screenshots[id] || 0;
  const setSS = (id: number, i: number) => setScreenshots((p) => ({ ...p, [id]: i }));

  return (
    <div
      className="min-h-screen bg-background text-foreground relative overflow-x-hidden"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full transition-all duration-700"
          style={{
            background: isDark
              ? "radial-gradient(circle at center, rgba(232,162,184,0.07) 0%, transparent 70%)"
              : "radial-gradient(circle at center, rgba(168,69,104,0.06) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 -left-48 w-96 h-96 rounded-full transition-all duration-700"
          style={{
            background: isDark
              ? "radial-gradient(circle at center, rgba(191,127,170,0.05) 0%, transparent 70%)"
              : "radial-gradient(circle at center, rgba(200,112,152,0.05) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/3 w-72 h-72 rounded-full transition-all duration-700"
          style={{
            background: isDark
              ? "radial-gradient(circle at center, rgba(232,162,184,0.04) 0%, transparent 70%)"
              : "radial-gradient(circle at center, rgba(168,69,104,0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Navbar ────────────────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border bg-background/90 backdrop-blur-xl shadow-[0_1px_20px_rgba(232,162,184,0.06)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollTo("about")}
            className="font-bold text-primary hover:opacity-75 transition-opacity text-lg tracking-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {profile.name.split(" ").map((w) => w[0]).join("")}
            <span className="text-muted-foreground">.</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                  activeSection === id
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={profile.cvUrl}
              download
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-primary/40 text-primary hover:bg-primary/10 transition-all duration-200"
            >
              <Download size={13} />
              Download CV
            </a>
            <button
              onClick={() => setIsDark((v) => !v)}
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsDark((v) => !v)}
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-200"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          <button
              className="text-foreground p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-1">
            {navLinks.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-left px-4 py-2.5 rounded-xl text-sm transition-all ${
                  activeSection === id
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
              >
                {label}
              </button>
            ))}
            <a
              href={profile.cvUrl}
              download
              className="flex items-center gap-2 mt-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-primary/40 text-primary hover:bg-primary/10 transition-all w-fit"
            >
              <Download size={13} />
              Download CV
            </a>
          </div>
        )}
      </nav>

      {/* ── Main ──────────────────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-6 pt-16">

        {/* ── Hero / About ─────────────────────────────────────────────── */}
        <section id="about" className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-24">
          <div className="grid md:grid-cols-[1fr_280px] gap-12 lg:gap-20 items-center">
            <div>
              {/* Status chip */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/25 bg-primary/8 text-primary text-xs font-medium mb-7"
                style={{ background: "rgba(232,162,184,0.08)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Open to Opportunities
              </div>

              {/* Name */}
              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] mb-3"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {profile.name}
              </h1>

              {/* Title */}
              <p className="text-xl font-medium mb-2" style={{ color: "#e8a2b8" }}>
                {profile.title}
              </p>
              <p className="text-muted-foreground text-sm mb-7 flex items-center gap-1.5">
                <MapPin size={13} className="shrink-0" />
                {profile.location}
                <span className="text-border mx-1">·</span>
                {profile.focus}
              </p>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed max-w-xl mb-9 text-[15px]">
                {profile.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 mb-9">
                <button
                  onClick={() => scrollTo("projects")}
                  className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                  style={{
                    background: isDark ? "#e8a2b8" : "#a84568",
                    color: isDark ? "#0d0812" : "#ffffff",
                  }}
                >
                  View Projects
                  <ArrowRight size={14} />
                </button>
                <a
                  href={profile.cvUrl}
                  download
                  className="flex items-center gap-2 px-6 py-3 rounded-full border border-primary/40 text-primary font-medium text-sm hover:bg-primary/10 transition-all duration-200"
                >
                  <Download size={14} />
                  Download CV
                </a>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  <Github size={16} />
                  GitHub
                </a>
                <span className="w-px h-4 bg-border" />
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  <Mail size={16} />
                  Email
                </a>
                <span className="w-px h-4 bg-border" />
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Avatar card */}
            <div className="hidden md:flex flex-col items-center gap-4">
              <div className="relative w-56 h-56">
                {/* Rings */}
                <div
                  className="absolute inset-0 rounded-full border"
                  style={{ borderColor: "rgba(232,162,184,0.15)" }}
                />
                <div
                  className="absolute inset-4 rounded-full border"
                  style={{ borderColor: "rgba(232,162,184,0.08)" }}
                />
                {/* Avatar */}
                <div
                  className="absolute inset-8 rounded-full overflow-hidden flex items-center justify-center"
                  style={{
                    background: isDark
                      ? "linear-gradient(135deg, #261838 0%, #1e1229 50%, #17101f 100%)"
                      : "linear-gradient(135deg, #f4d8e8 0%, #fce8f0 50%, #fdf2f8 100%)",
                    boxShadow: isDark
                      ? "0 0 40px rgba(232,162,184,0.1) inset"
                      : "0 0 40px rgba(168,69,104,0.08) inset",
                  }}
                >
                  <span
                    className="text-4xl font-bold"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      color: isDark ? "rgba(232,162,184,0.55)" : "rgba(168,69,104,0.45)",
                    }}
                  >
                    {profile.initial}
                  </span>
                </div>
                {/* Corner badge */}
                <div
                  className="absolute -bottom-3 -right-3 bg-card border border-border rounded-2xl px-3.5 py-2.5 shadow-xl"
                  style={{ borderColor: "rgba(232,162,184,0.15)" }}
                >
                  <p className="text-muted-foreground text-[10px] mb-0.5">Primary Stack</p>
                  <p
                    className="text-primary text-xs font-medium"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Flutter · Laravel
                  </p>
                </div>
              </div>

              {/* Quick stat chips */}
              <div className="flex flex-col gap-2 w-full">
                {[
                  { label: "Focus Area", value: "Mobile + Web" },
                  { label: "Status", value: "Active Student" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between bg-card border border-border rounded-xl px-4 py-2.5 text-xs"
                  >
                    <span className="text-muted-foreground">{label}</span>
                    <span className="text-foreground font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="flex justify-center mt-16 md:mt-20">
            <button
              onClick={() => scrollTo("skills")}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            >
              <span className="text-xs tracking-widest uppercase" style={{ fontFamily: "'DM Mono', monospace" }}>
                scroll
              </span>
              <div className="w-px h-8 bg-border group-hover:bg-primary/40 transition-colors" />
            </button>
          </div>
        </section>

        {/* ── Skills ───────────────────────────────────────────────────── */}
        <section id="skills" className="py-20">
          <SectionHeader title="Skills" subtitle="Technologies I work with" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {skillGroups.map(({ category, icon: Icon, colorClass, items }) => (
              <div
                key={category}
                className="bg-card border border-border rounded-2xl p-5 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className={`flex items-center gap-2.5 mb-4 ${colorClass}`}>
                  <Icon size={17} />
                  <span className="font-semibold text-sm text-foreground">{category}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full text-xs border border-border text-muted-foreground group-hover:border-primary/20 group-hover:text-foreground transition-all duration-200"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Projects ─────────────────────────────────────────────────── */}
        <section id="projects" className="py-20">
          <SectionHeader title="Projects" subtitle="My recent works" />
          <div className="mt-10 space-y-4">
            {(showAllProjects ? projects : projects.slice(0, 3)).map((project) => {
              const isOpen = expandedProjects.includes(project.id);
              const tab = getTab(project.id);
              const ssIdx = getSS(project.id);

              return (
                <div
                  key={project.id}
                  className={`bg-card border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "border-primary/30 shadow-[0_0_40px_rgba(232,162,184,0.05)]"
                      : "border-border hover:border-primary/20"
                  }`}
                >
                  {/* Project header row */}
                  <button
                    type="button"
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-white/[0.02] transition-colors"
                    onClick={() => {
                      setExpandedProjects((prev) =>
                        isOpen ? prev.filter((id) => id !== project.id) : [...prev, project.id]
                      );
                    }}
                  >
                    <div className="flex items-start gap-3">
                      {project.featured && (
                        <Star
                          size={13}
                          className="text-primary mt-1.5 shrink-0"
                          fill="currentColor"
                        />
                      )}
                      <div>
                        <h3
                          className="text-base md:text-lg font-semibold text-foreground leading-tight"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          {project.name}
                        </h3>
                        <p className="text-muted-foreground text-sm mt-0.5">{project.tagline}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 ml-4">
                      <div className="hidden sm:flex flex-wrap gap-1.5 justify-end">
                        {project.tech.slice(0, 3).map((t) => (
                          <TechBadge key={t} label={t} />
                        ))}
                        {project.tech.length > 3 && (
                          <span
                            className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                            style={{ fontFamily: "'DM Mono', monospace" }}
                          >
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>
                      <ChevronRight
                        size={16}
                        className={`text-muted-foreground transition-transform duration-300 shrink-0 ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {/* Expanded content */}
                  {isOpen && (
                    <div className="border-t border-border">
                      {/* Tabs */}
                      <div className="flex border-b border-border px-6 overflow-x-auto">
                        {(["overview", "responsibilities", "screenshots"] as const).map((t) => (
                          <button
                            key={t}
                            onClick={() => setTab(project.id, t)}
                            className={`px-4 py-3 text-sm capitalize whitespace-nowrap transition-all border-b-2 -mb-px ${
                              tab === t
                                ? "border-primary text-primary font-medium"
                                : "border-transparent text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>

                      <div className="p-5 md:p-6">
                        {/* Overview */}
                        {tab === "overview" && (
                          <div className="space-y-6">
                            <p className="text-muted-foreground leading-relaxed text-sm">
                              {project.description}
                            </p>

                            <div>
                              <p
                                className="text-[11px] text-muted-foreground uppercase tracking-widest mb-3 font-semibold"
                                style={{ fontFamily: "'DM Mono', monospace" }}
                              >
                                Tech Stack
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {project.tech.map((t) => (
                                  <span
                                    key={t}
                                    className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-primary/30 hover:text-primary transition-all"
                                    style={{ fontFamily: "'DM Mono', monospace" }}
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-1">
                              {project.github && (
                                Array.isArray(project.github) ? project.github.map((repo, idx) => (
                                  <a
                                    key={idx}
                                    href={repo.url}
                                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                                  >
                                    <Github size={14} />
                                    {repo.label}
                                  </a>
                                )) : (
                                  <a
                                    href={project.github as string}
                                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                                  >
                                    <Github size={14} />
                                    GitHub
                                  </a>
                                )
                              )}
                              {project.apk && (
                                <a
                                  href={project.apk}
                                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                  <Download size={14} />
                                  Download APK
                                </a>
                              )}
                              {project.website && (
                                <a
                                  href={project.website}
                                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                  <ExternalLink size={14} />
                                  Website
                                </a>
                              )}

                            </div>
                          </div>
                        )}

                        {/* Responsibilities */}
                        {tab === "responsibilities" && (
                          <ul className="space-y-3">
                            {project.responsibilities.map((r, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                                <span
                                  className="w-5 h-5 rounded-full border border-primary/40 text-primary text-[10px] flex items-center justify-center shrink-0 mt-0.5"
                                  style={{ fontFamily: "'DM Mono', monospace" }}
                                >
                                  {i + 1}
                                </span>
                                <span className="leading-relaxed">{r}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Screenshots */}
                        {tab === "screenshots" && (
                          <div className="space-y-3">
                            <div className="relative bg-black/5 dark:bg-white/5 rounded-xl overflow-hidden flex items-center justify-center">
                              <img
                                src={project.screenshots[ssIdx].url}
                                alt={project.screenshots[ssIdx].alt}
                                className="w-full h-auto max-h-[500px] object-contain"
                              />

                              {project.screenshots.length > 1 && (
                                <>
                                  <button
                                    onClick={() => setSS(project.id, Math.max(0, ssIdx - 1))}
                                    disabled={ssIdx === 0}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/75 backdrop-blur-sm rounded-full p-1.5 text-foreground disabled:opacity-25 hover:bg-background/90 transition-all"
                                  >
                                    <ChevronLeft size={16} />
                                  </button>
                                  <button
                                    onClick={() =>
                                      setSS(
                                        project.id,
                                        Math.min(project.screenshots.length - 1, ssIdx + 1)
                                      )
                                    }
                                    disabled={ssIdx === project.screenshots.length - 1}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/75 backdrop-blur-sm rounded-full p-1.5 text-foreground disabled:opacity-25 hover:bg-background/90 transition-all"
                                  >
                                    <ChevronRight size={16} />
                                  </button>
                                </>
                              )}
                            </div>
                            {project.screenshots.length > 1 && (
                              <div className="flex gap-2">
                                {project.screenshots.map((ss, i) => (
                                  <button
                                    key={i}
                                    onClick={() => setSS(project.id, i)}
                                    className={`relative flex-1 aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                                      ssIdx === i
                                        ? "border-primary"
                                        : "border-transparent opacity-40 hover:opacity-65"
                                    }`}
                                  >
                                    <div className="w-full h-full flex items-center justify-center bg-muted/50 border border-border border-dashed">
                                      <span className="text-[10px] text-muted-foreground font-medium px-2 text-center leading-tight">{ss.label}</span>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {projects.length > 3 && (
            <div className="flex justify-center mt-12">
              <button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-primary/30 text-primary hover:bg-primary/5 transition-all text-sm font-medium group"
              >
                {showAllProjects ? "Show Less" : "View More Projects"}
                <ChevronDown
                  className={`transition-transform duration-300 ${
                    showAllProjects ? "rotate-180" : "group-hover:translate-y-0.5"
                  }`}
                  size={16}
                />
              </button>
            </div>
          )}
        </section>

        {/* ── Experience ───────────────────────────────────────────────── */}
        <section id="experience" className="py-20">
          <SectionHeader title="Experience" subtitle="My professional journey" />
          <div className="mt-10 relative">
            <div
              className="absolute left-4 top-4 bottom-4 w-px"
              style={{ background: "rgba(232,162,184,0.12)" }}
            />
            <div className="space-y-6">
              {(showAllExperiences ? experiences : experiences.slice(0, 3)).map((exp, i) => (
                <div key={i} className="pl-12 relative">
                  <div
                    className="absolute left-0 top-2 w-8 h-8 rounded-full border bg-card flex items-center justify-center"
                    style={{ borderColor: "rgba(232,162,184,0.3)" }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: "#e8a2b8" }}
                    />
                  </div>
                  <div className="bg-card border border-border rounded-2xl p-5 hover:border-primary/20 transition-all duration-300">
                    <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                      <div>
                        <h3
                          className="font-semibold text-foreground"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          {exp.title}
                        </h3>
                        <p
                          className="text-primary text-sm mt-0.5"
                          style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                          {exp.subtitle}
                        </p>
                      </div>
                      <span
                        className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full shrink-0"
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {experiences.length > 3 && (
            <div className="flex justify-center mt-12">
              <button
                onClick={() => setShowAllExperiences(!showAllExperiences)}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-primary/30 text-primary hover:bg-primary/5 transition-all text-sm font-medium group"
              >
                {showAllExperiences ? "Show Less" : "View More Experiences"}
                <ChevronDown
                  className={`transition-transform duration-300 ${
                    showAllExperiences ? "rotate-180" : "group-hover:translate-y-0.5"
                  }`}
                  size={16}
                />
              </button>
            </div>
          )}
        </section>

        {/* ── Education ────────────────────────────────────────────────── */}
        <section id="education" className="py-20">
          <SectionHeader title="Education" subtitle="Educational background" />
          <div className="mt-10 max-w-2xl">
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/20 transition-all duration-300">
              <div className="flex items-start gap-5">
                <div
                  className="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(232,162,184,0.08)",
                    borderColor: "rgba(232,162,184,0.2)",
                  }}
                >
                  <GraduationCap size={22} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3
                    className="text-xl font-semibold text-foreground"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {education.institution}
                  </h3>
                  <p className="text-primary text-sm mt-1">{education.degree}</p>
                  <p className="text-muted-foreground text-sm mt-0.5">{education.program}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <span
                      className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {education.period}
                    </span>
                    <span
                      className="text-xs text-primary border border-primary/25 px-2.5 py-1 rounded-full flex items-center gap-1.5"
                      style={{ background: "rgba(232,162,184,0.06)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      {education.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Certificates ─────────────────────────────────────────────── */}
        <section className="py-20">
          <SectionHeader title="Certificates" subtitle="Certifications & achievements" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certificates.map((cert, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-2xl p-5 hover:border-primary/30 transition-all duration-300 group"
              >
                <div
                  className="w-10 h-10 rounded-xl border flex items-center justify-center mb-4 transition-all duration-200 group-hover:scale-105"
                  style={{
                    background: "rgba(232,162,184,0.08)",
                    borderColor: "rgba(232,162,184,0.18)",
                  }}
                >
                  <Award size={18} className="text-primary" />
                </div>
                <p className="font-medium text-foreground text-sm leading-snug mb-3">
                  {cert.name}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs">{cert.issuer}</span>
                  <span
                    className="text-xs text-muted-foreground"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {cert.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────────────── */}
        <section id="contact" className="py-20">
          <SectionHeader title="Contact" subtitle="Let's get in touch" />
          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl">
            {[
              {
                icon: Mail,
                label: "Email",
                value: profile.email,
                href: `mailto:${profile.email}`,
                external: false,
              },
              {
                icon: Github,
                label: "GitHub",
                value: "naylafaradillaharmen",
                href: profile.github,
                external: true,
              },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: "Nayla Faradilla Harmen",
                href: profile.linkedin,
                external: true,
              },
              {
                icon: Phone,
                label: "WhatsApp",
                value: profile.phoneDisplay,
                href: profile.phone,
                external: true,
              },
              {
                icon: Instagram,
                label: "Instagram",
                value: profile.instagramDisplay,
                href: profile.instagram,
                external: true,
              },
            ].map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition-all duration-300 group"
                style={{
                  "--hover-bg": "rgba(232,162,184,0.03)",
                } as React.CSSProperties}
              >
                <div
                  className="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105"
                  style={{
                    background: "rgba(232,162,184,0.07)",
                    borderColor: "rgba(232,162,184,0.18)",
                  }}
                >
                  <Icon size={18} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-muted-foreground text-xs mb-0.5">{label}</p>
                  <p className="text-foreground text-sm font-medium truncate">{value}</p>
                </div>
              </a>
            ))}

            {/* Download CV card — highlighted */}
            <a
              href={profile.cvUrl}
              download
              className="border rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 group"
              style={{
                background: "rgba(232,162,184,0.07)",
                borderColor: "rgba(232,162,184,0.25)",
              }}
            >
              <div
                className="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105"
                style={{
                  background: "rgba(232,162,184,0.15)",
                  borderColor: "rgba(232,162,184,0.35)",
                }}
              >
                <Download size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">Resume</p>
                <p className="text-primary text-sm font-semibold">Download CV</p>
              </div>
            </a>
          </div>
        </section>
      </main>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-border mt-8 py-8 text-center">
        <p
          className="text-muted-foreground text-xs"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          © 2026 {profile.name}
        </p>
      </footer>
    </div>
  );
}
