import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import BlurText from './components/BlurText/BlurText.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import Magnet from './components/Magnet/Magnet.jsx';
import Aurora from './components/Aurora/Aurora.jsx';

const projects = [
  {
    number: '01', name: 'UNDER2MB', category: 'PRODUCT ENGINEERING',
    description: 'A multi-format file utility built around practical compression and document workflows. Focused on usable controls, predictable output and improving processing performance.',
    stack: ['Python', 'FastAPI', 'Pillow', 'FFmpeg'],
    status: 'Active development', href: 'https://github.com/monika14r-m/UNDER2MB', featured: true,
  },
  {
    number: '02', name: 'GNSS-GUARD', category: 'CYBERSECURITY / NAVIGATION',
    description: 'A simulation-first prototype for analysing NMEA navigation data and screening suspicious fix behaviour. Built to explore integrity checks without claiming field validation.',
    stack: ['Python', 'GNSS', 'NMEA', 'Security'],
    status: 'Prototype', href: 'https://github.com/monika14r-m/GNSS-GUARD',
  },
  {
    number: '03', name: 'WaveDecode', category: 'SIGNAL PROCESSING / SYSTEMS',
    description: 'A toolkit for exploring complex-baseband I/Q data, spectral characteristics and receive-side signal workflows.',
    stack: ['Python', 'DSP', 'I/Q', 'RF'],
    status: 'Development', href: 'https://github.com/monika14r-m/WaveDecode',
  },
  {
    number: '04', name: 'AEGIS-NN', category: 'APPLIED MACHINE LEARNING',
    description: 'A neural-network research project exploring automatic modulation classification and robust learning from communication signals.',
    stack: ['Python', 'Neural Networks', 'PyTorch', 'ML'],
    status: 'Research prototype', href: 'https://github.com/monika14r-m/AEGIS-NN',
  },
  {
    number: '05', name: 'SCOUT-X EXTENDED', category: 'UAV SYSTEMS / TELEMETRY SECURITY',
    description: 'A simulation-based study of UAV telemetry integrity, anomaly signals and trust-aware monitoring in a controlled software environment.',
    stack: ['Python', 'MAVLink', 'ArduPilot SITL', 'ROS 2'],
    status: 'Simulation research', href: 'https://github.com/monika14r-m/SCOUT-X-EXTENDED',
  },
  {
    number: '06', name: 'REDCANDLE / MARKETLAB', category: 'SOFTWARE / FINANCIAL SIMULATION',
    description: 'A browser-based educational paper-trading simulator for exploring market mechanics without connecting to a broker or placing real trades.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Simulation'],
    status: 'Live demo', href: 'https://github.com/monika14r-m/REDCANDLE',
    demo: 'https://monika14r-m.github.io/MarketLab---stock-simulator/',
  },
];

const filters = ['ALL', 'SECURITY', 'SYSTEMS', 'ML', 'PRODUCT'];
const focusAreas = [
  ['01', 'Cybersecurity', 'Integrity, threat modelling and resilient systems'],
  ['02', 'Navigation & defence tech', 'GNSS, telemetry and dependable autonomy'],
  ['03', 'Communications & DSP', 'Signals, I/Q data and receiver-side workflows'],
  ['04', 'Applied machine learning', 'Neural networks for real engineering problems'],
];
const stack = ['Python', 'C / C++', 'JavaScript', 'FastAPI', 'PyTorch', 'Linux', 'Git', 'Docker', 'Wireshark', 'ROS 2', 'MAVLink', 'DSP'];

function Arrow() { return <span className="arrow" aria-hidden="true">↗</span>; }

