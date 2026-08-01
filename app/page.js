'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, AnimatePresence, useInView } from 'framer-motion'
import {
  Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download, ArrowUpRight, ArrowRight,
  Sparkles, Code2, Database, Brain, Cpu, Bot, Eye, Globe, Cloud, Wrench, Award,
  GraduationCap, Briefcase, Trophy, Send, ChevronUp, FileText, Star, Zap, Layers, MessageSquare
} from 'lucide-react'

/* ============================================================
   DATA (extracted from resume)
============================================================ */
const PROFILE_IMG = 'https://customer-assets.emergentagent.com/job_021eb72a-5ba0-41d3-a59f-b3afaa4a6748/artifacts/o0tcb7zz_image.png'
const RESUME_URL = 'https://customer-assets.emergentagent.com/job_021eb72a-5ba0-41d3-a59f-b3afaa4a6748/artifacts/1l8xegxg_karthikeyan_resume.pdf'

const DATA = {
  name: 'M. Karthikeyan',
  firstName: 'Karthikeyan',
  title: 'AI & Data Science Engineer',
  subtitle: 'Automation Developer · Full-Stack Python',
  tagline: 'I engineer scalable, impact-focused AI systems — from intelligent automation platforms to real-world computer vision.',
  summary: 'B.Tech AI & Data Science student (CGPA 8.67) who designs and ships production-grade AI systems including a social media automation platform and a face-recognition attendance system tested with 100+ students. Proficient in Python, FastAPI, REST APIs, Machine Learning, and n8n workflow automation. Award-winner at multiple inter-college expos; project telecast on Vijay TV.',
  email: 'karthikeyanm0625@gmail.com',
  phone: '+91 8610233295',
  location: 'Trichy, Tamil Nadu, India',
  linkedin: 'https://www.linkedin.com/in/karthikeyan-murugan-ba3804331',
  github: 'https://github.com/Karthikeyan0625',
  stats: [
    { label: 'CGPA', value: '8.67', suffix: '/10' },
    { label: 'Students Tested', value: '100', suffix: '+' },
    { label: 'Manual Effort Cut', value: '90', suffix: '%' },
    { label: 'Award Wins', value: '5', suffix: '+' },
  ],
  skillCategories: [
    { icon: Code2, title: 'Programming Languages', items: ['Python', 'SQL', 'JavaScript', 'HTML', 'CSS'] },
    { icon: Brain, title: 'Artificial Intelligence', items: ['OpenAI API', 'Claude AI', 'Google AI Studio', 'Gen AI', 'RAG'] },
    { icon: Cpu, title: 'Machine Learning', items: ['Scikit-learn', 'Supervised Learning', 'Model Evaluation'] },
    { icon: Layers, title: 'Deep Learning', items: ['TensorFlow', 'Neural Networks'] },
    { icon: Eye, title: 'Computer Vision', items: ['OpenCV', 'Face Recognition', 'Image Analysis'] },
    { icon: Globe, title: 'Web Development', items: ['FastAPI', 'Flask', 'REST API', 'Streamlit', 'Full-Stack Apps'] },
    { icon: Database, title: 'Databases', items: ['MySQL', 'Schema Design'] },
    { icon: Cloud, title: 'Cloud & Integrations', items: ['Cloudinary', 'Google OAuth', 'Webhooks', 'Twilio'] },
    { icon: Bot, title: 'Automation & Tools', items: ['n8n', 'Zapier', 'Make', 'GitHub Copilot', 'Power BI', 'Matplotlib', 'Seaborn'] },
    { icon: Wrench, title: 'Dev Environment', items: ['Git', 'GitHub', 'VS Code', 'Linux (Ubuntu)', 'Arduino'] },
  ],
  projects: [
    {
      title: "Medical Report Analyzer",
      subtitle: "AI-powered medical report analysis system",
      accent: "from-[#B5532A] to-[#8B3A1F]",
      featured: true,
      bullets: [
        "AI system that reads ANY medical report — blood test, X-ray, CT, or MRI — automatically",
        "No manual selection needed — auto-detects modality and routes to the right trained model",
        "4 trained CNN models (ResNet18, transfer learning) — 86.5% to 100% accuracy",
        "OCR-based blood report analysis with clinical range flagging",
        "Google/email auth + per-user history (Firebase)",
        "Full-stack: FastAPI + React, deployed on Render + Vercel"
      ],
      tech: ["FastAPI", "Python", "Machine Learning", "React", "PyTorch", "Firebase", "OCR"],
      github: "https://github.com/Karthikeyan0625/medical-report-analyzer",
      demo: "https://medical-report-analyzer-ebon.vercel.app/",
      image: "//public//imagesmedical-report-analyzer.png",
      deploy: ["Vercel+Render", "Firebase Hosting"]
    },
    {
      title: 'AutoSocial AI',
      subtitle: 'Intelligent Social Media Automation Platform',
      description: 'An AI-powered platform that creates, schedules and publishes content across 3 social media platforms — reducing manual effort by 90%+.',
      bullets: [
        'AI-generated captions, hashtag recommendations and image analysis via OpenAI API',
        'Secure Google OAuth authentication for connected accounts',
        'Automated REST API workflows using FastAPI + n8n with Cloudinary media storage',
        'End-to-end content management pipeline from idea to publish',
      ],
      tech: ['Python', 'FastAPI', 'MySQL', 'Cloudinary', 'Google OAuth', 'n8n', 'OpenAI API', 'JS'],
      featured: true,
      accent: 'from-[#B5532A] to-[#C9622A]',
    },
    {
      title: 'AI Smart Attendance',
      subtitle: 'Face Recognition Attendance Automation',
      description: 'A face-recognition based attendance system serving 100+ students — eliminating manual entry and reducing errors by 90%+.',
      bullets: [
        'Real-time face recognition with OpenCV',
        'Automated Google Sheets updates with dynamic date headers',
        'Real-time Telegram bot insights for staff',
        'Parent alert notifications via API calls',
      ],
      tech: ['Python', 'OpenCV', 'n8n', 'Google Sheets API', 'Telegram Bot', 'REST API'],
      featured: true,
      accent: 'from-[#C9622A] to-[#D97A4A]',
    },
    {
      title: 'Smart Robot System',
      subtitle: 'Multi-Functional Embedded Robot · Telecast on Vijay TV',
      description: 'A smart robot integrating 5 control modes — telecast on Vijay TV (Pitch It On).',
      bullets: [
        'Line following mode',
        'Obstacle avoidance with ultrasonic & IR sensors',
        'Voice command control',
        'Mobile Bluetooth control',
        'Human-following mode',
      ],
      tech: ['Arduino', 'Embedded Systems', 'Bluetooth', 'IR Sensors', 'Ultrasonic Sensors'],
      featured: false,
      accent: 'from-[#C9A24B] to-[#B47233]',
    },
  ],
  experience: [
    {
      role: 'Automation Developer',
      company: 'Techzarinfo Software Solutions Pvt. Ltd.',
      duration: 'May – Jun 2026',
      location: 'Trichy',
      points: [
        'Designed and deployed the AutoSocial AI platform end-to-end.',
        'Engineered AI content pipelines and REST API-based automated workflows serving 3 platforms.',
      ],
    },
    {
      role: 'Full-Stack Python Developer Intern',
      company: 'Appin Technology',
      duration: 'Dec 2025 – Jan 2026',
      location: '',
      points: [
        'Built and deployed full-stack web applications using HTML/CSS/JS, Python/Flask and MySQL.',
        'Worked across the stack — from UI to API design to relational schema.',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech — Artificial Intelligence & Data Science',
      institution: 'Indra Ganesan College of Engineering, Tiruchirappalli',
      duration: '2023 – 2027',
      score: 'CGPA 8.67 (up to 6th Semester)',
    },
    {
      degree: 'Higher Secondary (HSC) & SSLC',
      institution: 'SRI KGS Higher Secondary School',
      duration: '2021 – 2023',
      score: 'School of foundations',
    },
  ],
  certifications: [
    { title: 'Microsoft Generative AI', issuer: 'Microsoft', date: 'Oct 2025' },
    { title: 'N8N AI Agent Builder', issuer: 'Simplilearn', date: 'Jan 2026' },
    { title: 'Power BI for Beginners', issuer: 'Simplilearn', date: 'Jan 2026' },
    { title: 'Gen AI & RAG — Smart AI Application', issuer: 'Workshop', date: 'Sep 2025' },
    { title: 'Frontend Development Workshop', issuer: 'Workshop', date: 'Jan 2026' },
  ],
  achievements: [
    { title: '1st Prize · Project Expo', org: 'Kalasalingam Deemed University & TN College of Engineering, Coimbatore', icon: Trophy },
    { title: '2nd Prize · SharkHunt Startup Competition', org: 'Kalasalingam Deemed University', icon: Award },
    { title: '2nd Prize · Project Expo', org: 'IGCE', icon: Award },
    { title: 'Finalist · SDG Hackathon 2026', org: 'Velammal Institute of Technology', icon: Star },
    { title: 'Participant · Hackfest 2024', org: 'Erode Sengunthar Engineering College', icon: Star },
    { title: 'TV Feature · Pitch It On', org: 'Vijay TV — Smart Robot project telecast', icon: Sparkles },
  ],
}

/* ============================================================
   CUSTOM CURSOR
============================================================ */
function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    const move = (e) => {
      if (dot.current) {
        dot.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
      }
      if (ring.current) {
        ring.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
      }
    }
    const over = (e) => {
      if (e.target.closest('a, button, .cursor-target')) {
        document.body.classList.add('cursor-hover')
      } else {
        document.body.classList.remove('cursor-hover')
      }
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [])
  return (
    <>
      <div ref={ring} className="cursor-ring hidden md:block" />
      <div ref={dot} className="cursor-dot hidden md:block" />
    </>
  )
}

