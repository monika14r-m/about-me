import { useState } from 'react';

const projects = [
  {number:'01',name:'SCOUT-X Extended',field:'UAV SYSTEMS / CYBERSECURITY',category:'Cybersecurity',summary:'A simulation-based framework for examining telemetry integrity and anomalous behaviour in unmanned aerial systems.',work:'Telemetry checks and trust scoring across simulated GPS spoofing, altitude manipulation, command injection and ground-control-station loss.',stack:['Python','MAVLink','ArduPilot SITL','ROS 2','Isolation Forest'],status:'Simulation research',note:'Software simulation only; not field- or RF-validated.',href:'https://github.com/monika14r-m/SCOUT-X-EXTENDED',visual:'radar',tone:'orange'},
  {number:'02',name:'GNSS-GUARD',field:'NAVIGATION / SECURITY',category:'Cybersecurity',summary:'An early-stage prototype for inspecting GNSS navigation data and identifying suspicious positioning behaviour.',work:'NMEA data handling, baseline detection logic and repeatable test cases for spoofing-related anomalies.',stack:['Python','GNSS','NMEA'],status:'Prototype',note:'Not field-validated.',href:'https://github.com/monika14r-m/GNSS-GUARD',visual:'signal',tone:'black'},
  {number:'03',name:'WaveDecode',field:'SIGNAL PROCESSING',category:'Systems',summary:'A toolkit for working with complex-baseband I/Q data and exploring receiver-side signal workflows.',work:'Signal inspection, spectral characteristics and processing steps used to understand communication signals.',stack:['Python','DSP','I/Q data'],status:'In development',href:'https://github.com/monika14r-m/WaveDecode',visual:'wave',tone:'orange'},
  {number:'04',name:'AEGIS-NN',field:'MACHINE LEARNING',category:'Machine learning',summary:'A neural-network project exploring learning-based analysis of communication signals.',work:'Investigates neural-network approaches to automatic modulation classification and related signal-learning tasks.',stack:['Python','Neural Networks','Machine Learning'],status:'Research prototype',href:'https://github.com/monika14r-m/AEGIS-NN',visual:'nodes',tone:'black'},
  {number:'05',name:'under2mb',field:'SOFTWARE / PRODUCT ENGINEERING',category:'Software',summary:'A file utility focused on compression and conversion workflows.',work:'Configurable compression and output-format options, with ongoing work on processing performance for larger files.',stack:['Python','FastAPI','Pillow','FFmpeg'],status:'Active development',href:'https://github.com/monika14r-m/UNDER2MB',visual:'grid',tone:'orange'},
  {number:'06',name:'Red Candle',field:'SOFTWARE / FINANCIAL EDUCATION',category:'Software',summary:'A browser-based paper-trading simulator for learning market mechanics without placing real trades.',work:'A sandbox for exploring trading concepts without connecting to a broker or handling real funds.',stack:['JavaScript','HTML','CSS'],status:'Demo',href:'https://github.com/monika14r-m/REDCANDLE',visual:'bars',tone:'black'}
];
const filters=['All','Cybersecurity','Systems','Machine learning','Software'];

function Visual({type,tone}) {
  return <div className={'project-visual '+tone+' '+type} aria-hidden="true">
    <span className="visual-code">FIELD NOTE / 0{type==='radar'?1:type==='signal'?2:type==='wave'?3:type==='nodes'?4:type==='grid'?5:6}</span>
    {type==='radar'&&<><i/><i/><i/><b/></>}
    {type==='signal'&&<><i/><i/><i/><b/></>}
    {type==='wave'&&<svg viewBox="0 0 500 180" preserveAspectRatio="none"><path d="M0 90 C35 5 60 175 100 90 S165 5 200 90 265 175 300 90 365 5 400 90 465 175 500 90"/></svg>}
    {type==='nodes'&&<><i/><i/><i/><i/><b/></>}
    {type==='grid'&&<><i/><i/><i/><i/><b/></>}
    {type==='bars'&&<><i/><i/><i/><i/><b/></>}
    <span className="visual-mark">↗</span>
  </div>
}

