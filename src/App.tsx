import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Activity,
  Server,
  Database,
  ShieldCheck,
  Code2,
  Brain,
  LayoutGrid,
  Wrench,
  Check,
  Trophy,
  Sparkles,
  GraduationCap,
  GitBranch,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import abhyasIcon from "./assets/project-icons/abhyas-logo.png";
import schedulifyIcon from "./assets/project-icons/schedulify-logo.svg";
import freshscanIcon from "./assets/project-icons/freshscan-logo.png";
import intelliscrapeIcon from "./assets/project-icons/intelliscrape-logo.png";
import resumePdf from "./assets/cv.pdf";
import reactIcon from "./assets/tech-icons/react.svg";
import typescriptIcon from "./assets/tech-icons/typescript.svg";
import javascriptIcon from "./assets/tech-icons/javascript.svg";
import javaIcon from "./assets/tech-icons/java.svg";
import nodejsIcon from "./assets/tech-icons/nodejs.svg";
import postgresqlIcon from "./assets/tech-icons/postgresql.svg";
import supabaseIcon from "./assets/tech-icons/supabase.svg";
import tailwindcssIcon from "./assets/tech-icons/tailwindcss.svg";
import gitIcon from "./assets/tech-icons/git.svg";
import linuxIcon from "./assets/tech-icons/linux.svg";

/* ─── Data ──────────────────────────────────────────────────────────────── */

const contact = {
  name: "Abhishek Kumar",
  location: "Kolkata, India",
  email: "abhisheksingh970824@gmail.com",
  phone: "+91 6202629383",
  linkedin: "https://linkedin.com/in/abhishekkumar1907",
  github: "https://github.com/gloooomed",
};

const navItems = [
  { label: "About", id: "about" },
  { label: "Exp", id: "experience" },
  { label: "Work", id: "work" },
  { label: "Skills", id: "skills" },
  { label: "Wins", id: "achievements" },
  { label: "Certs", id: "certifications" },
];

const techIcons = [
  { name: "React", src: reactIcon },
  { name: "TypeScript", src: typescriptIcon },
  { name: "JavaScript", src: javascriptIcon },
  { name: "Java", src: javaIcon },
  { name: "Node.js", src: nodejsIcon },
  { name: "PostgreSQL", src: postgresqlIcon },
  { name: "Supabase", src: supabaseIcon },
  { name: "TailwindCSS", src: tailwindcssIcon },
  { name: "Git", src: gitIcon },
  { name: "Linux", src: linuxIcon },
];

const experience = [
  {
    title: "Web Development Intern",
    org: "LegalXOnline Private Limited",
    period: "Jul 2026 - Present",
    bullets: [
      "Part of the founding technical team, building the frontend and backend for a legal-tech SaaS platform used by startups, businesses, and institutions.",
      "Built responsive interfaces and wired up the client-server logic behind core product features.",
      "Helped set up sprint planning and dev workflows — coding standards, repo structure, docs — from day one.",
    ],
  },
  {
    title: "Open Source Contributor",
    org: "GirlScript Summer of Code 2026",
    period: "2026",
    bullets: [
      "Selected for GSSoC 2026 across the Open Source Track and AI / Agents Track.",
      "Contributed to GateQuest: fixed Supabase timestamp parsing as UTC in DonorList, improving date consistency (Merged PR #59).",
    ],
  },
];

