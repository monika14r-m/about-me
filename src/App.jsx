import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const projects = [
  {
    number: '01', name: 'UNDER2MB', category: 'PRODUCT ENGINEERING',
    description: 'A multi-format file utility focused on practical compression and document workflows, with an emphasis on predictable output and processing performance.',
    stack: ['Python', 'FastAPI', 'Pillow', 'FFmpeg'],
    status: 'Active development', href: 'https://github.com/monika14r-m/UNDER2MB', featured: true,
  },
  {
    number: '02', name: 'GNSS-GUARD', category: 'CYBERSECURITY / NAVIGATION',
    description: 'A simulation-first prototype for analysing NMEA navigation data and screening suspicious positioning behaviour. Not field-validated.',
    stack: ['Python', 'GNSS', 'NMEA'],
    status: 'Prototype', href: 'https://github.com/monika14r-m/GNSS-GUARD',
  },
  {
    number: '03', name: 'WaveDecode', category: 'SIGNAL PROCESSING',
    description: 'A toolkit for exploring complex-baseband I/Q data, spectral characteristics and receiver-side signal workflows.',
    stack: ['Python', 'DSP', 'I/Q'],
    status: 'Development', href: 'https://github.com/monika14r-m/WaveDecode',
  },
  {
    number: '04', name: 'AEGIS-NN', category: 'MACHINE LEARNING',
    description: 'A neural-network project exploring automatic modulation classification and learning from communication signals.',
    stack: ['Python', 'PyTorch', 'Neural Networks'],
    status: 'Research prototype', href: 'https://github.com/monika14r-m/AEGIS-NN',
  },
  {
    number: '05', name: 'SCOUT-X EXTENDED', category: 'UAV SYSTEMS / SECURITY',
    description: 'A simulation-based study of UAV telemetry integrity, anomaly signals and trust-aware monitoring in a controlled software environment.',
    stack: ['Python', 'MAVLink', 'ArduPilot SITL', 'ROS 2'],
    status: 'Simulation research', href: 'https://github.com/monika14r-m/SCOUT-X-EXTENDED',
  },
  {
    number: '06', name: 'REDCANDLE / MARKETLAB', category: 'SOFTWARE / SIMULATION',
    description: 'A browser-based paper-trading simulator for exploring market mechanics without connecting to a broker or placing real trades.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    status: 'Demo', href: 'https://github.com/monika14r-m/REDCANDLE',
    demo: 'https://monika14r-m.github.io/MarketLab---stock-simulator/',
  },
];

const filters = ['ALL', 'SECURITY', 'SYSTEMS', 'ML', 'SOFTWARE'];
const technologies = ['Python', 'C / C++', 'JavaScript', 'FastAPI', 'PyTorch', 'Linux', 'Git', 'Docker', 'Wireshark', 'ROS 2', 'MAVLink', 'DSP'];

function Arrow() { return <span className="arrow" aria-hidden="true">↗</span>; }