/* ============================================================
   LOADING SCREEN
============================================================ */
function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1500)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-[10000] flex items-center justify-center"
      style={{ background: 'radial-gradient(circle at center, #FBF4E8, #E8D3B0)' }}
    >
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 rounded-full border-2 border-[#B5532A]/20" />
          <div className="absolute inset-0 rounded-full border-t-2 border-[#B5532A] loader-ring" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[#B5532A] to-[#C9A24B] flex items-center justify-center text-[#FBF4E8] font-display text-2xl font-bold">K</div>
        </div>
        <motion.div initial={{ opacity:0, y: 10 }} animate={{ opacity:1, y:0 }} transition={{ delay:.3 }} className="mt-6 font-display text-lg tracking-widest text-[#4A2E22]">
          KARTHIKEYAN
        </motion.div>
        <div className="mt-2 text-xs uppercase tracking-[0.4em] text-[#B5532A]">Crafting Experience…</div>
      </div>
    </motion.div>
  )
}

/* ============================================================
   NAV
============================================================ */
const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

function Nav({ active }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className="fixed top-3 left-1/2 -translate-x-1/2 z-[100] w-[min(96%,1100px)]"
    >
      <div className="glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 cursor-target">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#B5532A] to-[#C9A24B] grid place-items-center text-[#FBF4E8] font-display text-lg font-bold shadow-lg">K</div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold leading-tight">Karthikeyan</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-[#B5532A]">AI Engineer</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(l => (
            <a key={l.id} href={`#${l.id}`} className={`relative px-3 py-1.5 text-sm font-medium rounded-full transition cursor-target ${active === l.id ? 'text-[#B5532A]' : 'text-[#4A2E22] hover:text-[#B5532A]'}`}>
              {active === l.id && (
                <motion.span layoutId="navPill" className="absolute inset-0 rounded-full bg-[#B5532A]/10 border border-[#B5532A]/25" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
              <span className="relative">{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={RESUME_URL} target="_blank" rel="noreferrer" className="hidden sm:inline-flex btn-primary text-sm py-2 px-4 cursor-target">
            <Download className="w-4 h-4" /> Resume
          </a>
          <button className="lg:hidden p-2 rounded-lg hover:bg-[#B5532A]/10" onClick={() => setOpen(!open)} aria-label="menu">
            <div className="w-5 h-0.5 bg-[#4A2E22] mb-1" />
            <div className="w-5 h-0.5 bg-[#4A2E22] mb-1" />
            <div className="w-5 h-0.5 bg-[#4A2E22]" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} className="glass mt-2 rounded-2xl p-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map(l => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-[#B5532A]/10">{l.label}</a>
              ))}
            </div>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn-primary w-full justify-center mt-3"><Download className="w-4 h-4" />Download Resume</a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

