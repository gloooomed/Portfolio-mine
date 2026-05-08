import {
  ArrowUpRight,
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  GitPullRequest,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import abhyasIcon from "./assets/project-icons/abhyas.svg";
import astroDenoiseIcon from "./assets/project-icons/astro-denoise.svg";
import schedulifyIcon from "./assets/project-icons/schedulify.svg";

const contact = {
  name: "Abhishek Kumar",
  location: "Kolkata, West Bengal",
  email: "abhisheksingh970824@gmail.com",
  phone: "+91 6202629383",
  linkedin: "https://linkedin.com/in/abhishekkumar1907",
  github: "https://github.com/gloooomed",
};

const navItems = [
  { label: "Projects", id: "projects" },
  { label: "Open Source", id: "open-source" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "Achievements", id: "achievements" },
  { label: "Contact", id: "contact" },
];

const stats = [
  { label: "CGPA", value: "7.99", detail: "through 5th semester" },
  { label: "Projects", value: "3", detail: "full-stack, AI, ML" },
  { label: "Hackathons", value: "2", detail: "finalist finishes" },
  { label: "Cert Hours", value: "114", detail: "security and theory" },
];

const projects = [
  {
    title: "Abhyas",
    subtitle: "AI Interview Preparation Platform",
    status: "Live + GitHub",
    favicon: abhyasIcon,
    summary:
      "A full-stack AI career preparation platform with mock interviews, resume optimization, skills-gap analysis, and persistent session history.",
    bullets: [
      "Built role-specific question generation, ATS-compatible resume rewriting, and personalized skill roadmaps using Groq AI.",
      "Integrated Web Speech API for voice and text interview input, giving candidates a more realistic practice flow.",
      "Architected Supabase authentication, session history, database deduplication, and a rate-limiting hook to prevent redundant in-flight API requests.",
      "Delivered a responsive interface with TailwindCSS, Framer Motion, dark/light theming, smooth Lenis scrolling, and Shadcn/UI components.",
    ],
    stack: ["React", "TypeScript", "Vite", "TailwindCSS", "Groq AI", "Supabase", "Web Speech API", "Framer Motion", "Shadcn/UI"],
    links: [
      { label: "GitHub", href: contact.github },
      { label: "Live", href: "#contact" },
    ],
  },
  {
    title: "Schedulify",
    subtitle: "Multi-Tenant College Schedule Management SaaS",
    status: "GitHub",
    favicon: schedulifyIcon,
    summary:
      "A SaaS platform where colleges self-host isolated schedule data in separate Supabase projects identified by short college IDs.",
    bullets: [
      "Designed role-based dashboards for admins, faculty, and students around real college timetable operations.",
      "Built a guided setup wizard for one-time college onboarding and schema provisioning through SQL migrations.",
      "Incorporated Groq AI to parse uploaded schedule files and detect timetable conflicts automatically.",
      "Implemented dynamic Supabase client selection plus college registry lookup so one deployment serves many institutions without data crossover.",
    ],
    stack: ["React", "TypeScript", "Vite", "Supabase", "Groq AI", "PostgreSQL", "Row-Level Security"],
    links: [{ label: "GitHub", href: contact.github }],
  },
  {
    title: "Astronomical Image Denoising",
    subtitle: "Self-Supervised Deep Learning",
    status: "GitHub",
    favicon: astroDenoiseIcon,
    summary:
      "A Noise2Void-based denoising pipeline for raw telescope imagery that avoids clean ground-truth labels.",
    bullets: [
      "Contributed to a self-supervised denoising workflow for noisy astronomical datasets.",
      "Led data collection and preprocessing with patch extraction, normalization, and overlapping tiling strategies.",
      "Assisted U-Net optimization to improve denoising accuracy and training stability.",
      "Added early stopping practices to reduce overfitting during model training.",
    ],
    stack: ["Python", "PyTorch", "Noise2Void", "U-Net", "Image preprocessing", "Evaluation"],
    links: [{ label: "GitHub", href: contact.github }],
  },
];

const skills = [
  { group: "Languages", icon: Code2, items: ["C++", "Python", "Java", "TypeScript"] },
  { group: "Core Concepts", icon: BookOpen, items: ["Data Structures & Algorithms (Java)", "Object-Oriented Programming"] },
  { group: "Frontend", icon: Sparkles, items: ["React", "HTML", "CSS", "TailwindCSS", "Vite", "Framer Motion", "Shadcn/UI"] },
  { group: "Backend & Database", icon: Database, items: ["Node.js", "Express", "MySQL", "PostgreSQL", "Supabase"] },
  { group: "AI & APIs", icon: BrainCircuit, items: ["Groq AI", "Web Speech API", "PyTorch"] },
  { group: "Tools & Platforms", icon: ShieldCheck, items: ["Git", "GitHub", "Linux", "VS Code", "Vim", "Vercel"] },
];

const openSourceHighlights = [
  {
    title: "GateQuest",
    label: "Merged PR #59",
    date: "Apr 14, 2026",
    icon: GitPullRequest,
    summary:
      "Fixed Supabase timestamp parsing as UTC in DonorList, improving date consistency for the GateQuest project.",
    href: "https://github.com/Razen04/GateQuest/pull/59",
    linkLabel: "View Pull Request",
  },
  {
    title: "GSSoC 2026",
    label: "Accepted Contributor / Mentee",
    icon: Award,
    summary:
      "Selected for GirlScript Summer of Code 2026 across the Open Source Track and AI / Agents Track.",
    href: "https://gssoc.girlscript.org",
    linkLabel: "Program Website",
  },
];

const education = [
  {
    degree: "B.Tech in CST",
    institute: "Institute of Engineering and Management, Kolkata",
    score: "7.99 CGPA (5th sem)",
    year: "2023 - 2027",
  },
  {
    degree: "Senior Secondary (XII)",
    institute: "Model Institute, Ara (BSEB)",
    score: "76.8%",
    year: "2022",
  },
  {
    degree: "Secondary (X)",
    institute: "MS High School Kuiyan Ekawana (BSEB)",
    score: "77.8%",
    year: "2019",
  },
];

const activities = [
  "Finalist, Hackforge 24hr Hackathon - CodeClub JUSL, SRIJAN 2026, Jadavpur University (Apr 2026).",
  "Prototype Refinement Finalist, Gen AI Exchange Hackathon 2025 - Google Cloud & Hack2Skill.",
  "NTSE Scholar - National Talent Search Examination.",
];

const certifications = [
  "Applied Cryptography - University of Colorado System - 40 hours - 2025 (Coursera)",
  "Advanced System Security Topics - University of Colorado System - 15 hours - 2024 (Coursera)",
  "Cyber Security Fundamentals - University of London - 21 hours - 2025 (Coursera)",
  "Information Theory - The Chinese University of Hong Kong - 38 hours - 2025 (Coursera)",
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.body.style.background = isDark ? "#000000" : "#f7f4ee";
  }, [isDark, theme]);

  return (
    <div className={`theme-root theme-${theme} min-h-screen bg-porcelain text-ink transition-colors duration-500`}>
      <motion.div className="fixed left-0 top-0 z-50 h-1 bg-ember" style={{ width: progressWidth }} />
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-porcelain/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="flex items-center gap-3 font-semibold" aria-label="Abhishek Kumar home">
            <span className="grid size-10 place-items-center rounded-md bg-ink text-sm text-porcelain">AK</span>
            <span className="hidden sm:block">Abhishek Kumar</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a key={item.id} className="nav-link" href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle theme={theme} onToggle={() => setTheme((value) => (value === "dark" ? "light" : "dark"))} />
            <IconLink href={contact.github} label="GitHub" icon={Github} />
            <IconLink href={contact.linkedin} label="LinkedIn" icon={Linkedin} />
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle theme={theme} onToggle={() => setTheme((value) => (value === "dark" ? "light" : "dark"))} />
            <button
              className="icon-button"
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsOpen((value) => !value)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        {isOpen && (
          <div className="border-t border-ink/10 px-5 pb-5 md:hidden">
            <div className="grid gap-2 pt-3">
              {navItems.map((item) => (
                <a key={item.id} className="mobile-nav-link" href={`#${item.id}`} onClick={() => setIsOpen(false)}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="home">
        <section className={`${isDark ? "bg-black text-white" : "bg-porcelain text-ink"}`}>
          <div className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl items-center px-5 py-20 sm:px-8">
            <motion.div className="max-w-4xl" initial="hidden" animate="show" transition={{ duration: 0.7, ease: "easeOut" }} variants={fadeUp}>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-ember">Hi, my name is</p>
              <h1 className={`mt-8 text-balance text-6xl font-black leading-[0.9] tracking-normal sm:text-7xl lg:text-8xl ${isDark ? "text-white" : "text-ink"}`}>
                Abhishek Kumar<span className="text-ember">.</span>
              </h1>
              <p className={`mt-8 max-w-4xl text-balance text-4xl font-black leading-[1.05] sm:text-5xl lg:text-6xl ${isDark ? "text-white/35" : "text-ink/45"}`}>
                Full-stack Developer & ML Enthusiast
              </p>
              <p className={`mt-10 max-w-3xl text-pretty text-lg font-medium leading-8 sm:text-xl ${isDark ? "text-white/70" : "text-ink/70"}`}>
                Full-stack developer and CS undergrad at IEM Kolkata, turning AI APIs and modern web tech into real, deployed products - from multi-tenant SaaS to deep learning pipelines.
              </p>
              <div className="mt-14 flex flex-wrap gap-4">
                <a className={`inline-flex min-h-14 items-center gap-3 rounded-md px-8 py-4 text-base font-black shadow-sm transition hover:-translate-y-0.5 hover:bg-ember ${isDark ? "bg-[#f7f7f7] text-black" : "bg-ink text-porcelain"}`} href="#projects">
                  View My Work
                  <ArrowRight size={19} />
                </a>
                <a className={`inline-flex min-h-14 items-center rounded-md border px-8 py-4 text-base font-black transition hover:-translate-y-0.5 ${isDark ? "border-white/20 text-white hover:border-white/45 hover:bg-white/5" : "border-ink/15 text-ink hover:border-ink/35 hover:bg-ink/5"}`} href={`mailto:${contact.email}`}>
                  Get In Touch
                </a>
              </div>
              <div className="mt-12 flex items-center gap-7">
                <a className={`transition ${isDark ? "text-white/45 hover:text-white" : "text-ink/45 hover:text-ink"}`} href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                  <Github size={22} />
                </a>
                <a className={`transition ${isDark ? "text-white/45 hover:text-white" : "text-ink/45 hover:text-ink"}`} href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                  <Linkedin size={22} />
                </a>
                <a className={`transition ${isDark ? "text-white/45 hover:text-white" : "text-ink/45 hover:text-ink"}`} href={`mailto:${contact.email}`} aria-label="Email" title="Email">
                  <Mail size={22} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <Section className="pt-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="metric-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.06 }}
              >
                <p className="text-3xl font-black">{stat.value}</p>
                <p className="mt-1 font-semibold">{stat.label}</p>
                <p className="mt-2 text-sm text-ink/60">{stat.detail}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Selected Work" title="Projects That Show Product Thinking And Engineering Depth">
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                className="project-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
              >
                <img className="mb-5 size-12 rounded-md shadow-sm" src={project.favicon} alt="" aria-hidden="true" />
                <div className="mb-5">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-ink/45">{project.status}</p>
                  <h3 className="mt-2 text-2xl font-black">{project.title}</h3>
                  <p className="mt-1 font-semibold text-tide">{project.subtitle}</p>
                  <p className="mt-4 text-sm leading-6 text-ink/70">{project.summary}</p>
                </div>
                <ul className="space-y-3 text-sm leading-6 text-ink/70">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ember" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a key={link.label} className="small-button" href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                      {link.label === "GitHub" ? <Github size={16} /> : <ExternalLink size={16} />}
                      {link.label}
                    </a>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="open-source" eyebrow="Open Source" title="Contributions And Program Selection">
          <div className="grid gap-5 lg:grid-cols-2">
            {openSourceHighlights.map((item, index) => (
              <motion.article
                key={item.title}
                className="feature-panel"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-md bg-ink text-porcelain">
                      <item.icon size={21} />
                    </span>
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.2em] text-ember">{item.label}</p>
                      <h3 className="mt-1 text-2xl font-black">{item.title}</h3>
                    </div>
                  </div>
                  {item.date && <span className="shrink-0 text-right text-sm font-semibold text-ink/45">{item.date}</span>}
                </div>
                <p className="max-w-2xl text-sm leading-6 text-ink/70">{item.summary}</p>
                <a className="small-button mt-6" href={item.href} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} />
                  {item.linkLabel}
                </a>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="skills" eyebrow="Technical Range" title="A Practical Stack For Building, Shipping, And Learning Fast">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.group}
                className="skill-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-md bg-ink text-porcelain">
                    <skill.icon size={20} />
                  </span>
                  <h3 className="text-lg font-black">{skill.group}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Education" title="Academic Foundation">
          <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-lift">
            <div className="grid grid-cols-[1.1fr_1.4fr_0.8fr_0.7fr] gap-4 bg-ink px-5 py-4 text-sm font-bold text-porcelain max-md:hidden">
              <span>Degree</span>
              <span>Institute / Board</span>
              <span>CGPA / %</span>
              <span>Year</span>
            </div>
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                className="education-row"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div>
                  <p className="table-label">Degree</p>
                  <p className="font-bold">{item.degree}</p>
                </div>
                <div>
                  <p className="table-label">Institute / Board</p>
                  <p>{item.institute}</p>
                </div>
                <div>
                  <p className="table-label">CGPA / %</p>
                  <p>{item.score}</p>
                </div>
                <div>
                  <p className="table-label">Year</p>
                  <p>{item.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="achievements" eyebrow="Achievements" title="Proof Of Drive Beyond Coursework">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="feature-panel">
              <div className="mb-5 flex items-center gap-3">
                <Trophy className="text-ember" />
                <h3 className="text-xl font-black">Extra Curricular Activities</h3>
              </div>
              <ul className="space-y-4">
                {activities.map((activity) => (
                  <li className="timeline-item" key={activity}>
                    {activity}
                  </li>
                ))}
              </ul>
            </div>
            <div className="feature-panel">
              <div className="mb-5 flex items-center gap-3">
                <Award className="text-tide" />
                <h3 className="text-xl font-black">Certifications</h3>
              </div>
              <ul className="space-y-4">
                {certifications.map((certification) => (
                  <li className="timeline-item" key={certification}>
                    {certification}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <section id="contact" className={`${isDark ? "bg-black text-porcelain" : "bg-porcelain text-ink"} py-20 sm:py-24`}>
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="section-eyebrow text-ember">Contact</p>
              <h2 className="mt-3 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">Let’s Build Something Useful.</h2>
              <p className={`mt-5 max-w-2xl text-lg leading-8 ${isDark ? "text-porcelain/70" : "text-ink/70"}`}>
                I’m open to internships, collaborative projects, and roles where full-stack engineering, AI product work, and strong learning velocity matter.
              </p>
            </motion.div>
            <motion.div className="contact-panel" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <ContactRow icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} isDark={isDark} />
              <ContactRow icon={Phone} label="Phone" value={contact.phone} href={`tel:${contact.phone.replace(/\s/g, "")}`} isDark={isDark} />
              <ContactRow icon={Linkedin} label="LinkedIn" value="linkedin.com/in/abhishekkumar1907" href={contact.linkedin} isDark={isDark} />
              <ContactRow icon={Github} label="GitHub" value="github.com/gloooomed" href={contact.github} isDark={isDark} />
              <ContactRow icon={MapPin} label="Location" value={contact.location} isDark={isDark} />
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  className = "",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {(eyebrow || title) && (
          <motion.div className="mb-10 max-w-3xl" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} variants={fadeUp}>
            {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
            {title && <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">{title}</h2>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}

function IconLink({ href, label, icon: Icon }: { href: string; label: string; icon: typeof Github }) {
  return (
    <a className="icon-button" href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
      <Icon size={19} />
    </a>
  );
}

function ThemeToggle({ theme, onToggle }: { theme: "dark" | "light"; onToggle: () => void }) {
  const isDark = theme === "dark";

  return (
    <motion.button
      className="icon-button"
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      onClick={onToggle}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.94 }}
    >
      {isDark ? <Moon size={19} /> : <Sun size={19} />}
    </motion.button>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  isDark,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
  isDark: boolean;
}) {
  const content = (
    <>
      <span className={`grid size-11 shrink-0 place-items-center rounded-md text-ember ${isDark ? "bg-white/10" : "bg-ink/5"}`}>
        <Icon size={20} />
      </span>
      <span className="min-w-0">
        <span className={`block text-sm ${isDark ? "text-porcelain/50" : "text-ink/50"}`}>{label}</span>
        <span className={`block break-words font-semibold ${isDark ? "text-porcelain" : "text-ink"}`}>{value}</span>
      </span>
      {href && <ArrowUpRight className={`ml-auto shrink-0 ${isDark ? "text-porcelain/45" : "text-ink/40"}`} size={18} />}
    </>
  );

  if (href) {
    return (
      <a className="contact-row" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }

  return <div className="contact-row">{content}</div>;
}

export default App;