function ProjectCard({ project, index }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.35, delay: index * 0.035 }}
      className={`project-card ${project.featured ? 'project-card--featured' : ''}`}>
      <div className="project-card__top">
        <span className="eyebrow">PROJECT {project.number}</span>
        <span className="project-status">{project.status}</span>
      </div>
      <span className="project-category">{project.category}</span>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="project-links">
        <a href={project.href} target="_blank" rel="noreferrer">SOURCE CODE <Arrow /></a>
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO <Arrow /></a>}
      </div>
    </motion.article>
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
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Monika R home">MR<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">WORK</a>
          <a href="#research">RESEARCH</a>
          <a href="#background">BACKGROUND</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a className="header-link" href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
      </header>

      <main id="top">
        <section className="hero page-width">
          <div className="hero-copy">
            <p className="eyebrow hero-label">MONIKA R. <span>/</span> ENGINEERING PORTFOLIO</p>
            <h1>Hey, I'm Monika<span className="period">.</span></h1>
            <p className="hero-summary">I build software, investigate technical problems and work across machine learning, cybersecurity and intelligent systems.</p>
            <p className="hero-detail">My projects range from practical software tools to experiments in navigation, communications and system security.</p>
            <a className="text-link" href="#work">SELECTED WORK <Arrow /></a>
          </div>
          <div className="hero-graphic" aria-label="Abstract technical line illustration">
            <div className="graphic-ring ring-one" />
            <div className="graphic-ring ring-two" />
            <div className="graphic-ring ring-three" />
            <div className="graphic-cross cross-one" />
            <div className="graphic-cross cross-two" />
            <span className="graphic-label label-top">SYSTEMS / 01</span>
            <span className="graphic-label label-bottom">BUILD · TEST · ITERATE</span>
            <span className="graphic-core">M<span>.</span></span>
          </div>
        </section>

        <section className="evidence-band page-width" aria-label="Selected academic and research highlights">
          <div className="evidence-heading eyebrow">SELECTED HIGHLIGHTS</div>
          <div className="evidence-item"><strong>8.61</strong><span>Latest semester SGPA</span></div>
          <div className="evidence-item"><strong>2026</strong><span>Research manuscript submitted</span></div>
          <div className="evidence-item"><strong>UAV</strong><span>Telemetry security research · simulation</span></div>
        </section>

        <section className="section page-width" id="work">
          <div className="section-heading">
            <div><p className="eyebrow">01 / SELECTED WORK</p><h2>Projects</h2></div>
            <p className="section-intro">A selection of software, security and applied research projects. Scope and development status are stated as they are.</p>
          </div>
          <div className="filter-bar" aria-label="Filter projects">
            {filters.map(item => <button key={item} onClick={() => setFilter(item)} className={filter === item ? 'filter-button is-active' : 'filter-button'}>{item}</button>)}
            <span className="filter-count">{String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
          </div>
          <motion.div layout className="project-grid">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="section research-section" id="research">
          <div className="page-width">
            <div className="section-heading">
              <div><p className="eyebrow">02 / RESEARCH</p><h2>Research & investigation</h2></div>
              <p className="section-intro">Work focused on system behaviour, communication integrity and applied security.</p>
            </div>
            <article className="research-entry">
              <div className="research-year">2026</div>
              <div className="research-copy">
                <p className="eyebrow">MANUSCRIPT SUBMISSION</p>
                <h3>Secure Command & Operations for UAV Telemetry — eXtended (SCOUT-X)</h3>
                <p>A simulation-based study exploring telemetry integrity checks, anomaly detection and trust-aware monitoring for UAV systems using a controlled software environment.</p>
                <span className="research-status">Submitted to IJARCCE · Not yet a publication</span>
              </div>
              <a href="https://github.com/monika14r-m/SCOUT-X-EXTENDED" target="_blank" rel="noreferrer" className="research-link" aria-label="View SCOUT-X source code">SOURCE <Arrow /></a>
            </article>
          </div>
        </section>

        <section className="section page-width" id="background">
          <div className="section-heading">
            <div><p className="eyebrow">03 / BACKGROUND</p><h2>Technical profile</h2></div>
            <p className="section-intro">Computer Science and Engineering, with a focus on IoT, Cybersecurity and Blockchain.</p>
          </div>
          <div className="profile-grid">
            <div className="profile-block">
              <p className="eyebrow">AREAS OF WORK</p>
              <ul className="plain-list">
                <li>Cybersecurity & system integrity</li>
                <li>Machine learning & neural networks</li>
                <li>Software and API development</li>
                <li>GNSS, UAV telemetry & communications</li>
              </ul>
            </div>
            <div className="profile-block">
              <p className="eyebrow">TOOLS & TECHNOLOGIES</p>
              <div className="technology-list">{technologies.map(item => <span key={item}>{item}</span>)}</div>
            </div>
          </div>
          <div className="education-line">
            <span className="eyebrow">EDUCATION</span>
            <p><strong>B.E. Computer Science & Engineering</strong><span>KS Institute of Technology · VTU · 2023–2027</span></p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width contact-inner">
            <div><p className="eyebrow">04 / CONTACT</p><h2>Let's talk about<br />the work.</h2></div>
            <div className="contact-links">
              <a href="mailto:monikaa14@gmail.com">Email <Arrow /></a>
              <a href="https://www.linkedin.com/in/monika-r/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
              <a href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark" href="#top">MR<span>.</span></a>
        <span>© 2026 MONIKA R.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
