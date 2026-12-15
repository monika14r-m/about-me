import { useState } from 'react';
import { motion } from 'motion/react';

const projects = [
  {
    number: '01',
    name: 'UNDER2MB',
    category: 'BACKEND · FILE PROCESSING',
    description: 'A FastAPI-based utility for multi-format compression and document processing, with an emphasis on practical file workflows and performance.',
    stack: ['Python', 'FastAPI', 'File Processing', 'API'],
    status: 'Active development',
    href: 'https://github.com/monika14r-m/UNDER2MB',
    featured: true,
  },
  {
    number: '02',
    name: 'GNSS-GUARD',
    category: 'CYBERSECURITY · NAVIGATION',
    description: 'An offline, simulation-first prototype for analysing NMEA navigation data and screening for suspicious fix behaviour.',
    stack: ['Python', 'GNSS', 'NMEA', 'Testing'],
    status: 'Prototype',
    href: 'https://github.com/monika14r-m/GNSS-GUARD',
  },
  {
    number: '03',
    name: 'WaveDecode',
    category: 'SIGNAL PROCESSING · SYSTEMS',
    description: 'A toolkit for exploring complex-baseband I/Q data, spectral characteristics and receive-side signal workflows.',
    stack: ['Python', 'DSP', 'I/Q', 'RF'],
    status: 'Development',
    href: 'https://github.com/monika14r-m/WaveDecode',
  },
  {
    number: '04',
    name: 'AEGIS-NN',
    category: 'APPLIED ML · WIRELESS',
    description: 'A research-oriented neural network project focused on automatic modulation classification and robust signal learning.',
    stack: ['Python', 'Neural Networks', 'PyTorch', 'ML'],
    status: 'Research prototype',
    href: 'https://github.com/monika14r-m/AEGIS-NN',
  },
  {
    number: '05',
    name: 'SCOUT-X-EXTENDED',
    category: 'UAV SYSTEMS · TELEMETRY SECURITY',
    description: 'A simulation-based study of UAV telemetry integrity, anomaly signals and trust-aware monitoring across a controlled software environment.',
    stack: ['Python', 'MAVLink', 'ArduPilot SITL', 'ROS 2'],
    status: 'Simulation research',
    href: 'https://github.com/monika14r-m/SCOUT-X-EXTENDED',
  },
  {
    number: '06',
    name: 'REDCANDLE / MarketLab',
    category: 'FRONTEND · FINANCIAL SIMULATION',
    description: 'A browser-based educational paper-trading simulator for exploring market mechanics without connecting to a broker or placing real trades.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Simulation'],
    status: 'Live demo',
    href: 'https://github.com/monika14r-m/REDCANDLE',
    demo: 'https://monika14r-m.github.io/MarketLab---stock-simulator/',
  },
];

const interests = [
  'Cybersecurity & system integrity',
  'Defence technology & resilient navigation',
  'Wireless communications & digital signal processing',
  'Applied machine learning & neural networks',
  'Backend engineering & performance',
];

function BlurText({ children, className = '' }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 22, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}

function SpotlightCard({ children, className = '' }) {
  const [point, setPoint] = useState({ x: 50, y: 50 });
  return (
    <article
      className={`spotlight-card ${className}`}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPoint({
          x: ((event.clientX - rect.left) / rect.width) * 100,
          y: ((event.clientY - rect.top) / rect.height) * 100,
        });
      }}
      style={{ '--spot-x': `${point.x}%`, '--spot-y': `${point.y}%` }}
    >
      {children}
    </article>
  );
}

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

