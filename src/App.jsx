import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, MapPin, Phone, ExternalLink, Send, Linkedin, Gamepad2, Database, ServerCog, Boxes, ChevronsDown } from 'lucide-react'
import profileImg from '../RahulUQ-photoaidcom-cropped.jpeg'

const DATA = {
  name: "Rahul Sagar Pabba",
  role: "Software Engineering Student · Entrepreneur",
  location: "Woolloongabba, QLD",
  email: "rahulsagarpabba5@gmail.com",
  phone: "0430007554",
  summary: "Dynamic entrepreneur and software developer with a track record across research, startups and full‑stack dev. Skilled in React, cloud-native backends, data pipelines and product thinking.",
  links: {
    github: "https://github.com/rahulsagar500",
    linkedin: "https://www.linkedin.com/in/rahul-sagar-pabba-b76963227/",
    resume: "/resume.pdf"
  },
  skills: [
    "Full‑stack Entrepreneurship",
    "Programming (DSA, OS)",
    "UI Design (Figma, Canva)",
    "Game Dev (Java, LibGDX)",
    "DevOps (Agile)",
    "Social Media Marketing",
    "Undergraduate Research",
    "Multitasking & Organization",
    "Research Paper Writing"
  ],
  education: {
    degree: "B.Sc. (Software Engineering)",
    uni: "The University of Queensland",
    dates: "Expected Dec 2025",
    extras: [
      "Global Connect (2023)",
      "Thesis: Red teaming for RAG‑based chatbots"
    ]
  },
  experience: [
    {
      title: "Research & Development Intern",
      org: "The University of Queensland",
      location: "Saint Lucia, QLD",
      dates: "Jun 2024 – Present",
      bullets: [
        "Red teaming & evaluation for RAG‑based chatbots",
        "Collaborated across disciplines; drove milestones",
        "Managed experiments and reporting"
      ]
    },
    {
      title: "Startup Founder",
      org: "Ventures (UQ)",
      location: "Saint Lucia, QLD",
      dates: "Jun 2024 – Nov 2025",
      bullets: [
        "Beach‑clean robotics concept, top‑6 of 40 teams",
        "Developed automation concepts & GTM insights",
        "Led sprints and stakeholder engagement"
      ]
    },
    {
      title: "Software Developer Intern",
      org: "AnalystAI",
      location: "Hanoi, Vietnam",
      dates: "Oct 2024 – Jan 2025",
      bullets: [
        "Full‑stack features with Supabase",
        "Used Gemini API + LlamaIndex for PDF vectorization",
        "Shipped via GitHub + JIRA; tested with Postman"
      ]
    }
  ],
  projects: [
    {
      name: "Foodable-Cloud native food‑waste marketplace",
      blurb: "Microservices on Kubernetes with a React/Vite SPA, Express APIs, Prisma ORM and PostgreSQL. Features auth, catalog, orders, and a gateway; infra via Terraform on GCP.",
      links: [],
      tags: ["React", "Vite", "Express", "Prisma", "PostgreSQL", "Kubernetes", "Terraform", "GCP"]
    },
    {
      name: "UFV (Unmanned Fire Vehicle)",
      blurb: "Arduino-based vehicle that detects temperature and auto‑activates water pump until safe thresholds are restored.",
      links: [],
      tags: ["Arduino", "Sensors"]
    },
    {
      name: "LibGDX Survival Game",
      blurb: "Java survival game with multiple enemy entities, Gradle build, Kanban workflow and SonarCloud metrics.",
      links: [],
      tags: ["Java", "LibGDX", "Gradle"]
    },
    {
      name: "Movie Analytics",
      blurb: "20‑year Hollywood dataset analysis: budget, revenue, genre and ratings; predictive modelling and visualization.",
      links: [],
      tags: ["Python", "MATLAB", "Visualization"]
    },
    {
      name: "Menu Scan Order",
      blurb: "Full‑stack web app for restaurant chains with menu management and QR‑based table ordering.",
      links: [],
      tags: ["PHP", "CodeIgniter", "JS"]
    },
    {
      name: "Calendar Task (AWS)",
      blurb: "Task manager deployed with S3, EC2, ECS and CloudFront; improved scalability and deployment automation.",
      links: [],
      tags: ["AWS", "S3", "ECS", "CloudFront"]
    }
  ]
}

