"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2,
  GraduationCap, Menu, PanelsTopLeft, Smartphone, X
} from "lucide-react";

const projects = [
  {
    name: "Nour",
    type: "Mobile technology",
    description: "A new phone concept, with a product identity and a wider vision for mobile technology.",
    icon: Smartphone,
    accent: "project-turquoise",
    mark: "N",
  },
  {
    name: "SnapStudy",
    type: "Learning platform",
    description: "Tools that make studying more active: understand a topic, practise it, and track progress.",
    icon: GraduationCap,
    accent: "project-blue",
    mark: "S",
  },
  {
    name: "Vitreous",
    type: "Desktop software",
    description: "A browser experience shaped around focus, useful controls, and considered interface design.",
    icon: PanelsTopLeft,
    accent: "project-navy",
    mark: "V",
  },
];

const capabilities = [
  { icon: BrainCircuit, title: "Artificial intelligence", text: "Useful AI features, intelligent tools, and experiments with a clear purpose." },
  { icon: Code2, title: "Software & products", text: "From first sketch to working software, built with care for the details." },
  { icon: Smartphone, title: "Technology", text: "Exploring the devices and digital experiences people use every day." },
];

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 42 42" role="img" aria-label="OpenMinde symbol">
      <path d="M25.8 5.5H16A15.5 15.5 0 0 0 16 36.5h9.8" fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" />
      <path d="M16.2 14.2h9.6a6.8 6.8 0 0 1 0 13.6h-9.6" fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" />
      <path d="M21 21h15" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="OpenMinde AI home">
          <BrandMark />
          <span>openminde<span className="brand-ai">.ai</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Our work</a>
          <a href="#capabilities">What we do</a>
        </nav>
        <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={16} /></a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          {[["#about", "About"], ["#projects", "Our work"], ["#capabilities", "What we do"], ["#contact", "Contact"]].map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}<ArrowUpRight size={17} /></a>)}
        </motion.nav>}
      </AnimatePresence>

      <section className="hero" id="home">
        <div className="hero-topline"><span>Independent AI & technology company</span><span className="location-mark"><span /> Sweden · Building worldwide</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> A curious team. A bigger horizon.</p>
            <h1>Ideas into<br /><span className="serif-accent">something</span><br />real.</h1>
            <p className="hero-description">We create software, explore AI, and build technology with a point of view.</p>
            <a className="hero-button" href="#projects">Explore what we’re building <ArrowDown size={17} /></a>
          </div>
          <div className="hero-art" aria-label="OpenMinde visual identity">
            <div className="art-glow" />
            <div className="art-grid" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core"><BrandMark /><span>OPEN<br />MINDE</span></div>
            <div className="art-caption"><span>Curiosity, engineered.</span><span>OM / 2026</span></div>
            <div className="art-tag tag-top">AI <span>+</span> SOFTWARE</div>
            <div className="art-tag tag-bottom">MADE TO MATTER <ArrowUpRight size={13} /></div>
          </div>
        </div>
        <div className="hero-bottomline"><span>We build with intention.</span><span>Scroll to discover <ArrowDown size={14} /></span></div>
      </section>

      <section className="intro-section" id="about">
        <div className="intro-kicker">A different kind of technology company</div>
        <div className="intro-content">
          <h2>Not here to chase<br />the <span className="serif-accent">next big thing.</span></h2>
          <div className="intro-text">
            <p className="intro-lead">We’re here to make it.</p>
            <p>OpenMinde is an independent team exploring the intersection of AI, software, and consumer technology. We turn questions into prototypes, prototypes into products, and every project into a chance to get better.</p>
            <a className="text-link" href="#capabilities">Meet our approach <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line" /> Our work</p><h2>Built from<br /><span className="serif-accent">curiosity.</span></h2></div>
          <p>Different ideas. One shared belief: technology should feel thoughtfully made.</p>
        </div>
        <div className="project-grid">
          {projects.map(({ icon: Icon, ...project }) => (
            <article className={`project-card ${project.accent}`} key={project.name}>
              <div className="project-visual">
                <div className="project-visual-top"><span>{project.type}</span><Icon size={19} strokeWidth={1.7} /></div>
                <div className="project-glyph">{project.mark}</div>
                <div className="project-visual-bottom"><span>OPENMINDE LAB</span><span>IN DEVELOPMENT</span></div>
              </div>
              <div className="project-info"><div><h3>{project.name}</h3><p>{project.description}</p></div><span className="project-link" aria-hidden="true"><ArrowUpRight size={19} /></span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities-section" id="capabilities">
        <div className="capabilities-head"><p className="eyebrow"><span className="eyebrow-line" /> What we do</p><h2>Think broadly.<br /><span className="serif-accent">Build precisely.</span></h2><p className="capabilities-intro">Our interests are wide. Our standard is simple: make it useful, make it work, make it better.</p></div>
        <div className="capability-list">
          {capabilities.map(({ icon: Icon, title, text }) => <article className="capability" key={title}><div className="capability-icon"><Icon size={23} strokeWidth={1.65} /></div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="capability-arrow" size={18} /></article>)}
        </div>
      </section>

      <section className="closing-section" id="contact">
        <div className="closing-pattern" />
        <p className="eyebrow"><span className="eyebrow-line" /> Open minds. Open possibilities.</p>
        <h2>Let’s make<br /><span className="serif-accent">something matter.</span></h2>
        <a className="closing-button" href="https://github.com/yazoniplay" target="_blank" rel="noreferrer">Connect with our team <ArrowUpRight size={18} /></a>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><BrandMark /><span>openminde<span className="brand-ai">.ai</span></span></a>
        <span>Independent by nature. Built with intention.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
