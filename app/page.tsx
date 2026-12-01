"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, Atom, BrainCircuit, Cpu, Menu, Orbit, Plus, Sparkles, X, Zap } from "lucide-react";

const projects = [
  { number: "01", name: "OpenMinde Core", type: "AI infrastructure", description: "A foundation for intelligent workflows, orchestration, and connected systems.", status: "IN DEVELOPMENT", mark: "◎" },
  { number: "02", name: "Nour", type: "Consumer technology", description: "Exploring a more thoughtful relationship between people and their devices.", status: "IN DEVELOPMENT", mark: "N" },
  { number: "03", name: "SnapStudy", type: "Learning technology", description: "Making learning more adaptive through focused tools and intelligent assistance.", status: "IN DEVELOPMENT", mark: "✳" },
];

const capabilities = [
  { icon: BrainCircuit, index: "01", title: "Artificial intelligence", text: "Intelligent systems designed to make complex work feel simple." },
  { icon: Cpu, index: "02", title: "Software engineering", text: "Reliable digital products, engineered with purpose and precision." },
  { icon: Orbit, index: "03", title: "Research & development", text: "Exploring emerging technologies and turning promising ideas into reality." },
  { icon: Atom, index: "04", title: "Product innovation", text: "From first principles to useful experiences people can depend on." },
];

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let width = 0, height = 0;
    let particles: { x:number; y:number; vx:number; vy:number; r:number }[] = [];
    let pointer = { x: -1000, y: -1000 };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
      width = rect.width; height = rect.height;
      canvas.width = width * dpr; canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(105, Math.floor(width * height / 10500));
      particles = Array.from({ length: count }, () => ({ x: Math.random()*width, y: Math.random()*height, vx:(Math.random()-.5)*.24, vy:(Math.random()-.5)*.24, r:Math.random()*1.5+.45 }));
    };
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); pointer = { x:e.clientX-r.left, y:e.clientY-r.top }; };
    const draw = () => {
      ctx.clearRect(0,0,width,height);
      particles.forEach((p,i) => {
        p.x += p.vx; p.y += p.vy;
        if(p.x<0||p.x>width) p.vx *= -1;
        if(p.y<0||p.y>height) p.vy *= -1;
        const dx=p.x-pointer.x, dy=p.y-pointer.y, d=Math.hypot(dx,dy);
        if(d<115 && d>0){ p.x += dx/d*.18; p.y += dy/d*.18; }
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle="rgba(111,222,255,.62)"; ctx.fill();
        for(let j=i+1;j<particles.length;j++){
          const q=particles[j], dist=Math.hypot(p.x-q.x,p.y-q.y);
          if(dist<112){ ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.strokeStyle=`rgba(47,190,210,${(1-dist/112)*.14})`; ctx.lineWidth=.7; ctx.stroke(); }
        }
      });
      frame=requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize",resize); canvas.addEventListener("pointermove",move);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize",resize); canvas.removeEventListener("pointermove",move); };
  }, []);
  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}

function MagneticLink({ children, href, className="", target, rel }: { children:React.ReactNode; href:string; className?:string; target?:string; rel?:string }) {
  const ref=useRef<HTMLAnchorElement>(null);
  const [offset,setOffset]=useState({x:0,y:0});
  return <a ref={ref} href={href} className={className} target={target} rel={rel} onMouseMove={e=>{const r=ref.current?.getBoundingClientRect();if(r)setOffset({x:(e.clientX-r.left-r.width/2)*.12,y:(e.clientY-r.top-r.height/2)*.12});}} onMouseLeave={()=>setOffset({x:0,y:0})} style={{transform:`translate3d(${offset.x}px,${offset.y}px,0)`}}>{children}</a>;
}

