export type ProjectCategory = 'tooling' | 'extensions' | 'ml' | 'systems';

export interface Project {
  id: string;
  name: string;
  subtitle?: string;
  category: ProjectCategory;
  featured?: boolean;
  tech: string[];
  duration?: string;
  metric?: { value: string; label: string };
  highlights?: string[];
  description: string;
  details: string;
  github?: string;
  link?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  details?: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  duration: string;
  highlights: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  link?: string;
}

export interface Extracurricular {
  title: string;
  description: string;
}

export interface ResumeData {
  name: string;
  title: string;
  roles: string[];
  tagline: string;
  bio: string;
  location: string;
  status: string;
  copyright: string;
  resumeFile: string;
  socials: {
    linkedin: string;
    github: string;
    email: string;
    whatsapp: string;
  };
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: {
    languages: string[];
    tools: string[];
    libraries: string[];
  };
  coursework: string[];
  certificates: Certificate[];
  extracurricular: Extracurricular[];
}

export const resumeData: ResumeData = {
  name: "Theganahally Rajeev Bharadwaj",
  title: "Data Engineering, Systems Tooling & ML",
  roles: [
    "Associate Software Engineer at Accenture",
    "Data engineering · Browser tooling · Machine learning"
  ],
  tagline: "",
  bio: "I'm an Associate Software Engineer at Accenture, where I build ETL pipelines in Python, PySpark and SQL on Databricks. I studied Computer Science (AI & ML) at GITAM, and outside work I build local-first developer tools, Manifest V3 browser extensions, Linux desktop environments, and computer-vision models.",
  location: "Bhubaneswar, Odisha, India",
  status: "OPEN TO WORK",
  copyright: "",
  resumeFile: "/Rajeev-Bharadwaj-Resume.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/rajeev-bharadwaj/",
    github: "https://github.com/rajeevbharadwaj9900",
    email: "rajeevbharadwaj9900@gmail.com",
    whatsapp: "https://wa.me/919966308970"
  },
  education: [
    {
      degree: "B.Tech in Computer Science Engineering (AI & ML)",
      institution: "Gandhi Institute of Technology and Management (GITAM)",
      location: "Visakhapatnam, Andhra Pradesh",
      duration: "Oct 2021 – May 2025",
      details: "Coursework: Data Structures & Algorithms, Operating Systems, OOPS, DBMS, Computer Networks, Software Engineering"
    }
  ],
  experience: [
    {
      role: "Associate Software Engineer",
      company: "Accenture",
      location: "Bhubaneswar, Odisha",
      duration: "Oct 2025 – Present",
      highlights: [
        "Built and optimized scalable ETL pipelines using Python, PySpark, and SQL on Databricks to streamline data processing workflows.",
        "Executed end-to-end data engineering processes, managing ingestion, transformation, and validation for enterprise-level analytics.",
        "Used Spark DataFrames and advanced SQL to process large datasets, automating data cleansing and normalization tasks."
      ]
    },
    {
      role: "Data Cleaning Intern",
      company: "Faarmino Tech",
      location: "Visakhapatnam, Andhra Pradesh",
      duration: "Aug 2023 – Oct 2023",
      highlights: [
        "Collected, cleansed, and organized agricultural datasets focused on pesticide and fertilizer metrics for backend integration.",
        "Applied data normalization and standardization techniques, keeping data consistent and accessible for downstream analysis."
      ]
    }
  ],
  projects: [
    {
      id: "relaycheck",
      name: "Relaycheck",
      subtitle: "Proxy Intelligence Console",
      category: "tooling",
      featured: true,
      tech: ["Node.js", "JavaScript", "HTTP/SOCKS5", "SSE", "CLI"],
      duration: "Oct 2026 – Nov 2026",
      metric: { value: "30", label: "live proxy feeds soaked & graded" },
      highlights: [
        "Consensus sampling across 30 feeds (15 mainstream, 15 lesser-known) with 6 parsers",
        "Measures p50/p95/p99 TTFB latency, WAF block rates, and load decay across 50-request soaks",
        "89 offline deterministic tests spinning up real local HTTP CONNECT & SOCKS5 fixtures"
      ],
      description: "A proxy intelligence console that scrapes 30 live proxy feeds, soak-tests every endpoint with real requests, and grades it on sustained performance rather than a single ping.",
      details: "Scrapes 30 feeds (15 mainstream, 15 lesser-known), dedupes by protocol/host/port and supports consensus sampling that favours proxies carried by multiple sources. Measures success rate, block rate (Cloudflare, CAPTCHA, AWS WAF, Google /sorry/), p50/p95/p99 latency, load decay and throughput across repeated requests, then assigns a health grade (Very good / Good / Bad) and composite 0–100 score. Ships with a real-time SSE cockpit, command palette, CSV/JSON/TXT exports, CLI, and 89 offline tests."
    },
    {
      id: "account-switcher",
      name: "SwitchSuite — Account Switcher",
      subtitle: "SwitchClaude & SwitchGPT Extensions",
      category: "extensions",
      featured: true,
      tech: ["JavaScript", "Manifest V3", "Chrome / Edge / Firefox", "Shadow DOM"],
      duration: "2026",
      metric: { value: "10", label: "accounts per local pool · zero telemetry" },
      highlights: [
        "SwitchClaude taps live 5h/7d API usage, completion stream limits, and estimates messages left",
        "SwitchGPT detects 429 limits, parses reset timestamps, and auto-rotates cooldown slots",
        "Serialized swap queue parks open tabs and verifies restored tokens with full rollback"
      ],
      description: "A local-first browser extension suite (SwitchClaude & SwitchGPT) that switches between up to 10 AI accounts in one click with live quota tracking and automatic rate-limit rotation.",
      details: "Built across Chrome, Edge, and Firefox with zero remote servers or tracking. SwitchClaude captures real 5-hour and 7-day utilization from Claude's API and completion streams, parks open claude.ai tabs to prevent session-key clobbering, and auto-switches on exhaustion. SwitchGPT monitors ChatGPT rate-limit responses and DOM banners, tracks per-account cooldown timers, verifies restored session cookies with automatic rollback on dead sessions, and ships a draggable Shadow DOM HUD, persistent side panel, and encrypted-free JSON backups."
    },
    {
      id: "youtube-multiselect",
      name: "Multiselect for YouTube",
      subtitle: "Bulk Playlist & Queue Engine",
      category: "extensions",
      tech: ["JavaScript", "Manifest V3", "Shadow DOM", "Innertube"],
      duration: "Nov 2026",
      metric: { value: "MV3", label: "zero bundled runtime · clean-room" },
      highlights: [
        "Click, Shift-click range selection, keyboard navigation, and regex/duration/watched filters",
        "Bulk add/remove across Queue, Watch Later, Liked Videos, History, and custom playlists",
        "Copy/cut/paste clipboard, duplicate & unavailable detection, plus JSON/TEXT/HTML export"
      ],
      description: "A clean-room Manifest V3 extension that adds multi-select, range selection, and bulk playlist operations to desktop YouTube.",
      details: "Supports click and Shift-click ranges, keyboard navigation (Ctrl+M), and title/channel regex, watched-percentage, and duration filters. Bulk actions cover queue, Watch Later, playlists, History and Liked videos, plus move top/bottom, reverse contiguous blocks, move-after-current, copy/cut/paste and JSON, TEXT and HTML import/export. Built with an isolated content UI inside a Shadow DOM root, a MAIN-world Innertube bridge, and a 16-test offline suite + local test harness."
    },
    {
      id: "telegram-mute-all",
      name: "Telegram Mute All",
      subtitle: "Local MTProto Server & Web Extension",
      category: "tooling",
      tech: ["Node.js", "Telegram API", "JavaScript", "Chrome Extension"],
      duration: "2025",
      metric: { value: "127.0.0.1", label: "local-only · server-synced mute" },
      highlights: [
        "Signs in via official Telegram API so mute state syncs server-side across all devices",
        "Granular scopes (Channels, Groups, Both, Everything) + automatic FLOOD_WAIT backoff",
        "Owner-only 0600 session storage plus zero-setup Chrome/Edge extension for Telegram Web"
      ],
      description: "A local one-click tool that mutes every Telegram broadcast channel and group on your account, with no bot and no third-party server.",
      details: "Signs in through Telegram's official API so notification settings persist server-side and sync to every device. Supports Channels, Groups, Both, and Everything scopes (including archived chats); writes Telegram's maximum mute timestamp (2147483647); skips chats already in the target state; and pauses automatically on FLOOD_WAIT rate limits. Binds strictly to 127.0.0.1 with 0600 session permissions, and includes a zero-setup Chrome/Edge extension variant that drives Telegram Web directly."
    },
    {
      id: "plant-disease",
      name: "Plant Leaf Disease Detection",
      subtitle: "38-Class Vision Benchmark",
      category: "ml",
      tech: ["Python", "CNN", "ResNet", "EfficientNet", "MobileNetV2"],
      duration: "2024",
      metric: { value: "99.86%", label: "validation accuracy · EfficientNet" },
      highlights: [
        "Trained on 87,000+ augmented RGB images across 38 crop disease categories",
        "Benchmarked custom CNN (96.84%), ResNet (99.2%), MobileNetV2, and EfficientNet (99.86%)",
        "Verified generalization on a held-out test set for reliable leaf classification"
      ],
      description: "A plant disease classifier built by benchmarking multiple deep-learning vision architectures on an 87,000+ leaf image dataset.",
      details: "Trained on 87,000+ RGB images across 38 crop categories with offline augmentation and an 80/20 train-validation split. A custom CNN reached 96.84%, ResNet 99.2%, and EfficientNet 99.86% on validation; the final model's inference was validated against a held-out test set."
    },
    {
      id: "linux-mint-rice",
      name: "Linux Mint Rice — i3 Desktop",
      subtitle: "Automated X11 Environment",
      category: "systems",
      tech: ["Bash", "Python", "i3", "Polybar", "Picom", "Rofi"],
      duration: "2026",
      metric: { value: "4", label: "themes driven by one config" },
      highlights: [
        "Single-command installer configures i3, Polybar, Picom, Rofi, Dunst, and Alacritty",
        "Instant palette switching across Tokyonight Storm, Catppuccin Mocha, Gruvbox, and Kanagawa",
        "Automated Xvfb screenshot verification and non-destructive desktop rollback"
      ],
      description: "A complete X11 tiling desktop rice for Linux Mint 22 and Ubuntu 24.04 — i3, Polybar, Picom, Rofi, Dunst and Alacritty — deployed by one script.",
      details: "One installer sets up the apt packages, Nerd Font, cursor, GTK theme and generated wallpapers, then deploys the config into ~/.config. Ships four palettes (Tokyonight Storm, Catppuccin Mocha, Gruvbox Dark, Kanagawa Wave), a live Rofi keybind cheatsheet, zsh with autosuggestions and fzf, and flags for no-deploy, shell change and skip-apt. Verified via real Xvfb headless sessions while keeping the default desktop selectable for rollback."
    },
    {
      id: "laptop-price",
      name: "Laptop Price Predictor",
      subtitle: "Interactive Regression App",
      category: "ml",
      tech: ["Python", "Streamlit", "Scikit-Learn", "Pandas", "Seaborn"],
      duration: "Feb 2024 – Apr 2024",
      metric: { value: "88%", label: "prediction accuracy" },
      highlights: [
        "End-to-end feature engineering across CPU, GPU, RAM, storage, and display specs",
        "Benchmarked multiple Scikit-Learn regression pipelines with cross-validation",
        "Deployed as an interactive Streamlit estimator for real-time price predictions"
      ],
      description: "A Streamlit web app that estimates a laptop's market price from its hardware specifications using trained regression models.",
      details: "Cleaned and prepared the specification dataset, engineered hardware features, and trained and compared multiple regression models in Scikit-Learn. The top pipeline reached 88% prediction accuracy and powers the interactive Streamlit interface."
    }
  ],
  skills: {
    languages: ["Python", "JavaScript", "TypeScript", "SQL", "Bash", "C", "C++"],
    tools: ["Databricks", "Node.js", "Chrome MV3", "i3 / Linux", "SQLite", "Git", "VS Code", "Jupyter Notebook", "Claude Code", "MCP"],
    libraries: ["PySpark", "React", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit", "CNN", "ResNet", "EfficientNet", "Agentic Architecture", "Prompt Engineering", "Structured Outputs", "Context Management"]
  },
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "OOPS",
    "DBMS",
    "Computer Networks",
    "Software Engineering"
  ],
  certificates: [
    {
      title: "Claude Certified Architect – Foundations (CCA-F)",
      issuer: "Anthropic"
    },
    {
      title: "Google Data Analytics",
      issuer: "Google"
    },
    {
      title: "AI For Everyone",
      issuer: "DeepLearning.AI"
    },
    {
      title: "Data Analysis with Python",
      issuer: "IBM"
    },
    {
      title: "Tools for Data Science",
      issuer: "IBM"
    },
    {
      title: "Data Structures",
      issuer: "UCSD"
    }
  ],
  extracurricular: [
    {
      title: "Hackathons",
      description: "Selected in the top 30 teams in 3 out of 3 GITAM hackathons, each with 190+ teams participating."
    },
    {
      title: "Social impact",
      description: "20+ volunteer hours with NSS on coastal clean-up and environmental awareness drives."
    }
  ]
};