function Project({project}) {
  return <article className="project-card">
    <Visual type={project.visual} tone={project.tone}/>
    <div className="project-body">
      <div className="project-meta"><span>{project.number} / {project.field}</span><span className="status">{project.status}</span></div>
      <h3>{project.name}</h3><p className="project-summary">{project.summary}</p><p className="project-work">{project.work}</p>
      <div className="tags">{project.stack.map(item=><span key={item}>{item}</span>)}</div>
      {project.note&&<p className="project-note">{project.note}</p>}
      <a className="source-link" href={project.href} target="_blank" rel="noreferrer">Explore repository <span>↗</span></a>
    </div>
  </article>
}

export default function App() {
  const [filter,setFilter]=useState('All');
  const visible=projects.filter(p=>filter==='All'||p.category===filter);
  return <div className="site-shell" id="top">
    <header className="header">
      <a className="monogram" href="#top" aria-label="Back to top">MR<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#research">Research</a><a href="#experience">Experience</a><a href="#background">About</a></nav>
      <a className="header-cta" href="mailto:monikaa14@gmail.com">CONTACT ↗</a>
    </header>
    <main>
      <section className="hero">
        <div className="hero-visual">
          <div className="hero-visual-top"><span>ENGINEERING / PORTFOLIO</span><span>2026—27</span></div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="hero-cross">＋</div><div className="hero-coordinate">12°58' N<br/>77°35' E</div>
          <div className="hero-visual-bottom"><span>SOFTWARE</span><span>SECURITY</span><span>SYSTEMS</span></div>
        </div>
        <div className="hero-copy">
          <p className="kicker">MONIKA R. / COMPUTER SCIENCE & ENGINEERING</p>
          <h1>BUILDING<br/>SYSTEMS.<br/><em>BREAKING</em><br/>PROBLEMS.</h1>
          <p className="hero-intro">I work across cybersecurity, autonomous systems, signal processing and applied machine learning — turning technical questions into things that can be tested, measured and improved.</p>
          <div className="hero-actions"><a className="button" href="#projects">Explore selected work ↘</a><a className="text-link" href="mailto:monikaa14@gmail.com">Get in touch ↗</a></div>
          <div className="hero-foot"><span>BENGALURU, INDIA</span><span>B.E. CSE / 2023—2027</span></div>
        </div>
      </section>

      <section className="discipline-strip"><div><b>01</b><span>CYBERSECURITY</span></div><div><b>02</b><span>UAV & GNSS SYSTEMS</span></div><div><b>03</b><span>SIGNAL PROCESSING</span></div><div><b>04</b><span>MACHINE LEARNING</span></div></section>

      <section className="section projects-section" id="projects">
        <div className="section-title"><div><p className="kicker">01 / SELECTED WORK</p><h2>Projects in<br/><em>progress.</em></h2></div><p className="section-description">A collection of systems, prototypes and experiments. Scope and development status are stated as they are — no inflated claims.</p></div>
        <div className="filters" aria-label="Filter projects">{filters.map(item=><button key={item} type="button" onClick={()=>setFilter(item)} className={filter===item?'filter active':'filter'} aria-pressed={filter===item}>{item}</button>)}<span className="result-count">{String(visible.length).padStart(2,'0')} PROJECTS</span></div>
        <div className="project-grid">{visible.map(project=><Project key={project.number} project={project}/>)}</div>
      </section>

      <section className="research-band" id="research"><div className="research-inner"><div><p className="kicker">02 / RESEARCH</p><h2>From simulation<br/>to <em>resilience.</em></h2></div><article className="research-card"><div className="research-top"><span>MANUSCRIPT SUBMITTED</span><span>2026</span></div><h3>Secure Command & Operations for UAV Telemetry — eXtended (SCOUT-X)</h3><p>A simulation-based study of telemetry integrity checks, anomaly detection and trust-aware monitoring for UAV systems.</p><p className="research-disclaimer">Submitted to IJARCCE. This is a submission, not a published or accepted paper.</p><a className="source-link" href="https://github.com/monika14r-m/SCOUT-X-EXTENDED" target="_blank" rel="noreferrer">View project repository ↗</a></article></div></section>

      <section className="section experience-section" id="experience"><div className="section-title"><div><p className="kicker">03 / EXPERIENCE</p><h2>Experience &<br/><em>community.</em></h2></div><p className="section-description">Technical experience, leadership and work beyond the classroom.</p></div>
        <div className="experience-list">
          <article className="experience-item"><div className="experience-date">MAR 2024 — APR 2024</div><div><p className="kicker">CYBERSECURITY</p><h3>Cybersecurity Intern <span>· Academor</span></h3><p>Worked on web application security assessments, examining issues including injection, authentication weaknesses and security misconfigurations, and documenting remediation recommendations.</p></div></article>
          <article className="experience-item"><div className="experience-date">MAR 2025 — FEB 2026</div><div><p className="kicker">LEADERSHIP / OUTREACH</p><h3>Marketing & Promotions Lead <span>· AINext Gen</span></h3><p>Coordinated technical events and outreach. Delivered a session on Agentic AI and AI-driven cybersecurity to more than 200 students and professionals at Microsoft Ferns, Bengaluru.</p></div></article>
        </div>
      </section>

      <section className="section background-section" id="background"><div className="section-title"><div><p className="kicker">04 / THE FOUNDATION</p><h2>Education &<br/><em>capabilities.</em></h2></div><p className="section-description">Computer Science and Engineering, with an academic focus on IoT, Cybersecurity and Blockchain.</p></div>
        <div className="background-grid"><div className="education-block"><p className="kicker">EDUCATION</p><h3>K. S. Institute of Technology</h3><p>B.E. Computer Science & Engineering (IoT, Cybersecurity & Blockchain)</p><p className="muted">Bengaluru · VTU · 2023–2027</p><p className="grade">CGPA 8.25/10 <span>·</span> Latest SGPA 8.61/10</p></div>
          <div className="skills-block"><p className="kicker">TECHNICAL TOOLKIT</p><dl><div><dt>Programming</dt><dd>Python, C++, JavaScript, SQL</dd></div><div><dt>Development</dt><dd>FastAPI, REST APIs, Git, Docker, AWS, Azure</dd></div><div><dt>Security</dt><dd>Burp Suite, Wireshark, Nmap, network security</dd></div><div><dt>Systems & ML</dt><dd>Linux, MAVLink, ArduPilot SITL, ROS 2, Gazebo, neural networks</dd></div></dl></div></div>
        <div className="recognition"><p className="kicker">RECOGNITION & CONTRIBUTIONS</p><ul><li><strong>Trebuda CTF</strong><span>Ranked among the platform’s Top 100 participants globally.</span></li><li><strong>GirlScript Summer of Code 2026</strong><span>Contributor, AI Agents track.</span></li><li><strong>IBM SkillsBuild</strong><span>Web Development Fundamentals; Front-End Web Development (project-based).</span></li></ul></div>
      </section>
      <section className="contact"><div className="contact-inner"><p className="kicker">05 / CONTACT</p><h2>Have a problem<br/>worth <em>solving?</em></h2><p>Open to engineering internships, research opportunities and technically challenging collaborations.</p><a className="button" href="mailto:monikaa14@gmail.com">LET’S CONNECT ↗</a><div className="contact-links"><a href="mailto:monikaa14@gmail.com">monikaa14@gmail.com</a><a href="https://github.com/monika14r-m" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://linkedin.com/in/monika-r" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div></div></section>
    </main>
    <footer className="footer"><span>MONIKA R.</span><span>ENGINEERING PORTFOLIO / 2026</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>
}