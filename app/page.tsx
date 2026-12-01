"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, BrainCircuit, Code2, Cpu,
  Layers3, Menu, MonitorSmartphone, X
} from "lucide-react";

const projects = [
  {
    name: "Nour",
    category: "Consumer technology",
    description: "A phone concept and the beginning of a wider mobile technology brand.",
    icon: MonitorSmartphone,
    number: "01",
    stage: "Concept / development",
  },
  {
    name: "SnapStudy",
    category: "Learning software",
    description: "A study product built around active learning, practice, and useful feedback.",
    icon: BrainCircuit,
    number: "02",
    stage: "Product development",
  },
  {
    name: "Vitreous",
    category: "Desktop software",
    description: "A browser project focused on a deliberate interface and everyday utility.",
    icon: Layers3,
    number: "03",
    stage: "Product development",
  },
];

const disciplines = [
  { icon: BrainCircuit, title: "Applied AI", detail: "Building practical AI features and experiments." },
  { icon: Code2, title: "Software", detail: "Designing and engineering digital products." },
  { icon: Cpu, title: "Technology", detail: "Exploring devices, systems, and new interfaces." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="header">
        <a className="wordmark" href="#top" aria-label="OpenMinde AI home">
          <span className="wordmark-symbol">O<span>M</span></span>
          <span>OPENMINDE <span className="wordmark-ai">AI</span></span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#company">Company</a>
          <a href="#work">Projects</a>
          <a href="#approach">Approach</a>
        </nav>
        <a className="header-link" href="#contact">Contact <ArrowUpRight size={15} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} aria-label="Mobile navigation">
            {[["#company", "Company"], ["#work", "Projects"], ["#approach", "Approach"], ["#contact", "Contact"]].map(([href, label]) => (
              <a href={href} key={href} onClick={closeMenu}>{label}<ArrowUpRight size={16} /></a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <section className="hero" id="top">
        <div className="hero-meta"><span>INDEPENDENT TECHNOLOGY COMPANY</span><span>EST. 2026</span></div>
        <div className="hero-main">
          <h1>We make<br /><span>technology</span><br />make sense.</h1>
          <div className="hero-aside">
            <div className="hero-rule" />
            <p>OpenMinde is a small, independent team building software, AI experiments, and products of our own.</p>
            <a href="#work" className="round-link" aria-label="Explore projects"><ArrowDownRight size={23} /></a>
          </div>
        </div>
        <div className="hero-bottom"><span>THINK CLEARLY. BUILD USEFULLY.</span><span>SWEDEN · WORKING EVERYWHERE</span></div>
      </section>

      <section className="company section" id="company">
        <div className="section-label"><span>01</span> / THE COMPANY</div>
        <div className="company-grid">
          <h2>Small team.<br /><span>Long horizon.</span></h2>
          <div className="company-copy">
            <p className="lead">We are building OpenMinde one product, one skill, and one honest iteration at a time.</p>
            <p>Our work spans AI, software, and consumer technology. We care about the details behind the interface as much as the experience in front of it.</p>
          </div>
        </div>
        <div className="discipline-list">
          {disciplines.map(({ icon: Icon, title, detail }, index) => (
            <article className="discipline" key={title}>
              <span className="discipline-number">0{index + 1}</span>
              <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{detail}</p>
              <ArrowUpRight className="discipline-arrow" size={17} />
            </article>
          ))}
        </div>
      </section>

      <section className="work section" id="work">
        <div className="section-label"><span>02</span> / WORK IN PROGRESS</div>
        <div className="work-heading">
          <h2>Made here.<br /><span>Still becoming.</span></h2>
          <p>These are active directions—not a catalogue of finished products. We show the work as it is.</p>
        </div>
        <div className="project-list">
          {projects.map(({ icon: Icon, ...project }) => (
            <article className="project" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className="project-icon"><Icon size={25} strokeWidth={1.5} /></div>
              <div className="project-copy">
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <span className="project-stage">{project.stage}</span>
              <ArrowUpRight className="project-arrow" size={20} />
            </article>
          ))}
        </div>
      </section>

      <section className="approach section" id="approach">
        <div className="section-label"><span>03</span> / HOW WE WORK</div>
        <div className="approach-content">
          <p className="approach-index">A WORKING PRINCIPLE</p>
          <h2>Less theatre.<br /><span>More substance.</span></h2>
          <p className="approach-description">We would rather ship something useful, learn from it, and improve it than decorate an idea and call it progress.</p>
        </div>
        <div className="approach-foot"><span>OPENMINDE AI</span><span>INDEPENDENT BY DESIGN</span></div>
      </section>

      <section className="contact section" id="contact">
        <div className="section-label"><span>04</span> / CONTACT</div>
        <div className="contact-row">
          <h2>Have something<br />worth building?</h2>
          <a className="contact-link" href="https://github.com/yazoniplay" target="_blank" rel="noreferrer">
            <span>Find us on GitHub</span><ArrowUpRight size={21} />
          </a>
        </div>
      </section>

      <footer className="footer">
        <a className="wordmark footer-mark" href="#top"><span className="wordmark-symbol">O<span>M</span></span><span>OPENMINDE <span className="wordmark-ai">AI</span></span></a>
        <span>© 2026 OPENMINDE AI</span>
        <a href="#top">BACK TO TOP <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}