/* ============================================================
   FLOATING SOCIAL BAR
============================================================ */
function SocialBar() {
  return (
    <motion.div initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay: 1.4 }} className="fixed left-4 bottom-6 z-50 hidden md:flex flex-col gap-2">
      <a href={DATA.github} target="_blank" rel="noreferrer" className="cursor-target w-11 h-11 grid place-items-center rounded-full glass hover:bg-[#B5532A] hover:text-[#FBF4E8] transition-colors" aria-label="GitHub"><Github className="w-5 h-5" /></a>
      <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="cursor-target w-11 h-11 grid place-items-center rounded-full glass hover:bg-[#0A66C2] hover:text-white transition-colors" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
      <a href={`mailto:${DATA.email}`} className="cursor-target w-11 h-11 grid place-items-center rounded-full glass hover:bg-[#C9622A] hover:text-[#FBF4E8] transition-colors" aria-label="Email"><Mail className="w-5 h-5" /></a>
      <div className="w-px h-12 bg-gradient-to-b from-[#B5532A] to-transparent mx-auto" />
    </motion.div>
  )
}

/* ============================================================
   HERO
============================================================ */
function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <section id="home" ref={containerRef} className="relative min-h-[100svh] pt-20 sm:pt-28 pb-12 overflow-hidden">
      {/* Auroras */}
      <div className="aurora w-[520px] h-[520px] -top-32 -left-24" style={{ background: 'radial-gradient(circle, #D97A4A, transparent 60%)' }} />
      <div className="aurora w-[480px] h-[480px] top-20 right-[-120px]" style={{ background: 'radial-gradient(circle, #C9A24B, transparent 60%)' }} />
      <div className="aurora w-[400px] h-[400px] bottom-[-100px] left-1/3" style={{ background: 'radial-gradient(circle, #B5532A, transparent 60%)' }} />

      {/* Particles */}
      <Particles />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-10 items-center">
        {/* Left */}
        <div className="sm:col-span-7 order-2 sm:order-1">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:.2 }} className="eyebrow mb-5">
            <Sparkles className="w-3.5 h-3.5" /> AI · Data Science · Automation
          </motion.div>

          <h1 className="font-display font-bold leading-[0.95] text-[clamp(2.6rem,7vw,5.5rem)]">
            <Reveal delay={0.1}><span className="block text-[#2A1810]">Hello, I&apos;m</span></Reveal>
            <Reveal delay={0.25}><span className="block gradient-text">Karthikeyan.</span></Reveal>
            <Reveal delay={0.4}><span className="block text-[#4A2E22] text-[clamp(1.4rem,3.4vw,2.6rem)] font-medium font-display italic mt-2">AI &amp; Data Science Engineer</span></Reveal>
          </h1>

          <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:.9, duration:.7 }} className="mt-6 max-w-xl text-[#4A2E22]/85 text-base sm:text-lg leading-relaxed">
            {DATA.tagline}
          </motion.p>

          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.1, duration:.6 }} className="mt-8 flex flex-wrap gap-3">
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn-primary cursor-target"><Download className="w-4 h-4" /> Download Resume</a>
            <a href="#projects" className="btn-ghost cursor-target">View Projects <ArrowRight className="w-4 h-4" /></a>
            <a href="#contact" className="btn-ghost cursor-target">Contact Me <Mail className="w-4 h-4" /></a>
          </motion.div>

          {/* Quick info pills */}
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.3 }} className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-[#B5532A]/15"><MapPin className="w-3.5 h-3.5 text-[#B5532A]" /> {DATA.location}</span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-[#B5532A]/15"><GraduationCap className="w-3.5 h-3.5 text-[#B5532A]" /> CGPA 8.67</span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-[#B5532A]/15"><Sparkles className="w-3.5 h-3.5 text-[#B5532A]" /> Open to Roles</span>
          </motion.div>
        </div>

        {/* Right - Profile */}
        <div className="sm:col-span-5 order-1 sm:order-2 flex justify-center sm:justify-end">
          <ProfileFrame />
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.6 }} className="absolute left-1/2 -translate-x-1/2 bottom-6 z-10 text-[#B5532A] flex flex-col items-center gap-1">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div animate={{ y:[0,8,0] }} transition={{ repeat:Infinity, duration:1.6 }} className="w-px h-8 bg-[#B5532A]" />
      </motion.div>
    </section>
  )
}

