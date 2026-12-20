import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness,
  CheckCircle2, ChevronDown, Cloud, Code2, Download, ExternalLink, Github,
  GraduationCap, Mail, Menu, Radar, Shield, ShieldCheck, Terminal, Workflow, X,
  MapPin, Linkedin, Search, Target, FileText, Layers3
} from 'lucide-react'
import NetworkBackground from './components/NetworkBackground'
import SectionHeading from './components/SectionHeading'
import { certifications, education, experience, profile, projects, researchTopics, skillGroups } from './data/portfolio'

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  terminal: Terminal, workflow: Workflow, radar: Radar, cloud: Cloud, target: Target, shield: Shield,
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('ALL')
  const [query, setQuery] = useState('')
  const nav = ['About', 'Experience', 'Skills', 'Projects', 'Certifications', 'Research', 'Education', 'Contact']
  const filteredProjects = useMemo(() => projects.filter(p =>
    (filter === 'ALL' || p.category === filter) &&
    `${p.title} ${p.description} ${p.stack.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  ), [filter, query])
  const categories = ['ALL', ...Array.from(new Set(projects.map(p => p.category)))]

  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Gaurav Jadhav home"><span className="brand-mark">GJ</span><span>gaurav<span className="brand-accent">.security</span></span><span className="brand-cursor">_</span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={14} /></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <NetworkBackground />
        <div className="hero-glow" />
        <div className="hero-content">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="pulse-dot" /> CYBER SECURITY ENGINEER <span className="availability-divider">/</span> MUMBAI, INDIA</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1, duration: .7 }}>Securing systems.<br /><span>Engineering detection.</span><br />Automating response.</motion.h1>
          <motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>I’m Gaurav — a Cyber Security Engineer focused on building reliable security operations through SIEM engineering, SOAR automation, threat intelligence and incident response.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={16} /></a>
            <a className="button button-ghost" href="/resume/Gaurav_Jadhav_Resume.pdf" target="_blank" rel="noreferrer"><Download size={16} /> Download resume</a>
          </motion.div>
          <div className="hero-meta"><span><ShieldCheck size={15} /> SIEM & SOAR</span><span><Radar size={15} /> Threat detection</span><span><Workflow size={15} /> Security automation</span></div>
        </div>
        <div className="hero-side-note"><span>PORTFOLIO / 2026</span><span className="vertical-line" /><span>DEFEND · DETECT · RESPOND</span></div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="intro-strip">
        <div className="intro-label">FOCUS AREAS</div>
        <div className="focus-items"><span>Security Operations</span><i>✳</i><span>SIEM Engineering</span><i>✳</i><span>SOAR Automation</span><i>✳</i><span>Threat Intelligence</span></div>
      </section>

      <section className="section about-section" id="about">
        <SectionHeading eyebrow="01 / PROFILE" title="Security is more than alerts." description="It’s about understanding the signal, finding the root cause and making the response repeatable." />
        <div className="about-grid">
          <div className="about-copy">
            <p className="large-copy">I work at the intersection of <span>security operations</span> and <span>security engineering</span> — helping teams improve visibility, investigate threats and automate response.</p>
            <p>My experience comes from multi-client MSSP environments, where I work with SIEM, EDR, firewalls and cloud telemetry. I enjoy translating operational challenges into practical detection content, investigation workflows and automation.</p>
            <p>This portfolio is my public knowledge base: selected projects, lab work, research notes and professional learning. Client-sensitive information is intentionally excluded.</p>
            <div className="about-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a></div>
          </div>
          <div className="profile-panel">
            <div className="panel-top"><span className="panel-dots"><i /><i /><i /></span><span>PROFILE.SYS</span><span className="panel-live">● ACTIVE</span></div>
            <div className="profile-monogram">GJ<span>_</span></div>
            <h3>{profile.name}</h3><p>{profile.role}</p>
            <div className="profile-rule" />
            <div className="profile-row"><span>PRIMARY FOCUS</span><b>SIEM / SOAR</b></div>
            <div className="profile-row"><span>ENVIRONMENT</span><b>MSSP / ENTERPRISE</b></div>
            <div className="profile-row"><span>LOCATION</span><b><MapPin size={13} /> Mumbai, India</b></div>
            <div className="profile-tags"><span>DETECTION</span><span>IR / RCA</span><span>AUTOMATION</span></div>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <SectionHeading eyebrow="02 / CAREER" title="Experience that scales beyond the alert." description="A progression from frontline SOC analysis to platform engineering, response automation and client-facing security operations." />
        <div className="timeline">{experience.map((job, i) => <motion.article className="timeline-item" key={job.role} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
          <div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div>
          <div className="timeline-content"><div className="timeline-period">{job.period}</div><h3>{job.role}</h3><div className="timeline-company"><BriefcaseBusiness size={15} /> {job.company}</div><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div>
        </motion.article>)}</div>
      </section>

      <section className="section skills-section" id="skills">
        <SectionHeading eyebrow="03 / CAPABILITIES" title="Tools are the means. Outcomes are the goal." description="A practical toolkit across monitoring, detection, investigation and response." />
        <div className="skills-grid">{skillGroups.map((group, i) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span>CAPABILITY / 0{i + 1}</span><Layers3 size={17} /></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="section projects-section" id="projects">
        <SectionHeading eyebrow="04 / SELECTED WORK" title="Built, tested and continuously learning." description="A mix of hands-on lab work and sanitised professional case studies. Each project can grow with architecture diagrams, write-ups and demos." />
        <div className="project-controls">
          <div className="filter-list">{categories.map(c => <button className={filter === c ? 'filter active' : 'filter'} key={c} onClick={() => setFilter(c)}>{c === 'ALL' ? 'All work' : c}</button>)}</div>
          <label className="project-search"><Search size={15} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search projects..." /></label>
        </div>
        <div className="projects-grid">{filteredProjects.map((project, i) => { const Icon = iconMap[project.icon] || Code2; return <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }}>
          <div className="project-card-head"><span className="project-number">{project.number} / CASE FILE</span><Icon size={21} /></div>
          <div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p>
          <ul className="project-details">{project.details.map(d => <li key={d}><CheckCircle2 size={13} />{d}</li>)}</ul>
          <div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
          <div className="project-foot"><span>{project.status}</span><span className="project-arrow"><ArrowUpRight size={17} /></span></div>
        </motion.article>})}</div>
        {filteredProjects.length === 0 && <p className="empty-state">No projects match that search. Try another keyword.</p>}
        <div className="section-note"><Shield size={16} /> Project descriptions are sanitised. No client names, logs, credentials or proprietary configurations are published.</div>
      </section>

      <section className="section certifications-section" id="certifications">
        <SectionHeading eyebrow="05 / CREDENTIALS" title="Learning with intent." description="Certifications and training recorded in my resume. Individual certificate files and verification links will be added as they are published." />
        <div className="cert-grid">{certifications.map((cert, i) => <div className="cert-row" key={cert}><div className="cert-icon"><Award size={18} /></div><div><span className="cert-index">CREDENTIAL / {String(i + 1).padStart(2, '0')}</span><h3>{cert}</h3></div><span className="cert-mark"><CheckCircle2 size={16} /></span></div>)}</div>
        <p className="micro-note">Add certificate images or public verification URLs in the certifications data when ready.</p>
      </section>

      <section className="section research-section" id="research">
        <SectionHeading eyebrow="06 / RESEARCH & NOTES" title="Questions worth investigating." description="Research topics and technical write-ups will be added here as the work develops. These are current areas of exploration, not published papers." />
        <div className="research-grid">{researchTopics.map((topic, i) => <article className="research-card" key={topic.title}><div className="research-top"><BookOpen size={18} /><span>RESEARCH NOTE / 0{i + 1}</span></div><div className="project-category">{topic.type}</div><h3>{topic.title}</h3><p>{topic.note}</p><span className="coming-soon">ARTICLE IN PROGRESS <ArrowUpRight size={13} /></span></article>)}</div>
      </section>

      <section className="section education-section" id="education">
        <SectionHeading eyebrow="07 / EDUCATION" title="Academic foundation." />
        <div className="education-list">{education.map((item, i) => <div className="education-item" key={item.degree}><div className="education-icon"><GraduationCap size={19} /></div><div className="education-main"><h3>{item.degree}</h3><p>{item.institute}</p></div><span>{item.period}</span></div>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit orbit-one" /><div className="contact-orbit orbit-two" />
        <div className="contact-inner"><div className="eyebrow"><span className="eyebrow-line" />08 / CONTACT</div><h2>Let’s build a more<br /><span>resilient digital world.</span></h2><p>Interested in cybersecurity, SOC engineering, detection or automation? Let’s connect and exchange ideas.</p><a className="button button-primary" href={`mailto:${profile.email}?subject=Portfolio%20 ಸಂಪರ್ಕ`}> <Mail size={16} /> Get in touch <ArrowUpRight size={16} /></a><div className="contact-email">{profile.email}</div></div>
      </section>
    </main>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">GJ</span><span>gaurav<span className="brand-accent">.security</span></span></a><span>© {new Date().getFullYear()} Gaurav Jadhav. Built to keep evolving.</span><a href="#home">Back to top <ChevronDown size={14} className="back-top-icon" /></a></footer>
  </div>
}

export default App