const projects = [
  {
    title: "Abhyas",
    icon: abhyasIcon,
    iconBg: "bg-white",
    stack: "React . TypeScript . Groq AI . Supabase . Web Speech API",
    summary:
      "Full-stack AI career preparation platform with mock interviews, resume optimization, and skills-gap analysis, reaching 438+ visitors.",
    href: "https://abhyas-lac.vercel.app",
    github: "https://github.com/gloooomed/Abhyas",
  },
  {
    title: "Schedulify",
    icon: schedulifyIcon,
    iconBg: "bg-white",
    stack: "Flutter . Dart . Supabase . PostgreSQL . Groq AI",
    summary:
      "Multi-tenant SaaS with dynamic Supabase routing, SHA-256 encrypted QR attendance, and AI-powered conflict detection — built to handle 1,000+ concurrent users.",
    href: "https://schedulify-app.vercel.app/",
    github: "https://github.com/gloooomed/Schedulify-App",
  },
  {
    title: "FreshScan AI",
    icon: freshscanIcon,
    iconBg: "bg-black",
    stack: "React . FastAPI . PyTorch . Supabase . Edge AI",
    summary:
      "Edge AI app that scores fish freshness in real time from gill, eye, and body images with sub-50ms on-device inference, plus a crowdsourced Market Trust Map for vendor reliability.",
    href: "https://fresh-scanai.vercel.app/",
    github: "https://github.com/gloooomed/FreshScan_AI",
  },
  {
    title: "IntelliScrape",
    icon: intelliscrapeIcon,
    iconBg: "bg-white",
    stack: "JavaScript . Manifest V3 . Chrome/Firefox APIs",
    summary:
      "Browser extension for smart page-type detection, reusable scraping profiles with live preview, and one-click CSV/JSON export — runs entirely on-demand and local, no server.",
    href: "",
    github: "https://github.com/gloooomed/IntelliScrape",
  },
];

const skills = [
  { category: "Languages", icon: Code2, items: ["Java", "JavaScript", "TypeScript"] },
  { category: "Core Concepts", icon: Brain, items: ["Data Structures & Algorithms", "Software Engineering"] },
  { category: "Frontend", icon: LayoutGrid, items: ["HTML", "CSS", "React", "TailwindCSS", "Vite"] },
  { category: "Backend & Database", icon: Database, items: ["Node.js", "PostgreSQL", "Supabase"] },
  { category: "Tools & Platforms", icon: Wrench, items: ["Git", "GitHub", "Linux", "Vim"] },
];

const achievements = [
  {
    icon: Trophy,
    text: "Finalist, Hackforge 24hr Hackathon - CodeClub JUSL, SRIJAN 2026, Jadavpur University (Apr 2026).",
  },
  {
    icon: Sparkles,
    text: "Prototype Refinement Finalist, Gen AI Exchange Hackathon 2025 - Google Cloud & Hack2Skill.",
  },
  {
    icon: GraduationCap,
    text: "NTSE Scholar - National Talent Search Examination.",
  },
  {
    icon: GitBranch,
    text: "Open Source - Active contributor on GitHub, merged contributions to production projects.",
  },
];

const certifications = [
  {
    title: "Applied Cryptography",
    issuer: "University of Colorado System",
    year: "2025",
    href: "https://coursera.org/share/bc9e0384bfacb76e9703fc07d0e3e8c8",
  },
  {
    title: "Claude Code 101",
    issuer: "Anthropic",
    year: "2026",
    href: "https://drive.google.com/file/d/17tA-EXMJHy32-tCq57sf4VW7q4T64UDf/view?usp=sharing",
  },
  {
    title: "Cloudinary Product Fundamentals",
    issuer: "Cloudinary",
    year: "2026",
    href: "https://training.cloudinary.com/c/s/fPANrWD3KhOa0GWmsz6RBBarsllAyyyxYxU5Becu_1GfXlW-hIzmRIU9GNmAbNTd",
  },
];

/* ─── Terminal Logic ────────────────────────────────────────────────────── */

const TERMINAL_COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  ls            List directory contents",
    '  cat [file]    Read a file (e.g., "cat about.md")',
    "  neofetch      Show system information",
    "  deploy        Trigger production deployment",
    "  darkside      Switch to dark mode",
    "  flashbang     Switch back to light mode",
    "  clear         Clear terminal screen",
    "  sudo          Execute a command as superuser",
  ],
  ls: ["about.md    goals.config    stack.json    secret.md"],
  "cat about.md": [
    "# Abhishek Kumar",
    "",
    "CS undergrad at IEM Kolkata.",
    "Builds full-stack apps, breaks things,",
    "learns ML on the side.",
  ],
  "cat goals.config": [
    'TARGET_ROLE="Full-Stack Engineer"',
    'FOCUS_AREAS=["React", "TypeScript", "Node.js", "System Design"]',
    'LEARNING_MODE="always-on"',
    'OPEN_TO="roles, collabs, building cool stuff"',
  ],
  "cat stack.json": [
    "{",
    '  "frontend": ["React", "TypeScript", "TailwindCSS", "Vite"],',
    '  "backend": ["Node.js", "PostgreSQL", "Supabase"],',
    '  "languages": ["Java", "JavaScript", "TypeScript"],',
    '  "tools": ["Git", "GitHub", "Linux", "Vim"]',
    "}",
  ],
  "cat secret.md": [
    "You found the easter egg!",
    "Psst — type 'darkside' if the light hurts your eyes.",
    "('flashbang' brings it back.)",
    "Fun fact: this terminal actually works.",
  ],
  neofetch: [
    "      .----.        User: Guest",
    "     /      \\       OS: Abhi Arch Linux",
    "    |  O  O  |      Shell: zsh 5.8",
    "    |   __   |      Uptime: 22 years",
    "     \\      /       Memory: 98% Coffee / 2% Water",
    "      '----'        Ideology: Ship Fast, Learn Faster",
  ],
  deploy: [
    "Initializing pipeline...",
    "Building production bundle......... [DONE]",
    "Running type checks................ [DONE]",
    "Deploying to Vercel................ [DONE]",
    "Verifying health checks........... [OK]",
    "Production is live!",
  ],
  sudo: ["abhi is not in the sudoers file. This incident will be reported."],
};