export default function Home() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [active,setActive]=useState("home");
  const { scrollYProgress }=useScroll();
  const scaleX=useTransform(scrollYProgress,[0,1],[0,1]);
  useEffect(()=>{
    const ids=["home","about","capabilities","work","contact"];
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id);}),{rootMargin:"-35% 0px -55% 0px"});
    ids.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el);});
    return()=>observer.disconnect();
  },[]);
  const closeMenu=()=>setMenuOpen(false);
  return (
    <main>
      <motion.div className="scroll-progress" style={{scaleX}} />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="OpenMinde AI home"><span className="brand-symbol"><span/><span/><span/></span><span>openminde<span className="brand-ai">.ai</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {[["about","About"],["capabilities","Capabilities"],["work","Selected work"]].map(([id,label])=><a key={id} href={`#${id}`} className={active===id?"nav-active":""}>{label}</a>)}
        </nav>
        <MagneticLink href="#contact" className="header-cta">Let’s talk <ArrowUpRight size={15}/></MagneticLink>
        <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?"Close menu":"Open menu"}>{menuOpen?<X/>:<Menu/>}</button>
      </header>
      <AnimatePresence>{menuOpen&&<motion.div className="mobile-menu" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{[["about","About"],["capabilities","Capabilities"],["work","Selected work"],["contact","Contact"]].map(([id,label])=><a key={id} href={`#${id}`} onClick={closeMenu}>{label}<ArrowUpRight size={17}/></a>)}</motion.div>}</AnimatePresence>

      <section className="hero" id="home">
        <div className="hero-grid"/>
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <ParticleField/>
        <div className="hero-content">
          <motion.div className="eyebrow" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.15}}><span className="live-dot"/><span>INDEPENDENT AI & TECHNOLOGY COMPANY</span><span className="eyebrow-line"/></motion.div>
          <div className="hero-title-wrap">
            <motion.h1 initial={{opacity:0,y:55,filter:"blur(14px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} transition={{duration:1.05,ease:[.16,1,.3,1],delay:.25}}>Intelligence<span className="title-line">in <span className="gradient-text">motion.</span></span></motion.h1>
            <motion.div className="hero-orbit" initial={{opacity:0,scale:.55,rotate:-35}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.5,ease:[.16,1,.3,1],delay:.5}}>
              <div className="orbit-ring ring-a"/><div className="orbit-ring ring-b"/><div className="orbit-ring ring-c"/>
              <div className="orbit-core"><Sparkles size={27}/></div><i className="orbit-node node-a"/><i className="orbit-node node-b"/><i className="orbit-node node-c"/>
            </motion.div>
          </div>
          <motion.div className="hero-bottom" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.8}}>
            <p>We build intelligent systems, thoughtful software, and technology that moves ideas forward.</p>
            <div className="hero-actions"><MagneticLink href="#work" className="button-primary">Explore our work <ArrowUpRight size={16}/></MagneticLink><a className="text-link" href="#about">Discover OpenMinde <ArrowDown size={15}/></a></div>
          </motion.div>
        </div>
        <div className="hero-index"><span>01 / 04</span><span className="index-rule"/></div>
        <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
        <div className="hero-coordinate">INDEPENDENT / GLOBAL</div>
      </section>

      <section className="intro-section section-pad" id="about">
        <div className="section-kicker"><span>01</span><span className="kicker-line"/><span>WHO WE ARE</span></div>
        <div className="intro-layout">
          <motion.h2 className="intro-heading" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.8}}>The future isn’t<br/>something we <span className="muted-text">wait for.</span><br/><span className="gradient-text">It’s something we build.</span></motion.h2>
          <motion.div className="intro-copy" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.8,delay:.15}}><p>OpenMinde AI is an independent AI and technology company focused on building useful, intelligent products and systems.</p><p>We bring ideas, engineering, and experimentation together — moving from what could be to what works.</p><a href="#capabilities" className="underlined-link">What drives us <ArrowUpRight size={15}/></a></motion.div>
        </div>
        <div className="signal-strip"><div><span className="signal-number">01</span><span>THINK DEEPLY</span></div><div><span className="signal-number">02</span><span>BUILD BOLDLY</span></div><div><span className="signal-number">03</span><span>MOVE FORWARD</span></div><div className="signal-orbit"><Orbit size={23}/></div></div>
      </section>

      <section className="capabilities-section section-pad" id="capabilities">
        <div className="section-kicker"><span>02</span><span className="kicker-line"/><span>WHAT WE DO</span></div>
        <div className="section-heading-row"><h2>Ideas into <span className="gradient-text">systems.</span></h2><p>Four disciplines. One direction: meaningful technology.</p></div>
        <div className="capability-grid">{capabilities.map((item,i)=><motion.article className="capability-card" key={item.index} initial={{opacity:0,y:35,rotateX:8}} whileInView={{opacity:1,y:0,rotateX:0}} viewport={{once:true,amount:.2}} transition={{duration:.65,delay:i*.1}} whileHover={{y:-8,rotateX:-2,transition:{duration:.25}}}><div className="card-top"><span>{item.index} / 04</span><item.icon size={22} strokeWidth={1.4}/></div><div className="card-bottom"><h3>{item.title}</h3><p>{item.text}</p><span className="card-plus"><Plus size={16}/></span></div><div className="card-aura"/></motion.article>)}</div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-kicker"><span>03</span><span className="kicker-line"/><span>SELECTED WORK</span></div>
        <div className="section-heading-row"><h2>Built with <span className="gradient-text">intent.</span></h2><p>A growing ecosystem of products and experiments.</p></div>
        <div className="project-list">{projects.map((project,i)=><motion.article className="project-row" key={project.number} initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.25}} transition={{duration:.65,delay:i*.1}}><span className="project-number">{project.number}</span><div className="project-mark">{project.mark}</div><div className="project-info"><span>{project.type}</span><h3>{project.name}</h3><p>{project.description}</p></div><div className="project-status"><span className="status-dot"/>{project.status}</div><ArrowUpRight className="project-arrow" size={20}/></motion.article>)}</div>
        <p className="work-note"><span className="live-dot"/> MORE IN DEVELOPMENT <span>—</span> We are just getting started.</p>
      </section>

      <section className="manifesto-section">
        <div className="manifesto-glow"/>
        <div className="manifesto-inner"><span className="manifesto-label"><Zap size={14}/> OUR PRINCIPLE</span><motion.p initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.9}}>Technology should not just be impressive.<br/><span>It should make a difference.</span></motion.p><div className="manifesto-foot"><span>OPENMINDE AI / INDEPENDENT</span><span>BUILT FOR WHAT’S NEXT <ArrowUpRight size={13}/></span></div></div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="section-kicker"><span>04</span><span className="kicker-line"/><span>GET IN TOUCH</span></div>
        <div className="contact-content"><div><span className="contact-overline">HAVE AN IDEA?</span><h2>Let’s build<br/><span className="gradient-text">what’s next.</span></h2></div><MagneticLink href="https://github.com/yazoniplay" target="_blank" rel="noreferrer" className="contact-button"><span>Start a conversation</span><ArrowUpRight size={22}/></MagneticLink></div>
      </section>
      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-symbol"><span/><span/><span/></span><span>openminde<span className="brand-ai">.ai</span></span></a><span>INDEPENDENT BY NATURE. INTELLIGENT BY DESIGN.</span><a href="https://github.com/yazoniplay" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13}/></a><span>© 2026 OPENMINDE AI</span></footer>
    </main>
  );
}