function ProjectCard({ project, index }) {
  return (
    <motion.div layout initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay: index * 0.045 }}>
      <SpotlightCard className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
        spotlightColor="#5C91FF" intensity={0.19} spotlightSize={310} borderGlow={0.72}
        proximity={90} smoothing={0.28} theme="dark">
        <div className="project-card__top">
          <span className="mono">PROJECT / {project.number}</span>
          <span className="project-status"><i />{project.status}</span>
        </div>
        <div className="project-card__body">
          <span className="project-category">{project.category}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <div className="project-card__bottom">
          <a href={project.href} target="_blank" rel="noreferrer">SOURCE CODE <Arrow /></a>
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO <Arrow /></a>}
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export default function App() {
  const [filter, setFilter] = useState('ALL');
  const visibleProjects = projects.filter(project => {
    if (filter === 'ALL') return true;
    if (filter === 'SECURITY') return /SECURITY|CYBERSECURITY|NAVIGATION/.test(project.category);
    if (filter === 'SYSTEMS') return /SYSTEMS|SIGNAL|UAV|NAVIGATION/.test(project.category);
    if (filter === 'ML') return /MACHINE LEARNING/.test(project.category);
    return /PRODUCT|SOFTWARE/.test(project.category);
  });

  return (
    <div className="portfolio">
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="Monika R home">M<span>.</span>R</a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">WORK <span>01</span></a>
          <a href="#about">APPROACH <span>02</span></a>
          <a href="#focus">FOCUS <span>03</span></a>
        </nav>
        <a className="nav-github" href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
      </header>

      <main id="top">
        <section className="hero">
          <Aurora className="hero-aurora" colorStops={['#1646A8', '#257BFF', '#34D6E8']}
            amplitude={0.85} blend={0.48} speed={0.42} height={0.24} scale={1.2}
            glow={0.42} brightness={0.78} layers={2} mouseInteraction paused={false}
            dpr={1} opacity={0.76} />
          <div className="hero-grid" />
          <div className="hero-inner">
            <div className="hero-meta"><span className="live-dot" /> ENGINEERING PORTFOLIO <span className="meta-divider">/</span> 2026—27</div>
            <div className="hero-copy">
              <p className="hero-kicker">MONIKA R. <span>—</span> SYSTEMS / SECURITY / SIGNALS</p>
              <h1 className="hero-title">
                <span><BlurText text="Engineering" className="hero-blur" trigger="load" delay={55} effect="focus" blur={13} stepDuration={0.42} /></span>
                <span><BlurText text="beyond the" className="hero-blur hero-title-muted" trigger="load" delay={75} effect="focus" blur={13} stepDuration={0.42} /></span>
                <span className="hero-title-accent"><BlurText text="expected." className="hero-blur" trigger="load" delay={95} effect="focus" blur={13} stepDuration={0.42} /></span>
              </h1>
              <p className="hero-description">I work across <strong>cybersecurity, communications, intelligent systems</strong> and applied machine learning — building, testing and questioning how technology behaves when reliability matters.</p>
              <div className="hero-actions">
                <Magnet padding={90} magnetStrength={4} maxOffset={9} tilt={2}>
                  <a className="button button-primary" href="#work">EXPLORE THE WORK <Arrow /></a>
                </Magnet>
                <a className="button button-quiet" href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">GITHUB PROFILE <Arrow /></a>
              </div>
            </div>
            <div className="hero-coordinate mono"><span>12°58' N</span><span>77°35' E</span><span>INDEPENDENT BUILDS / RESEARCH</span></div>
            <a className="scroll-cue mono" href="#work"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
          </div>
          <div className="hero-bottom-rule" />
        </section>

        <section className="work-section section-shell" id="work">
          <div className="section-topline"><span className="section-index">01 / SELECTED WORK</span><span className="section-note">A collection of things built, tested and explored.</span></div>
          <div className="work-heading">
            <h2>Proof lives in<br /><em>the details.</em></h2>
            <p>Projects across software, security and applied research. Each description reflects its actual scope and maturity.</p>
          </div>
          <div className="filter-bar" aria-label="Filter projects">
            <span className="mono filter-label">FILTER /</span>
            {filters.map(item => <button key={item} onClick={() => setFilter(item)} className={filter === item ? 'filter-button is-active' : 'filter-button'}>{item}</button>)}
            <span className="filter-count mono">{String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
          </div>
          <motion.div layout className="project-grid">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="section-topline"><span className="section-index">02 / APPROACH</span><span className="section-note">How I think about engineering.</span></div>
          <div className="about-grid">
            <div className="about-aside"><span className="about-index">M/R</span><span className="mono about-aside-label">BUILD · BREAK · UNDERSTAND</span></div>
            <div className="about-main">
              <h2>Curiosity starts the build.<br /><em>Evidence earns the claim.</em></h2>
              <p>I’m interested in systems that have to do more than look impressive. I care about what happens at the edges: noisy inputs, unexpected behaviour, failure modes, performance limits and the decisions that make software dependable.</p>
              <div className="principle-grid">
                <div><span>01</span><strong>Measure before claiming.</strong><p>Use evidence, not impressive-sounding numbers.</p></div>
                <div><span>02</span><strong>Design for failure.</strong><p>Test the edge cases, not only the happy path.</p></div>
                <div><span>03</span><strong>Make work reproducible.</strong><p>Document assumptions, scope and limitations.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="focus-section section-shell" id="focus">
          <div className="section-topline"><span className="section-index">03 / AREAS OF FOCUS</span><span className="section-note">Questions worth spending time on.</span></div>
          <div className="focus-layout">
            <h2>Where the<br /><em>curiosity goes.</em></h2>
            <div className="focus-list">
              {focusAreas.map(([number, title, detail]) => (
                <div className="focus-row" key={number}><span className="mono">{number}</span><div><h3>{title}</h3><p>{detail}</p></div><Arrow /></div>
              ))}
            </div>
          </div>
          <div className="stack-block"><span className="mono stack-label">TOOLS / TECHNOLOGIES</span><div className="stack-list">{stack.map(item => <span key={item}>{item}</span>)}</div></div>
        </section>

        <section className="closing-section section-shell">
          <span className="mono closing-label">OPEN SOURCE / EXPERIMENTS / ITERATION</span>
          <h2>Make it work.<br /><em>Then make it matter.</em></h2>
          <Magnet padding={100} magnetStrength={4} maxOffset={10} tilt={2}>
            <a className="button button-primary" href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">EXPLORE THE REPOSITORIES <Arrow /></a>
          </Magnet>
        </section>
      </main>

      <footer className="footer section-shell">
        <a className="brand" href="#top">M<span>.</span>R</a>
        <span className="mono">© 2026 MONIKA R. / BUILT WITH REACT</span>
        <a className="mono" href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