export default function App() {
  const [filter, setFilter] = useState('ALL');
  const categories = ['ALL', 'SECURITY', 'SYSTEMS', 'ML', 'PRODUCT'];
  const visibleProjects = projects.filter((project) => {
    if (filter === 'ALL') return true;
    if (filter === 'SECURITY') return /CYBERSECURITY|TELEMETRY SECURITY/.test(project.category);
    if (filter === 'SYSTEMS') return /SYSTEMS|SIGNAL PROCESSING/.test(project.category);
    if (filter === 'ML') return /APPLIED ML/.test(project.category);
    return /BACKEND|FRONTEND/.test(project.category);
  });

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Monika R. home">MR<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#interests">INTERESTS</a>
        </nav>
        <a className="availability" href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">
          <span className="status-dot" /> GITHUB <ArrowIcon />
        </a>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> ENGINEERING PORTFOLIO <span className="eyebrow-year">2026—27</span></div>
            <h1>
              <BlurText>Building systems</BlurText>
              <span className="headline-second"><BlurText>that stand up</BlurText></span>
              <span className="headline-accent"><BlurText>to scrutiny.</BlurText></span>
            </h1>
            <p className="hero-description">
              I’m Monika R., a Computer Science Engineer interested in the intersection of
              <strong> cybersecurity, systems engineering, communications and applied ML.</strong>
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <ArrowIcon /></a>
              <a className="text-link" href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">View GitHub <ArrowIcon /></a>
            </div>
          </div>
          <div className="hero-aside">
            <div className="orbit-card">
              <div className="orbit-label">FOCUS AREAS / 04</div>
              <div className="orbit-graphic" aria-hidden="true">
                <div className="orbit-ring ring-one" />
                <div className="orbit-ring ring-two" />
                <div className="orbit-ring ring-three" />
                <div className="orbit-core">MR</div>
                <span className="orbit-node node-one" />
                <span className="orbit-node node-two" />
                <span className="orbit-node node-three" />
              </div>
              <div className="orbit-caption"><span>01 / SECURITY</span><span>02 / SYSTEMS</span><span>03 / SIGNALS</span><span>04 / ML</span></div>
            </div>
            <div className="hero-note"><span className="note-mark">✳</span><span>Curiosity is useful.<br />Evidence is better.</span></div>
          </div>
          <div className="hero-index"><span>01</span><span className="index-rule" /><span>SCROLL TO EXPLORE</span></div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK</div><h2>Projects with a <em>purpose.</em></h2></div>
            <p>Research prototypes, engineering tools and working software. Scope and maturity are stated honestly.</p>
          </div>
          <div className="filter-row" aria-label="Filter projects">
            <span>FILTER /</span>
            {categories.map((category) => (
              <button key={category} className={filter === category ? 'filter active' : 'filter'} onClick={() => setFilter(category)}>{category}</button>
            ))}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <motion.div key={project.number} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: index * 0.035 }}>
                <SpotlightCard className={project.featured ? 'project-card featured-card' : 'project-card'}>
                  <div className="project-topline"><span>{project.number} / 06</span><span className="project-status"><i />{project.status}</span></div>
                  <div className="project-category">{project.category}</div>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-row">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-links">
                    <a href={project.href} target="_blank" rel="noreferrer">SOURCE <ArrowIcon /></a>
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO <ArrowIcon /></a>}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-label"><div className="eyebrow"><span className="eyebrow-line" /> A LITTLE CONTEXT</div><span className="large-index">02</span></div>
          <div className="about-content">
            <h2>Engineering is not just making things work. It’s understanding <em>why they work</em> — and where they fail.</h2>
            <p>I work across software, security and applied research. I value clean interfaces, reproducible experiments, meaningful tests and performance claims backed by measurements. I’m especially drawn to systems where reliability and integrity matter.</p>
            <div className="principles">
              <div><span>01</span><strong>Measure before claiming.</strong></div>
              <div><span>02</span><strong>Build for failure cases.</strong></div>
              <div><span>03</span><strong>Document what is real.</strong></div>
            </div>
          </div>
        </section>

        <section className="interests-section section-wrap" id="interests">
          <div className="section-heading compact-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> CURRENT CURIOSITY</div><h2>Areas I’m <em>exploring.</em></h2></div>
            <span className="large-index">03</span>
          </div>
          <div className="interest-list">
            {interests.map((interest, index) => (
              <div className="interest-item" key={interest}><span>0{index + 1}</span><strong>{interest}</strong><ArrowIcon /></div>
            ))}
          </div>
        </section>

        <section className="closing-section section-wrap">
          <div className="closing-kicker">OPEN SOURCE · EXPERIMENTS · ITERATION</div>
          <h2>Always building.<br /><em>Always learning.</em></h2>
          <a className="button button-primary" href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">Explore the repositories <ArrowIcon /></a>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="wordmark" href="#top">MR<span>.</span></a>
        <span>© 2026 MONIKA R. · BUILT WITH REACT</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
