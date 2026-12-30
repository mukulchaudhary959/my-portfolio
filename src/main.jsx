import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, Download, GitFork, GraduationCap, Mail, Menu, X, BriefcaseBusiness, Terminal } from 'lucide-react';
import { achievements, profiles, projects } from './data';
import './styles.css';

const sections = ['Overview', 'Projects', 'Achievements', 'Profiles', 'About'];
const slug = s => s.toLowerCase();
const filters = ['All projects', 'Fintech', 'Platform', 'Engineering'];

function Brand() {
  return <a className="brand" href="#overview" aria-label="Mukul Chaudhary, overview"><span className="brand-mark">m<span>.</span></span><span className="brand-name">Mukul Chaudhary<small>Backend Engineer</small></span></a>;
}
function Header() {
  const [active, setActive] = useState('overview');
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const update = () => {
      let current = 'overview';
      for (const section of sections) {
        const el = document.getElementById(slug(section));
        if (el && el.getBoundingClientRect().top <= 160) current = slug(section);
      }
      setActive(current);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className="header"><div className="header-inner">
    <Brand />
    <nav className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">
      {sections.map(s => <a key={s} className={active === slug(s) ? 'active' : ''} href={'#' + slug(s)} onClick={() => setMenu(false)}>{s}</a>)}
      <a className="mobile-contact" href="#contact" onClick={() => setMenu(false)}>Contact</a>
    </nav>
    <a className="contact-link" href="#contact">Get in touch <ArrowUpRight size={16}/></a>
    <button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
  </div></header>;
}
function Hero() {
  return <section className="hero wrap" id="overview">
    <div className="hero-copy">
      <div className="eyebrow"><span className="pulse-dot"/> HELLO, I’M MUKUL</div>
      <h1>Engineering the<br/>flow of <em>finance.</em></h1>
      <p>I’m Mukul Chaudhary, a backend engineer building scalable fintech systems, payment services, and distributed applications.</p>
      <div className="hero-actions">
        <a className="button primary" href="#projects">Explore projects <ArrowDown size={18}/></a>
        <a className="button secondary" href="/mukul-chaudhary-resume.pdf" download>Download resume <Download size={17}/></a>
      </div>
      <div className="socials"><span>FIND ME ON</span>
        <a href={profiles.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitFork size={19}/></a>
        <a href={profiles.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><b className="linkedin-mark">in</b></a>
        <a href={profiles.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2 size={19}/></a>
      </div>
    </div>
    <div className="portrait-wrap">
      <div className="portrait-frame"><img src="/portrait.png" alt="Mukul Chaudhary" /></div>
      <div className="portrait-index"><span>01</span> / 01</div>
      <div className="portrait-label"><span className="label-icon"><Terminal size={19}/></span><span><strong>Backend Engineer</strong><small>Fintech & distributed systems</small></span></div>
    </div>
  </section>;
}
function ProjectArt({project, index}) {
  const Icon = project.icon;
  return <div className={'art project-art ' + project.color} aria-hidden="true">
    <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
    <div className="art-grid"/>
    <div className="art-symbol"><Icon size={44} strokeWidth={1.5}/></div>
    <span className="art-number">{String(index + 1).padStart(2, '0')}</span>
  </div>;
}
function ProjectCard({project, index, onOpen}) {
  const Icon = project.icon;
  return <article className="project-card">
    <ProjectArt project={project} index={index}/>
    <div className="card-content">
      <div className="card-meta"><span><Icon size={14}/> {project.category}</span><span className="card-index">/{String(index + 1).padStart(2, '0')}</span></div>
      <h3>{project.name}</h3><p>{project.description}</p>
      <button className="card-link" onClick={() => onOpen(project)}>View project <ArrowUpRight size={17}/></button>
    </div>
  </article>;
}
function Projects({onOpen}) {
  const [filter, setFilter] = useState('All projects');
  return <section className="section wrap" id="projects">
    <div className="section-heading"><div><div className="section-kicker"><span/> SELECTED WORK</div><h2>Project library<span className="period">.</span></h2></div><p>Explore the systems I’ve worked on, from payment infrastructure to AI tooling.</p></div>
    <div className="filters" aria-label="Filter projects">{filters.map(f => <button key={f} className={filter === f ? 'selected' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <div className="project-grid">{projects.map((p, i) => (filter === 'All projects' || p.category === filter) && <ProjectCard key={p.id} project={p} index={i} onOpen={onOpen}/>)}</div>
  </section>;
}
function ProjectDialog({project, onClose}) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const Icon = project.icon;
  return <dialog ref={ref} className="dialog" aria-labelledby="project-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="dialog-inner">
      <div className="dialog-top"><span className="dialog-icon"><Icon size={22}/></span><button className="icon-button" onClick={onClose} aria-label="Close project"><X size={20}/></button></div>
      <div className="section-kicker"><span/> {project.category.toUpperCase()}</div>
      <h2 id="project-title">{project.name}<span className="period">.</span></h2>
      <p className="dialog-sub">{project.full}</p>
      <div className="details">
        <h3>Project overview</h3>
        <p>{project.description}</p>
        <p>{project.details}</p>
        <h3 className="stack-heading">Technologies & tools</h3>
        <div className="tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
      </div>
      <div className="dialog-footer"><button className="text-button" onClick={onClose}><ArrowLeft size={15}/> Back to projects</button></div>
    </div>
  </dialog>;
}
function Achievements() {
  return <section className="achievement-section" id="achievements"><div className="wrap">
    <div className="section-kicker light"><span/> MILESTONES</div><h2>Achievements<span className="period">.</span></h2>
    <div className="achievement-grid">{achievements.map(({icon: Icon, value, title, text}) => <div className="achievement" key={title}><Icon size={22}/><strong>{value}</strong><h3>{title}</h3><p>{text}</p></div>)}</div>
    <a className="achievement-link" href={profiles.leetcode} target="_blank" rel="noreferrer">Visit my LeetCode profile <ArrowUpRight size={16}/></a>
  </div></section>;
}
function Profiles() {
  const items = [
    { name: 'LeetCode', handle: '@mukul959', url: profiles.leetcode, icon: Code2, text: 'Problem solving & coding practice' },
    { name: 'GitHub', handle: '@mukulchaudhary959', url: profiles.github, icon: GitFork, text: 'Code & engineering projects' },
    { name: 'LinkedIn', handle: 'Mukul Chaudhary', url: profiles.linkedin, icon: BriefcaseBusiness, text: 'Professional experience & updates' },
  ];
  return <section className="section wrap" id="profiles">
    <div className="section-kicker"><span/> ELSEWHERE</div>
    <h2>Online profiles<span className="period">.</span></h2>
    <div className="profile-grid">{items.map(({name, handle, url, icon: Icon, text}) =>
      <a className="profile-card" href={url} key={name} target="_blank" rel="noreferrer">
        <span className="profile-icon"><Icon size={22}/></span><ArrowUpRight className="profile-arrow" size={18}/>
        <h3>{name}</h3><strong>{handle}</strong><p>{text}</p>
      </a>
    )}</div>
  </section>;
}
function About() {
  return <section className="section wrap" id="about">
    <div className="section-kicker"><span/> BACKGROUND</div><h2>About me<span className="period">.</span></h2>
    <div className="about-grid"><div><p className="about-lead">I build backend systems that connect products, providers, and people.</p><p>I’m a Software Engineer at Rapipay Fintech, working on payment services, reporting, and internal operations. My experience spans Java, Spring Boot, Node.js, messaging systems, and databases.</p>
      <div className="tags">{['Java', 'Spring Boot', 'Node.js', 'MongoDB', 'Redis', 'Kafka', 'AWS', 'Python'].map(s => <span key={s}>{s}</span>)}</div>
    </div><div className="timeline">
      <div><BriefcaseBusiness size={21}/><span><strong>Software Engineer</strong><small>Rapipay Fintech Pvt Ltd.</small><small>Aug 2024 – Present</small></span></div>
      <div><GraduationCap size={22}/><span><strong>B.Tech · Computer Science</strong><small>AKTU · CGPA 8.22</small><small>Oct 2021 – Jun 2025</small></span></div>
    </div></div>
  </section>;
}
function Contact() {
  return <footer id="contact"><div className="wrap"><div className="contact-box"><div><div className="section-kicker"><span/> CONTACT</div><h2>Let’s connect<span className="period">.</span></h2><p>Have a project or opportunity in mind? My inbox is open.</p></div>
    <a className="button primary" href={'mailto:' + profiles.email}><Mail size={18}/> Email me <ArrowUpRight size={17}/></a></div>
    <div className="footer-line"><span>© {new Date().getFullYear()} Mukul Chaudhary</span><a href="#overview">Back to top <ArrowDownRight size={14}/></a></div>
  </div></footer>;
}
function App() {
  const [selected, setSelected] = useState(null);
  return <><Header/><main><Hero/><Projects onOpen={setSelected}/><Achievements/><Profiles/><About/></main><Contact/>{selected && <ProjectDialog key={selected.id} project={selected} onClose={() => setSelected(null)}/>}</>;
}
createRoot(document.getElementById('root')).render(<App/>);