/* ─── Components ────────────────────────────────────────────────────────── */

const PROMPT_RULES: { re: RegExp; className: string }[] = [
  { re: /\[(DONE|OK)\]/g, className: "text-term-accent-green" },
  { re: /\[WARN\]/g, className: "text-term-accent-amber" },
  { re: /\[INFO\]/g, className: "text-term-accent-sky" },
  { re: /\[Version[^\]]*\]/g, className: "text-term-accent-green" },
  { re: /"[^"]*"/g, className: "text-term-accent-green" },
  { re: /\b(User|OS|Shell|Uptime|Memory|Ideology):/g, className: "text-term-accent-sky" },
  { re: /[.\/\\|_'-]{3,}/g, className: "text-term-accent-green/70" },
  { re: /command not found:.*/g, className: "text-term-accent-green" },
  { re: /not in the sudoers file\.[^$]*/g, className: "text-term-accent-green" },
  { re: /you found the easter egg!/gi, className: "text-term-accent-green" },
];

function highlightLine(text: string): { text: string; className?: string }[] {
  const matches: { start: number; end: number; className: string }[] = [];
  for (const rule of PROMPT_RULES) {
    rule.re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = rule.re.exec(text))) {
      matches.push({ start: m.index, end: m.index + m[0].length, className: rule.className });
      if (m[0].length === 0) rule.re.lastIndex += 1;
    }
  }
  matches.sort((a, b) => a.start - b.start);
  const filtered: typeof matches = [];
  let lastEnd = 0;
  for (const m of matches) {
    if (m.start >= lastEnd) {
      filtered.push(m);
      lastEnd = m.end;
    }
  }
  const segments: { text: string; className?: string }[] = [];
  let cursor = 0;
  for (const m of filtered) {
    if (m.start > cursor) segments.push({ text: text.slice(cursor, m.start) });
    segments.push({ text: text.slice(m.start, m.end), className: m.className });
    cursor = m.end;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) });
  return segments;
}

function ShellPrompt() {
  return (
    <span className="shrink-0 select-none">
      <span className="text-term-accent-green">root</span>
      <span className="text-term-accent-green/60">@</span>
      <span className="text-term-accent-green">abhi</span>
      <span className="text-term-accent-green/60">:</span>
      <span className="text-term-accent-green/80">~</span>
      <span className="text-term-accent-green ml-1.5">❯</span>
    </span>
  );
}