function Reveal({ children, delay = 0 }) {
  return (
    <span className="reveal-mask inline-block">
      <motion.span initial={{ y:'110%' }} animate={{ y:'0%' }} transition={{ duration: .9, delay, ease: [0.2,0.7,0.2,1] }} className="inline-block">
        {children}
      </motion.span>
    </span>
  )
}

function ProfileFrame() {
  return (
    <motion.div initial={{ opacity:0, scale:.9, rotate:-3 }} animate={{ opacity:1, scale:1, rotate:0 }} transition={{ duration:1, delay:.4, ease:[0.2,0.7,0.2,1] }} className="relative">
      {/* Orbiting rings */}
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} className="absolute inset-[-40px] rounded-full border border-dashed border-[#B5532A]/35" />
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 45, repeat: Infinity, ease: 'linear' }} className="absolute inset-[-72px] rounded-full border border-[#C9A24B]/30" />

      {/* Decorative dots */}
      <div className="absolute -top-6 -right-2 w-4 h-4 rounded-full bg-[#B5532A] floaty" />
      <div className="absolute -bottom-4 -left-4 w-3 h-3 rounded-full bg-[#C9A24B] floaty" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 -right-12 w-2.5 h-2.5 rounded-full bg-[#D97A4A] floaty" style={{ animationDelay: '3s' }} />

      <div className="floaty">
        <div className="relative w-[190px] h-[240px] sm:w-[320px] sm:h-[400px] rounded-[2rem] overflow-hidden glow-ring">
          {/* Gradient border */}
          <div className="absolute inset-0 p-[3px] rounded-[2rem] bg-gradient-to-br from-[#B5532A] via-[#C9A24B] to-[#D97A4A]">
            <div className="w-full h-full rounded-[1.85rem] overflow-hidden bg-[#FBF4E8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PROFILE_IMG} alt="M. Karthikeyan" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1810]/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating badge */}
          <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.2 }} className="absolute bottom-4 left-4 right-4 glass-dark rounded-2xl p-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B5532A] to-[#C9A24B] grid place-items-center">
              <Zap className="w-4 h-4 text-[#FBF4E8]" />
            </div>
            <div className="text-[#FBF4E8]">
              <div className="text-[10px] uppercase tracking-widest text-[#C9A24B]">Currently</div>
              <div className="text-sm font-semibold leading-tight">Building AI agents &amp; automation</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tech chips floating */}
      <motion.div initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:1.3 }} className="absolute -left-10 top-12 glass rounded-full px-3 py-1.5 text-xs font-semibold flex items-center gap-2 hidden sm:flex">
        <Brain className="w-3.5 h-3.5 text-[#B5532A]" /> OpenAI
      </motion.div>
      <motion.div initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:1.5 }} className="absolute -right-8 bottom-24 glass rounded-full px-3 py-1.5 text-xs font-semibold flex items-center gap-2 hidden sm:flex">
        <Bot className="w-3.5 h-3.5 text-[#B5532A]" /> n8n
      </motion.div>
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.7 }} className="absolute -bottom-2 right-8 glass rounded-full px-3 py-1.5 text-xs font-semibold flex items-center gap-2 hidden sm:flex">
        <Code2 className="w-3.5 h-3.5 text-[#B5532A]" /> FastAPI
      </motion.div>
    </motion.div>
  )
}