function SectionTitle({ icon: Icon, children }){
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 rounded-2xl bg-blue-50 text-blue-600">
        <Icon className="w-5 h-5" />
      </div>
      <h2 className="text-xl font-semibold">{children}</h2>
    </div>
  )
}

function Chip({ children }){
  return <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">{children}</span>
}

function Nav(){
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="font-semibold inline-flex items-center gap-2">
          <img src={profileImg} alt="Profile" className="h-6 w-6 rounded-full object-cover ring-1 ring-gray-200" />
          <span>Rahul Sagar Pabba</span>
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <a href="#projects" className="hover:text-blue-600">Projects</a>
          <a href="#experience" className="hover:text-blue-600">Experience</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
          <a href={DATA.links.resume} className="hover:text-blue-600" target="_blank" rel="noreferrer">Resume</a>
        </nav>
      </div>
    </header>
  )
}

function Hero(){
  return (
    <section className="gradient">
      <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight"
          >
            {DATA.name}
          </motion.h1>
          <p className="mt-2 text-lg text-gray-700">{DATA.role}</p>
          <p className="mt-4 text-gray-600">{DATA.summary}</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <a href={DATA.links.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:shadow-glow">
              <ExternalLink className="w-4 h-4"/> View Resume
            </a>
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DATA.email)}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-gray-50" target="_blank" rel="noreferrer">
              <Mail className="w-4 h-4"/> Email
            </a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
            <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4"/>{DATA.location}</span>
            <span className="inline-flex items-center gap-1"><Phone className="w-4 h-4"/>{DATA.phone}</span>
          </div>
          <div className="mt-6 flex gap-4 text-gray-600">
            <a className="hover:text-blue-600" href={DATA.links.github} target="_blank" rel="noreferrer"><Github className="w-5 h-5"/></a>
            <a className="hover:text-blue-600" href={DATA.links.linkedin} target="_blank" rel="noreferrer"><Linkedin className="w-5 h-5"/></a>
          </div>
          <div className="mt-10 text-gray-500 text-sm inline-flex items-center gap-2">
            <ChevronsDown className="w-4 h-4"/> Scroll
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card title="Cloud & Data" icon={ServerCog}>
            <ul className="text-sm text-gray-600 list-disc ml-4 space-y-1">
              <li>Kubernetes, Terraform, GCP</li>
              <li>PostgreSQL, Prisma</li>
              <li>APIs & microservices</li>
            </ul>
          </Card>
          <Card title="Frontend" icon={ExternalLink}>
            <ul className="text-sm text-gray-600 list-disc ml-4 space-y-1">
              <li>React, Vite, Tailwind</li>
              <li>Design in Figma/Canva</li>
              <li>Accessible UI patterns</li>
            </ul>
          </Card>
          <Card title="Games & Sim" icon={Gamepad2}>
            <ul className="text-sm text-gray-600 list-disc ml-4 space-y-1">
              <li>Java + LibGDX</li>
              <li>Gradle, SonarCloud</li>
            </ul>
          </Card>
          <Card title="Ops & Tooling" icon={Boxes}>
            <ul className="text-sm text-gray-600 list-disc ml-4 space-y-1">
              <li>Agile, GitHub, JIRA</li>
              <li>CI/CD, Testing</li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Card({ title, icon: Icon, children }){
  return (
    <div className="rounded-2xl border p-5 hover:shadow-lg transition bg-white">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 rounded-xl bg-gray-50 text-gray-700"><Icon className="w-4 h-4"/></div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Skills(){
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <SectionTitle icon={Database}>Skills</SectionTitle>
      <div className="ticker rounded-2xl bg-white/40 backdrop-blur-sm">
        <div className="ticker__track">
          {[...DATA.skills, ...DATA.skills].map((s, i) => (
            <Chip key={`${s}-${i}`}>{s}</Chip>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience(){
  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 py-12">
      <SectionTitle icon={ServerCog}>Experience</SectionTitle>
      <div className="space-y-6">
        {DATA.experience.map((e, idx) => (
          <div key={idx} className="rounded-2xl border p-5">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <h3 className="font-semibold">{e.title}</h3>
                <p className="text-sm text-gray-600">{e.org} • {e.location}</p>
              </div>
              <span className="text-sm text-gray-500">{e.dates}</span>
            </div>
            <ul className="mt-3 text-sm text-gray-700 list-disc ml-5 space-y-1">
              {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects(){
  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 py-12">
      <SectionTitle icon={ExternalLink}>Featured Projects</SectionTitle>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DATA.projects.map((p, idx) => (
          <div key={idx} className="rounded-2xl border p-5 hover:shadow-lg transition bg-white">
            <h3 className="font-semibold">{p.name}</h3>
            <p className="mt-2 text-sm text-gray-700">{p.blurb}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map(t => <Chip key={t}>{t}</Chip>)}
            </div>
            <div className="mt-4 flex gap-3">
              {p.links?.map((l, i) => (
                <a key={i} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
                  <ExternalLink className="w-4 h-4"/>{l.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact(){
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null)

  async function sendToDiscord(e){
    e.preventDefault()
    setSending(true)
    setStatus(null)
    try{
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      })
      const data = await res.json()
      if(res.ok){
        setStatus({ ok: true, msg: 'Sent to Discord. I will get back to you soon!' })
        setName(""); setEmail(""); setMessage("")
      } else {
        setStatus({ ok: false, msg: data.error || 'Something went wrong.' })
      }
    }catch(err){
      setStatus({ ok: false, msg: err.message })
    }finally{
      setSending(false)
    }
  }

  const subject = 'Hello from your portfolio'
  const emailBody = `${message}\n\nFrom: ${name} (${email})`
  const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DATA.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`

  return (
    <section id="contact" className="max-w-3xl mx-auto px-4 py-12">
      <SectionTitle icon={Mail}>Contact</SectionTitle>
      <p className="text-gray-600 mb-6">Prefer email or Discord — whatever is easiest for you.</p>
      <form onSubmit={sendToDiscord} className="rounded-2xl border p-5 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-600">Your name</label>
            <input required value={name} onChange={e=>setName(e.target.value)} className="px-3 py-2 rounded-xl border focus:outline-none focus:shadow-glow" placeholder="Ada Lovelace"/>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-600">Your email</label>
            <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="px-3 py-2 rounded-xl border focus:outline-none focus:shadow-glow" placeholder="ada@example.com"/>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">Message</label>
          <textarea required rows={5} value={message} onChange={e=>setMessage(e.target.value)} className="px-3 py-2 rounded-xl border focus:outline-none focus:shadow-glow" placeholder="Tell me about your idea..."/>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button disabled={sending} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:shadow-glow disabled:opacity-60">
            <Send className="w-4 h-4"/>{sending ? "Sending..." : "Send to Discord"}
          </button>
          <a href={gmailCompose} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-gray-50">
            <Mail className="w-4 h-4"/> Email Me (Gmail)
          </a>
        </div>
        {status && (
          <div className={`text-sm ${status.ok ? "text-green-600" : "text-red-600"}`}>
            {status.msg}
          </div>
        )}
      </form>
    </section>
  )
}

function Footer(){
  return (
    <footer className="border-t mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-gray-600">
        © {new Date().getFullYear()} {DATA.name}
      </div>
    </footer>
  )
}

export default function App(){
  return (
    <div>
      <Nav />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  )
}
