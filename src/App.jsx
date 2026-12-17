import { useState } from 'react';

const projects = [
  {
    number: '01',
    name: 'SCOUT-X Extended',
    field: 'UAV SYSTEMS / CYBERSECURITY',
    summary: 'A simulation-based framework for examining telemetry integrity and anomalous behaviour in unmanned aerial systems.',
    work: 'Implements telemetry checks and a trust-scoring workflow, with simulated cases covering GPS spoofing, altitude manipulation, command injection and ground-control-station loss.',
    stack: ['Python', 'MAVLink', 'ArduPilot SITL', 'ROS 2', 'Isolation Forest'],
    status: 'Simulation research',
    note: 'Software simulation only; not field- or RF-validated.',
    href: 'https://github.com/monika14r-m/SCOUT-X-EXTENDED',
  },
  {
    number: '02',
    name: 'GNSS-GUARD',
    field: 'NAVIGATION / SECURITY',
    summary: 'An early-stage prototype for inspecting GNSS navigation data and identifying suspicious positioning behaviour.',
    work: 'Focuses on NMEA data handling, baseline detection logic and repeatable test cases for spoofing-related anomalies.',
    stack: ['Python', 'GNSS', 'NMEA'],
    status: 'Prototype',
    note: 'Not field-validated.',
    href: 'https://github.com/monika14r-m/GNSS-GUARD',
  },
  {
    number: '03',
    name: 'WaveDecode',
    field: 'SIGNAL PROCESSING',
    summary: 'A toolkit for working with complex-baseband I/Q data and exploring receiver-side signal workflows.',
    work: 'Explores signal inspection, spectral characteristics and the processing steps used to understand communication signals.',
    stack: ['Python', 'DSP', 'I/Q data'],
    status: 'In development',
    href: 'https://github.com/monika14r-m/WaveDecode',
  },
  {
    number: '04',
    name: 'AEGIS-NN',
    field: 'MACHINE LEARNING',
    summary: 'A neural-network project exploring learning-based analysis of communication signals.',
    work: 'Investigates neural-network approaches to automatic modulation classification and related signal-learning tasks.',
    stack: ['Python', 'Neural Networks', 'Machine Learning'],
    status: 'Research prototype',
    href: 'https://github.com/monika14r-m/AEGIS-NN',
  },
  {
    number: '05',
    name: 'under2mb',
    field: 'SOFTWARE / PRODUCT ENGINEERING',
    summary: 'A file utility focused on compression and conversion workflows.',
    work: 'Developing configurable compression and output-format options, with ongoing work on processing performance for larger files.',
    stack: ['Python', 'FastAPI', 'Pillow', 'FFmpeg'],
    status: 'Active development',
    href: 'https://github.com/monika14r-m/UNDER2MB',
  },
  {
    number: '06',
    name: 'Red Candle',
    field: 'SOFTWARE / FINANCIAL EDUCATION',
    summary: 'A browser-based paper-trading simulator for learning market mechanics without placing real trades.',
    work: 'Provides a sandbox for exploring trading concepts without connecting to a broker or handling real funds.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    status: 'Demo',
    href: 'https://github.com/monika14r-m/REDCANDLE',
  },
];

const filters = ['All', 'Cybersecurity', 'Systems', 'Machine learning', 'Software'];