function Particles() {
  const dots = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 3 + 1.5,
    delay: Math.random() * 4,
    duration: Math.random() * 6 + 6,
  })), [])
  return (
    <div className="absolute inset-0 pointer-events-none">
      {dots.map(d => (
        <motion.span
          key={d.id}
          className="absolute rounded-full"
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size, background: 'radial-gradient(circle, #B5532A, transparent)', opacity: .55 }}
          animate={{ y: [0, -20, 0], opacity: [.2, .7, .2] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

/* ============================================================
   SECTION TITLE
============================================================ */
function SectionTitle({ eyebrow, title, sub }) {
  return (
    <div className="text-center mb-14">
      <motion.div initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:.6 }} transition={{ duration:.5 }} className="eyebrow justify-center">
        {eyebrow}
      </motion.div>
      <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:.4 }} transition={{ duration:.7 }} className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-4 text-[#2A1810]">
        {title}
      </motion.h2>
      {sub && <motion.p initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:.2 }} className="mt-4 max-w-2xl mx-auto text-[#4A2E22]/75">{sub}</motion.p>}
    </div>
  )
}

/* ============================================================
   ABOUT
============================================================ */
function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionTitle eyebrow={<>About Me <span className="text-[#C9A24B]">·</span> 01</>} title="A developer who ships." sub="From classroom curiosity to production-grade AI systems." />

        <div className="grid md:grid-cols-12 gap-8 items-start">
          <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:.3 }} transition={{ duration:.7 }} className="md:col-span-7 card-warm rounded-3xl p-8 sm:p-10">
            <FileText className="w-8 h-8 text-[#B5532A]" />
            <p className="mt-5 text-lg leading-relaxed text-[#2A1810]">
              {DATA.summary}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
              <InfoRow icon={Mail} label="Email" value={DATA.email} />
              <InfoRow icon={Phone} label="Phone" value={DATA.phone} />
              <InfoRow icon={MapPin} label="Location" value={DATA.location} />
              <InfoRow icon={GraduationCap} label="Degree" value="B.Tech AI & DS" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:.3 }} transition={{ duration:.7, delay:.15 }} className="md:col-span-5 grid grid-cols-2 gap-4">
            {DATA.stats.map((s, i) => (
              <StatCard key={s.label} index={i} {...s} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FBF4E8]/70 border border-[#B5532A]/10">
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#B5532A] to-[#C9622A] grid place-items-center text-[#FBF4E8] shrink-0"><Icon className="w-4 h-4" /></div>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-[0.2em] text-[#B5532A]">{label}</div>
        <div className="text-sm font-semibold truncate text-[#2A1810]">{value}</div>
      </div>
    </div>
  )
}

function StatCard({ label, value, suffix, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const target = parseFloat(value)
    const dur = 1200
    const start = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(target * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  const isDecimal = value.includes('.')
  return (
    <motion.div ref={ref} initial={{ opacity:0, scale:.9 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }} transition={{ delay: index * 0.08 }} className="card-warm rounded-2xl p-5 text-center cursor-target">
      <div className="font-display text-4xl sm:text-5xl font-bold gradient-text">
        {isDecimal ? n.toFixed(2) : Math.round(n)}{suffix}
      </div>
      <div className="text-xs uppercase tracking-[0.2em] mt-2 text-[#4A2E22]/70">{label}</div>
    </motion.div>
  )
}

/* ============================================================
   SKILLS
============================================================ */
function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-gradient-to-b from-transparent via-[#F4E7CF]/40 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle eyebrow={<>Skills <span className="text-[#C9A24B]">·</span> 02</>} title="The Toolkit." sub="A curated stack for building AI products end-to-end." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DATA.skillCategories.map((cat, i) => (
            <SkillCard key={cat.title} index={i} {...cat} />
          ))}
        </div>

        {/* Marquee of skills */}
        <div className="mt-14 overflow-hidden border-y border-[#B5532A]/15 py-5">
          <div className="marquee-track flex gap-10 whitespace-nowrap font-display text-2xl sm:text-3xl text-[#4A2E22]">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-10">
                {['Python', 'FastAPI', 'OpenAI', 'n8n', 'TensorFlow', 'OpenCV', 'MySQL', 'Cloudinary', 'Power BI', 'Streamlit', 'Flask', 'Arduino'].map((t, idx) => (
                  <span key={`${k}-${idx}`} className="flex items-center gap-6">
                    <span className="italic">{t}</span>
                    <span className="text-[#B5532A]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillCard({ icon: Icon, title, items, index }) {
  return (
    <motion.div
      initial={{ opacity:0, y:30 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true, amount:.2 }}
      transition={{ duration:.6, delay: index * 0.05 }}
      className="group card-warm rounded-2xl p-6 cursor-target relative overflow-hidden"
    >
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br from-[#B5532A]/20 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#B5532A] to-[#C9A24B] grid place-items-center text-[#FBF4E8] shadow-md group-hover:scale-110 transition-transform">
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-display font-semibold text-lg text-[#2A1810]">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map(it => (
          <span key={it} className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#FBF4E8] border border-[#B5532A]/20 text-[#4A2E22] hover:border-[#B5532A]/60 hover:bg-[#B5532A]/10 transition">
            {it}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

/* ============================================================
   PROJECTS
============================================================ */
function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle eyebrow={<>Selected Work <span className="text-[#C9A24B]">·</span> 03</>} title="Projects." sub="Production systems and prototypes I've built end-to-end." />
        <div className="space-y-8">
          {DATA.projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const reverse = index % 2 === 1
  return (
    <motion.article
      initial={{ opacity:0, y:60 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true, amount:.2 }}
      transition={{ duration:.8, ease:[0.2,0.7,0.2,1] }}
      className="card-warm rounded-3xl overflow-hidden cursor-target"
    >
      <div className={`grid lg:grid-cols-12 gap-0 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        {/* Visual */}
        <div className="lg:col-span-5 relative min-h-[280px] p-8 flex items-center justify-center overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-90`} />
          <div className="absolute inset-0 dot-pattern opacity-30 mix-blend-overlay" />
          <motion.div animate={{ y:[0,-10,0] }} transition={{ duration:4, repeat:Infinity, ease:'easeInOut' }} className="relative z-10">
            <div className="glass-dark rounded-3xl p-6 w-[220px] sm:w-[260px] text-[#FBF4E8] shadow-2xl">
              <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A24B]">Featured</div>
              <div className="font-display text-2xl font-bold mt-2">{project.title}</div>
              <div className="text-sm mt-1 text-[#FBF4E8]/80">{project.subtitle}</div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 4).map(t => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 border border-white/20">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
        {/* Content */}
        <div className="lg:col-span-7 p-8 sm:p-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#B5532A] font-semibold">
            <span>Project 0{index + 1}</span>
            {project.featured && <span className="ml-2 px-2 py-0.5 rounded-full bg-[#B5532A]/10 border border-[#B5532A]/30 normal-case tracking-normal text-[10px]">Featured</span>}
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#2A1810]">{project.title}</h3>
          <p className="text-[#B5532A] font-medium mt-1">{project.subtitle}</p>
          <p className="mt-4 text-[#4A2E22]/85 leading-relaxed">{project.description}</p>

          <ul className="mt-5 space-y-2">
            {project.bullets.map(b => (
              <li key={b} className="flex gap-2 items-start text-sm text-[#2A1810]/85">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B5532A] shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#FBF4E8] border border-[#B5532A]/20 text-[#4A2E22]">{t}</span>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <a href={DATA.github} target="_blank" rel="noreferrer" className="btn-ghost text-sm py-2"><Github className="w-4 h-4" /> Source</a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary text-sm py-2"><ExternalLink className="w-4 h-4" /> Demo</a>
            )}
            <a href="#contact" className="btn-primary text-sm py-2"><MessageSquare className="w-4 h-4" /> Discuss</a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

/* ============================================================
   EXPERIENCE
============================================================ */
function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-gradient-to-b from-transparent via-[#F4E7CF]/40 to-transparent">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle eyebrow={<>Experience <span className="text-[#C9A24B]">·</span> 04</>} title="Where I've worked." sub="Internships and roles that shaped my engineering." />
        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#B5532A] via-[#C9A24B] to-transparent" />
          <div className="space-y-10">
            {DATA.experience.map((e, i) => (
              <TimelineItem key={e.role} index={i} side={i % 2 === 0 ? 'left' : 'right'}>
                <div className="card-warm rounded-2xl p-6">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B5532A] font-semibold">
                    <Briefcase className="w-3.5 h-3.5" /> {e.duration}{e.location ? ` · ${e.location}` : ''}
                  </div>
                  <h3 className="font-display text-2xl font-bold mt-2 text-[#2A1810]">{e.role}</h3>
                  <div className="text-[#B5532A] font-medium">{e.company}</div>
                  <ul className="mt-3 space-y-2">
                    {e.points.map(p => (
                      <li key={p} className="flex gap-2 items-start text-sm text-[#2A1810]/85">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B5532A] shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TimelineItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ children, side, index }) {
  return (
    <motion.div
      initial={{ opacity:0, y:30 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true, amount:.2 }}
      transition={{ duration:.6, delay: index * 0.08 }}
      className="relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-10"
    >
      {/* Dot */}
      <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-6 w-3.5 h-3.5 rounded-full bg-[#B5532A] ring-4 ring-[#FBF4E8] shadow-lg" />
      <div className={`${side === 'left' ? 'sm:col-start-1' : 'sm:col-start-2'}`}>
        {children}
      </div>
    </motion.div>
  )
}

/* ============================================================
   EDUCATION
============================================================ */
function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle eyebrow={<>Education <span className="text-[#C9A24B]">·</span> 05</>} title="Academic Journey." sub="Foundations that fueled the curiosity." />
        <div className="grid md:grid-cols-2 gap-6">
          {DATA.education.map((ed, i) => (
            <motion.div
              key={ed.degree}
              initial={{ opacity:0, y:30 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, amount:.3 }}
              transition={{ duration:.6, delay: i * 0.1 }}
              className="card-warm rounded-2xl p-7 cursor-target"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#B5532A] to-[#C9A24B] grid place-items-center text-[#FBF4E8] mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="text-xs uppercase tracking-[0.25em] text-[#B5532A] font-semibold">{ed.duration}</div>
              <h3 className="font-display text-xl font-bold mt-2 text-[#2A1810]">{ed.degree}</h3>
              <p className="text-[#4A2E22]/80 mt-1">{ed.institution}</p>
              {ed.score && <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B5532A]/10 border border-[#B5532A]/30 text-xs text-[#B5532A] font-semibold">{ed.score}</div>}
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <div className="eyebrow mb-6"><Award className="w-3.5 h-3.5" /> Certifications</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DATA.certifications.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity:0, scale:.95 }}
                whileInView={{ opacity:1, scale:1 }}
                viewport={{ once:true, amount:.3 }}
                transition={{ duration:.5, delay: i * 0.06 }}
                className="group relative rounded-2xl p-5 bg-gradient-to-br from-[#FBF4E8] to-[#F4E7CF] border border-[#B5532A]/15 hover:border-[#B5532A]/40 transition cursor-target overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#C9A24B]/20 blur-2xl group-hover:bg-[#B5532A]/30 transition" />
                <div className="relative flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C9A24B] to-[#B47233] grid place-items-center text-[#FBF4E8]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#2A1810] leading-tight">{c.title}</div>
                    <div className="text-xs text-[#4A2E22]/70 mt-1">{c.issuer} · {c.date}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   ACHIEVEMENTS
============================================================ */
function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 bg-gradient-to-b from-transparent via-[#F4E7CF]/40 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle eyebrow={<>Achievements <span className="text-[#C9A24B]">·</span> 06</>} title="Wins & Recognition." sub="Awards, competitions and moments worth celebrating." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DATA.achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity:0, y:30 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, amount:.3 }}
              transition={{ duration:.6, delay: i * 0.07 }}
              className="card-warm rounded-2xl p-6 cursor-target"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#B5532A] to-[#C9A24B] grid place-items-center text-[#FBF4E8] mb-4">
                <a.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#2A1810]">{a.title}</h3>
              <p className="text-sm text-[#4A2E22]/75 mt-1">{a.org}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CONTACT
============================================================ */
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', msg: '' })

  const submit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', msg: '' })
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_1ckr2y6',
          template_id: 'template_tcby4wb',
          user_id: 'SrAMRBFGfd1nZ6STT',
          template_params: {
            from_name: form.name,
            from_email: form.email,
            message: form.message,
            to_name: 'Karthikeyan',
          },
        }),
      })
      if (res.ok) {
        setStatus({ state: 'success', msg: "Thanks! I'll get back to you within 24h." })
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus({ state: 'error', msg: 'Something went wrong. Please try again.' })
      }
    } catch (err) {
      setStatus({ state: 'error', msg: 'Network error. Please try again.' })
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle eyebrow={<>Get In Touch <span className="text-[#C9A24B]">·</span> 07</>} title="Let's build something." sub="Open to AI/ML internships, freelance and full-time roles." />

        <div className="grid md:grid-cols-5 gap-8">
          <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true, amount:.3 }} transition={{ duration:.7 }} className="md:col-span-2 card-warm rounded-3xl p-8">
            <h3 className="font-display text-2xl font-bold text-[#2A1810]">Reach me directly</h3>
            <p className="text-sm text-[#4A2E22]/75 mt-2">Prefer email? Drop a note — I usually reply within a day.</p>
            <div className="mt-6 space-y-4">
              <a href={`mailto:${DATA.email}`} className="flex items-center gap-3 group">
                <div className="w-11 h-11 rounded-xl bg-[#B5532A]/10 grid place-items-center text-[#B5532A] group-hover:bg-[#B5532A] group-hover:text-[#FBF4E8] transition"><Mail className="w-5 h-5" /></div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[#B5532A]">Email</div>
                  <div className="font-semibold text-[#2A1810] text-sm">{DATA.email}</div>
                </div>
              </a>
              <a href={`tel:${DATA.phone}`} className="flex items-center gap-3 group">
                <div className="w-11 h-11 rounded-xl bg-[#B5532A]/10 grid place-items-center text-[#B5532A] group-hover:bg-[#B5532A] group-hover:text-[#FBF4E8] transition"><Phone className="w-5 h-5" /></div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[#B5532A]">Phone</div>
                  <div className="font-semibold text-[#2A1810] text-sm">{DATA.phone}</div>
                </div>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#B5532A]/10 grid place-items-center text-[#B5532A]"><MapPin className="w-5 h-5" /></div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[#B5532A]">Location</div>
                  <div className="font-semibold text-[#2A1810] text-sm">{DATA.location}</div>
                </div>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <a href={DATA.github} target="_blank" rel="noreferrer" className="cursor-target w-11 h-11 grid place-items-center rounded-full bg-[#FBF4E8] border border-[#B5532A]/20 hover:bg-[#2A1810] hover:text-[#FBF4E8] transition"><Github className="w-5 h-5" /></a>
              <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="cursor-target w-11 h-11 grid place-items-center rounded-full bg-[#FBF4E8] border border-[#B5532A]/20 hover:bg-[#0A66C2] hover:text-white transition"><Linkedin className="w-5 h-5" /></a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer" className="cursor-target w-11 h-11 grid place-items-center rounded-full bg-[#FBF4E8] border border-[#B5532A]/20 hover:bg-[#B5532A] hover:text-[#FBF4E8] transition"><FileText className="w-5 h-5" /></a>
            </div>
          </motion.div>

          <motion.form onSubmit={submit} initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true, amount:.3 }} transition={{ duration:.7 }} className="md:col-span-3 card-warm rounded-3xl p-8">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Your Name" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="John Doe" />
              <Field label="Email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} placeholder="john@example.com" />
            </div>
            <Field label="Message" textarea value={form.message} onChange={v => setForm({ ...form, message: v })} placeholder="Tell me about the role or project…" />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#4A2E22]/70">By submitting, you agree to be contacted by Karthikeyan.</div>
              <button type="submit" disabled={status.state === 'loading'} className="btn-primary cursor-target">
                {status.state === 'loading' ? 'Sending…' : 'Send Message'} <Send className="w-4 h-4" />
              </button>
            </div>
            <AnimatePresence>
              {status.msg && (
                <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className={`mt-4 text-sm px-4 py-3 rounded-xl ${status.state === 'success' ? 'bg-green-100/60 text-green-900 border border-green-300' : 'bg-red-100/60 text-red-900 border border-red-300'}`}>
                  {status.msg}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, value, onChange, type = 'text', placeholder, textarea = false }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-[#B5532A] font-semibold mb-2">{label}</span>
      {textarea ? (
        <textarea
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={5}
          className="w-full px-4 py-3 mt-1 rounded-xl bg-[#FBF4E8] border border-[#B5532A]/20 focus:border-[#B5532A] focus:ring-2 focus:ring-[#B5532A]/20 outline-none transition text-[#2A1810] placeholder:text-[#4A2E22]/40 resize-none"
        />
      ) : (
        <input
          required
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 rounded-xl bg-[#FBF4E8] border border-[#B5532A]/20 focus:border-[#B5532A] focus:ring-2 focus:ring-[#B5532A]/20 outline-none transition text-[#2A1810] placeholder:text-[#4A2E22]/40"
        />
      )}
    </label>
  )
}

/* ============================================================
   FOOTER + BACK TO TOP
============================================================ */
function Footer() {
  return (
    <footer className="relative pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#2A1810] to-transparent opacity-95" />
      <div className="relative max-w-7xl mx-auto px-6 text-[#FBF4E8]">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B5532A] to-[#C9A24B] grid place-items-center font-display text-lg font-bold">K</div>
              <div>
                <div className="font-display font-bold text-lg">{DATA.name}</div>
                <div className="text-xs uppercase tracking-[0.25em] text-[#C9A24B]">{DATA.title}</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#FBF4E8]/70 max-w-sm">Engineering scalable AI systems with curiosity, craft and care.</p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-[#C9A24B] font-semibold">Navigate</div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {NAV_LINKS.map(l => (
                <a key={l.id} href={`#${l.id}`} className="hover:text-[#C9A24B] transition">{l.label}</a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-[#C9A24B] font-semibold">Elsewhere</div>
            <div className="mt-4 flex gap-3">
              <a href={DATA.github} target="_blank" rel="noreferrer" className="w-10 h-10 grid place-items-center rounded-full border border-[#FBF4E8]/20 hover:bg-[#FBF4E8] hover:text-[#2A1810] transition"><Github className="w-4 h-4" /></a>
              <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 grid place-items-center rounded-full border border-[#FBF4E8]/20 hover:bg-[#FBF4E8] hover:text-[#2A1810] transition"><Linkedin className="w-4 h-4" /></a>
              <a href={`mailto:${DATA.email}`} className="w-10 h-10 grid place-items-center rounded-full border border-[#FBF4E8]/20 hover:bg-[#FBF4E8] hover:text-[#2A1810] transition"><Mail className="w-4 h-4" /></a>
            </div>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm hover:text-[#C9A24B] transition"><Download className="w-4 h-4" /> Download Resume <ArrowUpRight className="w-3 h-3" /></a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-[#FBF4E8]/10 flex flex-wrap justify-between items-center gap-3 text-xs text-[#FBF4E8]/60">
          <div>© {new Date().getFullYear()} {DATA.name}. Crafted with care.</div>
          <div>Designed &amp; built with Next.js · Tailwind · Framer Motion</div>
        </div>
      </div>
    </footer>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-5 bottom-5 z-50 w-12 h-12 rounded-full grid place-items-center bg-gradient-to-br from-[#B5532A] to-[#C9622A] text-[#FBF4E8] shadow-xl hover:scale-110 transition cursor-target"
          aria-label="Back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ============================================================
   APP
============================================================ */
function App() {
  const [loaded, setLoaded] = useState(false)
  const [active, setActive] = useState('home')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(e.target.id)
      })
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 })
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [loaded])

  return (
    <main className="grain relative">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <AnimatePresence>{!loaded && <Loader onDone={() => setLoaded(true)} />}</AnimatePresence>
      <Nav active={active} />
      <SocialBar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  )
}

export default App