function Terminal({ isDark, setTheme }: { isDark: boolean; setTheme: (dark: boolean) => void }) {
  const [lines, setLines] = useState<{ type: "system" | "input" | "output"; text: string }[]>([
    { type: "system", text: "Fedora [Version 6.9.9-release]" },
    { type: "system", text: 'Connected to session "portfolio-root".' },
    { type: "system", text: 'Type "help" to see available commands.' },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines = [...lines, { type: "input" as const, text: cmd.trim() }];

    if (trimmed === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    if (trimmed === "darkside") {
      if (isDark) {
        newLines.push({ type: "output", text: "Already in the dark. Try 'flashbang' to get out." });
      } else {
        newLines.push({ type: "output", text: "Welcome to the dark side." });
        setTheme(true);
      }
      setLines(newLines);
      setInput("");
      return;
    }

    if (trimmed === "flashbang") {
      if (!isDark) {
        newLines.push({ type: "output", text: "It's already bright in here." });
      } else {
        newLines.push({ type: "output", text: "*FLASHBANG DEPLOYED*" });
        newLines.push({ type: "output", text: "Vision restored. Welcome back to the light." });
        setTheme(false);
      }
      setLines(newLines);
      setInput("");
      return;
    }

    const output = TERMINAL_COMMANDS[trimmed];
    if (output) {
      output.forEach((line) => newLines.push({ type: "output", text: line }));
    } else if (trimmed) {
      newLines.push({ type: "output", text: `command not found: ${trimmed}` });
    }

    setLines(newLines);
    setInput("");
  };

  return (
    <div className="w-full border border-term-border rounded-xl bg-term-surface-raised overflow-hidden font-mono text-sm flex flex-col min-h-[240px] sm:min-h-[280px] lg:min-h-[320px]">
      {/* Title bar */}
      <div className="relative flex items-center gap-2 px-4 py-2 border-b border-term-border bg-term-surface-subtle shrink-0">
        <div className="flex gap-1.5 z-10">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-[10px] text-term-text-dim font-medium tracking-wide pointer-events-none">
          zsh — root@abhi-portfolio:~
        </div>
      </div>
      {/* Content */}
      <div
        ref={scrollRef}
        className="p-4 flex-1 overflow-y-auto font-mono text-[13px] leading-relaxed cursor-text"
        style={{ scrollbarWidth: "none" }}
        onClick={() => {
          const inp = scrollRef.current?.querySelector("input");
          inp?.focus();
        }}
      >
        {lines.map((line, i) => (
          <div key={i} className="mb-1">
            {line.type === "input" ? (
              <div className="flex items-center gap-2 text-term-accent-green">
                <ShellPrompt />
                <span className="font-medium">{line.text}</span>
              </div>
            ) : (
              <div className={`whitespace-pre-wrap ${line.type === "system" ? "text-term-accent-green/60" : "text-term-accent-green"}`}>
                {highlightLine(line.text).map((seg, si) => (
                  <span key={si} className={seg.className}>
                    {seg.text}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
        {/* Input line */}
        <div className="flex items-center gap-2 text-term-accent-green">
          <ShellPrompt />
          <input
            type="text"
            className="bg-transparent border-none outline-none flex-1 font-mono text-term-accent-green placeholder-transparent focus:ring-0 p-0 text-[13px] caret-term-accent-green"
            autoComplete="off"
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCommand(input);
            }}
          />
        </div>
      </div>
    </div>
  );
}

function LiveLogs() {
  const [logs, setLogs] = useState<string[]>([]);
  const logTemplates = [
    ["[INFO]", "Abhyas: interview session start"],
    ["[INFO]", "Groq: feedback generated 640ms"],
    ["[INFO]", "Schedulify: QR scan verified"],
    ["[INFO]", "Schedulify: 0 conflicts found"],
    ["[WARN]", "FreshScan: inference at 61ms"],
    ["[INFO]", "FreshScan: freshness score 87"],
    ["[INFO]", "IntelliScrape: exported 142 rows"],
    ["[INFO]", "Supabase: tenant routing resolved"],
    ["[INFO]", "Resume parser: 12 skills found"],
    ["[INFO]", "Vercel: deploy healthy"],
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const ts = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
      const template = logTemplates[Math.floor(Math.random() * logTemplates.length)];
      const entry = `${ts}  ${template[0]} ${template[1]}`;
      setLogs((prev) => [...prev.slice(-6), entry]);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 rounded-xl border border-term-border bg-term-surface overflow-hidden h-[180px] flex flex-col">
      <div className="flex items-center justify-between mb-2 pb-2 border-b border-term-border">
        <span className="text-[10px] font-bold uppercase tracking-widest text-term-text-dim flex items-center gap-2">
          <Server size={12} className="text-term-text-muted" />
          Live Logs
        </span>
        <span className="text-[9px] font-mono text-term-text-dim">stdout</span>
      </div>
      <div className="flex-1 overflow-hidden flex flex-col justify-end font-mono text-[10px] leading-relaxed gap-1">
        {logs.map((log, i) => {
          const isWarn = log.includes("[WARN]");
          return (
            <div key={i} className={`log-entry ${isWarn ? "text-term-accent-amber" : "text-term-accent-green"}`}>
              {log}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SystemMetrics() {
  const [cpu, setCpu] = useState(34);
  const [mem, setMem] = useState(48);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Math.floor(Math.random() * 60) + 15);
      setMem(Math.floor(Math.random() * 40) + 20);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 rounded-xl border border-border bg-surface-raised">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
          <Activity size={12} />
          System Metrics
        </span>
        <span className="w-2 h-2 rounded-full bg-text-primary animate-pulse" />
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] text-text-muted">
            <span>CPU Usage</span>
            <span className="font-mono">{cpu}%</span>
          </div>
          <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-text-primary transition-all duration-500 ease-out"
              style={{ width: `${cpu}%` }}
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] text-text-muted">
            <span>Memory</span>
            <span className="font-mono">{mem}%</span>
          </div>
          <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-text-muted transition-all duration-500 ease-out"
              style={{ width: `${mem}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Animated tab title (smooth typewriter effect) ──────────────────────── */

function useTypewriterTitle() {
  const fullTitleRef = useRef(document.title);

  useEffect(() => {
    const fullTitle = fullTitleRef.current;
    let index = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      index += deleting ? -1 : 1;
      document.title = fullTitle.slice(0, index) + (index > 0 && index < fullTitle.length ? "▌" : "");

      if (!deleting && index >= fullTitle.length) {
        document.title = fullTitle;
        timeoutId = setTimeout(() => {
          deleting = true;
          tick();
        }, 2000);
        return;
      }
      if (deleting && index <= 0) {
        timeoutId = setTimeout(() => {
          deleting = false;
          tick();
        }, 600);
        return;
      }
      timeoutId = setTimeout(tick, deleting ? 40 : 85);
    };

    timeoutId = setTimeout(tick, 400);
    return () => {
      clearTimeout(timeoutId);
      document.title = fullTitle;
    };
  }, []);
}

/* ─── Intersection Observer for fade-in + nav highlighting ──────────────── */

function useFadeIn() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/* ─── Theme (light by default, "darkside" toggles dark) ──────────────────── */

function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [isDark]);

  return { isDark, setTheme: setIsDark };
}

/* ─── Floating Nav ──────────────────────────────────────────────────────── */

function FloatingNav({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300 max-w-[94vw] overflow-x-auto ${
        scrolled
          ? "border-border bg-surface-raised shadow-lg shadow-black/30"
          : "border-transparent bg-transparent"
      }`}
      style={{ scrollbarWidth: "none" }}
    >
      {navItems.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`flex shrink-0 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-medium transition-all duration-300 rounded-full items-center gap-2 ${
            activeSection === item.id
              ? "bg-text-primary text-surface"
              : "text-text-muted hover:text-text-primary hover:bg-accent-green/10"
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

/* ─── Main App ──────────────────────────────────────────────────────────── */

function App() {
  const activeSection = useActiveSection(navItems.map((n) => n.id));
  const { isDark, setTheme } = useTheme();
  useFadeIn();
  useTypewriterTitle();

  return (
    <div
      className="min-h-screen bg-surface text-text-primary flex flex-col items-center relative transition-colors duration-500"
      style={{ fontFamily: '"JetBrains Mono", monospace' }}
    >
      <FloatingNav activeSection={activeSection} />

      <main className="w-full max-w-5xl px-6 pb-24 pt-32 flex flex-col gap-16 md:gap-24">
        {/* ── Hero ── */}
        <section id="home" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start fade-in">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              {/* Availability status, styled as a source comment */}
              <p className="font-mono text-[13px] tracking-tight w-fit">
                <span className="text-text-dim">// </span>
                <span className="text-accent-green">status:</span>{" "}
                <span className="text-text-muted">open to new opportunities</span>
              </p>

              <h1 className="text-4xl md:text-5xl tracking-tight font-medium leading-[1.1]">
                {contact.name}
              </h1>
              <p className="text-lg md:text-xl text-text-muted max-w-lg leading-relaxed">
                Full-Stack Developer . ML Enthusiast
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-4 text-sm">
              <LinkWithArrow href={contact.github} label="GitHub" />
              <LinkWithArrow href={contact.linkedin} label="LinkedIn" />
              <LinkWithArrow href={resumePdf} label="Resume" />
              <span className="text-border">|</span>
              <span className="text-text-muted">{contact.location}</span>
            </div>

            {/* Tech icons */}
            <div className="flex flex-wrap gap-6 mt-2 items-center">
              {techIcons.map((icon) => (
                <div
                  key={icon.name}
                  title={icon.name}
                  className="group relative flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-125"
                >
                  <img
                    src={icon.src}
                    alt={icon.name}
                    className="w-8 h-8 object-contain transition-all duration-200 filter drop-shadow-sm"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 text-[10px] font-mono text-surface bg-text-primary rounded-md opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-20 shadow-md">
                    {icon.name}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-1">
              <CopyEmailButton
                label="Get in touch"
                className="inline-flex items-center gap-2 px-6 py-3 bg-text-primary text-surface rounded-full text-sm font-medium hover:opacity-85 transition-all duration-200 shadow-md shadow-black/20 active:scale-95 w-fit"
              />
            </div>
          </div>

          {/* Terminal */}
          <div className="w-full mt-4 lg:mt-2">
            <Terminal isDark={isDark} setTheme={setTheme} />
          </div>
        </section>

        {/* ── Centered content sections ── */}
        <div className="w-full max-w-[720px] mx-auto flex flex-col gap-16 md:gap-24">
          {/* About */}
          <section id="about" className="flex flex-col gap-6 fade-in">
            <h2 className="section-header">About</h2>
            <p className="text-text-primary leading-[1.8] text-[15px] md:text-base">
              CS undergrad at IEM Kolkata, building full-stack apps and picking up ML along the way. I care more
              about shipping something people can actually use than over-engineering it — most of what's on this
              page came out of that: Abhyas, Schedulify, a handful of open-source PRs, and a few hackathons in
              between.
            </p>
          </section>

          {/* Experience */}
          <section id="experience" className="flex flex-col gap-8 fade-in">
            <h2 className="section-header">Experience</h2>
            {experience.map((exp) => (
              <div key={exp.title} className="relative flex flex-col gap-4 pl-6 border-l border-border">
                <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent-green ring-4 ring-surface" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-text-primary font-medium text-lg">{exp.title}</h3>
                  <span className="text-[10px] font-mono uppercase tracking-wide text-text-muted bg-surface-raised border border-border px-2 py-0.5 rounded-full">
                    {exp.period}
                  </span>
                </div>
                <p className="text-text-muted text-sm -mt-2">{exp.org}</p>
                <ul className="flex flex-col gap-3 mt-2">
                  {exp.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="text-text-primary text-sm leading-relaxed relative pl-4 before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-px before:bg-text-muted"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </div>

        {/* ── Selected Work (full width with sidebar) ── */}
        <section id="work" className="fade-in">
          <h2 className="section-header mb-8">Selected Work</h2>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
            {/* Project cards */}
            <div className="flex flex-col gap-4">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="group flex flex-col gap-4 p-6 border border-border rounded-2xl hover:border-accent-green/50 hover:shadow-[0_4px_24px_rgba(34,197,94,0.12)] transition-all duration-300 bg-surface-raised/50 relative overflow-hidden"
                >
                  {/* Arrow icon */}
                  <a href={project.href || project.github} target="_blank" rel="noreferrer" className="absolute top-4 right-4">
                    <div className="p-2 bg-surface border border-border rounded-full group-hover:bg-text-primary group-hover:text-surface group-hover:border-text-primary transition-colors duration-300 shadow-sm">
                      <ArrowUpRight size={12} />
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl border border-border ${project.iconBg} flex items-center justify-center shrink-0 overflow-hidden`}>
                      <img src={project.icon} alt="" className="w-8 h-8 object-contain" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="text-text-primary font-medium text-lg">
                        {project.title}
                      </h3>
                      <p className="text-[11px] text-text-muted tracking-wide uppercase font-medium">
                        {project.stack}
                      </p>
                    </div>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed">{project.summary}</p>
                  <div className="flex items-center gap-4 text-xs font-medium pt-2">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-text-primary border-b border-border hover:text-white hover:border-text-primary transition-colors">
                      GitHub <ArrowUpRight size={10} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar metrics */}
            <div className="hidden lg:block relative">
              <div className="w-full flex flex-col gap-4 sticky top-24">
                <SystemMetrics />
                <LiveLogs />
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-xl border border-border bg-surface-raised flex flex-col gap-1">
                    <Database size={12} className="text-text-muted" />
                    <span className="text-xl font-medium font-mono">34ms</span>
                    <span className="text-[9px] uppercase tracking-wide text-text-muted">Avg Latency</span>
                  </div>
                  <div className="p-3 rounded-xl border border-border bg-surface-raised flex flex-col gap-1">
                    <ShieldCheck size={12} className="text-text-muted" />
                    <span className="text-xl font-medium font-mono">99.9%</span>
                    <span className="text-[9px] uppercase tracking-wide text-text-muted">Uptime</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Skills + Education + Achievements (centered) ── */}
        <div className="w-full max-w-[720px] mx-auto flex flex-col gap-16">
          {/* Skills */}
          <section id="skills" className="flex flex-col gap-6 fade-in">
            <h2 className="section-header">Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skills.map((skill, i) => (
                <div
                  key={skill.category}
                  className={`flex flex-col gap-3 p-4 rounded-xl border border-border bg-surface-raised/50 hover:border-accent-green/40 transition-colors duration-200 ${
                    i === skills.length - 1 && skills.length % 2 === 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
                    <skill.icon size={13} className="text-accent-green" />
                    {skill.category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs rounded-md border border-border bg-surface text-text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section id="achievements" className="flex flex-col gap-6 fade-in">
            <h2 className="section-header">Achievements</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {achievements.map((a, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl border border-border bg-surface-raised/50 hover:border-accent-green/40 transition-colors duration-200"
                >
                  <a.icon size={14} className="text-accent-green shrink-0 mt-0.5" />
                  <p className="text-text-primary text-sm leading-relaxed">{a.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section id="certifications" className="flex flex-col gap-6 fade-in">
            <h2 className="section-header">Certifications</h2>
            <div className="flex flex-col gap-4">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-4 border border-border rounded-xl hover:border-accent-green/50 transition-all duration-200 bg-surface-raised/50"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-9 h-9 shrink-0 rounded-lg border border-border bg-surface flex items-center justify-center text-xs font-semibold font-mono text-accent-green">
                      {cert.issuer.charAt(0)}
                    </span>
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-text-primary text-sm font-medium group-hover:underline decoration-1 underline-offset-4">
                        {cert.title}
                      </span>
                      <span className="text-text-muted text-xs">
                        {cert.issuer} . {cert.year}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-text-dim group-hover:text-text-primary transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-4 pt-4 border-t border-border flex flex-col gap-8 fade-in">
            {/* Education */}
            <div className="flex flex-col gap-2">
              <h3 className="text-text-primary font-medium">
                Institute of Engineering and Management, Kolkata
              </h3>
              <div className="flex flex-wrap justify-between items-center gap-2 text-sm text-text-muted">
                <span>Bachelor of Technology - Computer Science and Technology</span>
                <span className="tabular-nums bg-surface-raised px-2 py-0.5 rounded text-xs">
                  2023 - 2027
                </span>
              </div>
            </div>

            {/* Contact + socials */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-8">
              <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
                <CopyEmailButton
                  label="Say hello"
                  className="flex items-center gap-2 px-6 py-3 border border-border rounded-full text-sm font-medium text-text-primary hover:border-accent-green hover:text-accent-green transition-colors"
                />
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-border text-text-primary hover:bg-surface-raised hover:border-text-primary transition-all duration-200"
                >
                  <Github size={16} />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-border text-text-primary hover:bg-surface-raised hover:border-text-primary transition-all duration-200"
                >
                  <Linkedin size={16} />
                </a>
              </div>
              <p className="text-xs text-text-muted">
                &copy; {new Date().getFullYear()} Abhishek Kumar.
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

function LinkWithArrow({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center gap-1 text-text-primary border-b border-border pb-0.5 hover:border-text-primary transition-all duration-200"
    >
      {label}{" "}
      <ArrowUpRight
        size={12}
        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

function CopyEmailButton({ label, className }: { label: string; className: string }) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      window.location.href = `mailto:${contact.email}`;
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {copied ? <Check size={16} /> : <Mail size={16} />}
      {copied ? "Copied email!" : label}
    </button>
  );
}

export default App;