function Project({ project }) {
  return (
    <article className="project">
      <div className="project-index">{project.number}</div>
      <div className="project-main">
        <div className="project-meta">
          <span>{project.field}</span>
          <span className="status">{project.status}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-work">{project.work}</p>
        <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {project.note && <p className="project-note">{project.note}</p>}
        <a className="source-link" href={project.href} target="_blank" rel="noreferrer">View source code <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}

export default function App() {
  const [filter, setFilter] = useState('All');
  const visibleProjects = projects.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'Cybersecurity') return /SECURITY|CYBERSECURITY|NAVIGATION/.test(project.field);
    if (filter === 'Systems') return /SYSTEMS|SIGNAL|NAVIGATION/.test(project.field);
    if (filter === 'Machine learning') return /MACHINE LEARNING/.test(project.field);
    return /SOFTWARE/.test(project.field);
  });

  return (
    <div className="site-shell" id="top">
      <header className="header">
        <a className="monogram" href="#top" aria-label="Back to top">MR</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#research">Research</a>
          <a href="#experience">Experience</a>
          <a href="#background">Background</a>
        </nav>
        <span className="header-note">Engineering portfolio</span>
      </header>

      <main>
        <section className="intro">
          <p className="kicker">MONIKA R. <span>—</span> COMPUTER SCIENCE & ENGINEERING</p>
          <h1>Engineering work across software, security and intelligent systems.</h1>
          <p className="intro-copy">I’m a Computer Science and Engineering student at K. S. Institute of Technology. My current work spans cybersecurity, UAV and GNSS systems, signal processing, and applied machine learning.</p>
          <div className="intro-details">
            <span>Bengaluru, India</span>
            <span>2023–2027</span>
            <span>IoT · Cybersecurity · Blockchain</span>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-title">
            <div><p className="kicker">01 / SELECTED WORK</p><h2>Projects</h2></div>
            <p className="section-description">A selection of ongoing and completed work. Each entry describes its current scope and development stage.</p>
          </div>
          <div className="filters" aria-label="Filter projects">
            {filters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={filter === item ? 'filter active' : 'filter'} aria-pressed={filter === item}>{item}</button>)}
            <span className="result-count">{visibleProjects.length} projects</span>
          </div>
          <div className="project-list">
            {visibleProjects.map((project) => <Project key={project.number} project={project} />)}
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="section-title">
            <div><p className="kicker">02 / RESEARCH</p><h2>Research</h2></div>
            <p className="section-description">Current research interest: integrity and resilience in autonomous and communication systems.</p>
          </div>
          <article className="research-item">
            <p className="research-date">2026</p>
            <div>
              <p className="kicker">MANUSCRIPT SUBMITTED</p>
              <h3>Secure Command & Operations for UAV Telemetry — eXtended (SCOUT-X)</h3>
              <p>A simulation-based study of telemetry integrity checks, anomaly detection and trust-aware monitoring for UAV systems.</p>
              <p className="research-disclaimer">Submitted to IJARCCE. This is a submission, not a published or accepted paper.</p>
              <a className="source-link" href="https://github.com/monika14r-m/SCOUT-X-EXTENDED" target="_blank" rel="noreferrer">Project repository <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-title">
            <div><p className="kicker">03 / EXPERIENCE</p><h2>Experience & community</h2></div>
            <p className="section-description">Technical experience and community work alongside independent projects.</p>
          </div>
          <div className="experience-list">
            <article className="experience-item">
              <div className="experience-date">Mar 2024 – Apr 2024</div>
              <div>
                <h3>Cybersecurity Intern <span>· Academor</span></h3>
                <p>Worked on web application security assessments, examining issues including injection, authentication weaknesses and security misconfigurations, and documenting remediation recommendations.</p>
              </div>
            </article>
            <article className="experience-item">
              <div className="experience-date">Mar 2025 – Feb 2026</div>
              <div>
                <h3>Marketing & Promotions Lead <span>· AINext Gen</span></h3>
                <p>Coordinated technical events and outreach. Delivered a session on Agentic AI and AI-driven cybersecurity to more than 200 students and professionals at Microsoft Ferns, Bengaluru.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section background-section" id="background">
          <div className="section-title">
            <div><p className="kicker">04 / BACKGROUND</p><h2>Education & skills</h2></div>
            <p className="section-description">Computer Science and Engineering, with an academic focus on IoT, Cybersecurity and Blockchain.</p>
          </div>
          <div className="background-grid">
            <div className="education-block">
              <p className="kicker">EDUCATION</p>
              <h3>K. S. Institute of Technology</h3>
              <p>B.E. Computer Science & Engineering (IoT, Cybersecurity & Blockchain)</p>
              <p className="muted">Bengaluru · VTU · 2023–2027</p>
              <p className="grade">CGPA 8.25/10 <span>·</span> Latest SGPA 8.61/10</p>
            </div>
            <div className="skills-block">
              <p className="kicker">TECHNICAL SKILLS</p>
              <dl>
                <div><dt>Programming</dt><dd>Python, C++, JavaScript, SQL</dd></div>
                <div><dt>Development</dt><dd>FastAPI, REST APIs, Git, Docker, AWS, Azure</dd></div>
                <div><dt>Security</dt><dd>Burp Suite, Wireshark, Nmap, network security</dd></div>
                <div><dt>Systems & ML</dt><dd>Linux, MAVLink, ArduPilot SITL, ROS 2, Gazebo, neural networks</dd></div>
              </dl>
            </div>
          </div>
          <div className="recognition">
            <p className="kicker">RECOGNITION & CONTRIBUTIONS</p>
            <ul>
              <li><strong>Trebuda CTF</strong><span>Ranked among the platform’s Top 100 participants globally.</span></li>
              <li><strong>GirlScript Summer of Code 2026</strong><span>Contributor, AI Agents track.</span></li>
              <li><strong>IBM SkillsBuild</strong><span>Web Development Fundamentals; Front-End Web Development (project-based).</span></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>MONIKA R.</span>
        <span>Engineering portfolio · 2026</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
