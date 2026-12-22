import { useEffect } from 'react'
import { FiArrowDown, FiArrowRight, FiArrowUp, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { experience, links, projects, skills } from './content'
import { recommendations } from './recommendations'

const navigation = [
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Recommendations', 'Recommendation'],
  ['Contact', 'contact'],
]

function Section({ id, title, children }) {
  return (
    <section className="section wrap" id={id} aria-labelledby={`${id}-title`}>
      <h2 data-reveal id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={`project card ${project.image ? 'featured' : ''}`} data-reveal>
      <div className="project-copy">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">
          {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
        <div className="project-links">
          {project.links.map(([label, url]) => <a href={url} key={label} aria-label={`${project.name} ${label}`}>{label}<FiArrowUpRight aria-hidden="true" /></a>)}
        </div>
      </div>
      {project.image && <a className="project-media" href={project.links[0][1]} aria-label="Open the runatlas platform">
        <img src={project.image} width="1440" height="1040" loading="lazy" alt="The runatlas homepage with its deploy preview" />
      </a>}
    </article>
  )
}

export default function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.13 })
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="Jeganath B, home">
            <img src="/media/jb-mark.svg" alt="" width="36" height="36" />
          </a>
          <nav aria-label="Main navigation">
            {navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-intro"><span className="signal" /> Software developer · Chennai, India</p>
            <h1 id="hero-title">Jeganath B<span>.</span></h1>
            <p className="hero-lead">I build software from the interface to the infrastructure.</p>
            <p className="hero-detail">
              I work in AI Research and Product Development at{' '}
              <a className="hero-company" href="https://www.truvara.ai/">
                <img src="/media/truvara-mark.svg" alt="" width="20" height="20" />
                Truvara.ai
              </a>.
            </p>
            <p className="hero-detail">I also built runatlas, a platform for deploying containers from GitHub.</p>
            <div className="actions">
              <a className="button primary" href="#projects">View projects <FiArrowDown aria-hidden="true" /></a>
              <a className="button" href={links.resume} target="_blank" rel="noopener noreferrer">View résumé <FiArrowUpRight aria-hidden="true" /></a>
              <a className="button" href={links.linkedin}>LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="portrait hero-portrait">
            <img src="/media/jeganath.jpg" alt="Jeganath B" fetchPriority="high" width="540" height="650" />
            <figcaption><span>JEGANATH B</span><span>CHENNAI, IN</span></figcaption>
          </figure>
        </section>

        <Section id="about" title="About">
          <div className="about-grid">
            <p className="large-copy" data-reveal>I like owning a feature from the first decision through deployment.</p>
            <div className="about-copy" data-reveal>
              <p>My work spans AI agent workflows, cloud deployment, and the full-stack systems behind them. I’ve built production features for conveyancing software, internal tools for business teams, and an EV charger simulator.</p>
              <p>I’m completing a B.E. in Electrical and Electronics Engineering at Sri Sairam Engineering College.</p>
            </div>
          </div>
          <dl className="skill-grid">
            {skills.map(([label, values]) => <div className="card skill" key={label} data-reveal><dt>{label}</dt><dd>{values}</dd></div>)}
          </dl>
        </Section>

        <Section id="projects" title="Projects">
          <div className="project-grid">{projects.map((project) => <ProjectCard project={project} key={project.name} />)}</div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="timeline">
            {experience.map((job) => <li key={job.company} data-reveal>
              <p className="eyebrow job-date">{job.date}<span>{job.location}</span></p>
              <div><h3>{job.role}</h3><p className="company">{job.company}</p><p className="muted">{job.impact}</p></div>
            </li>)}
          </ol>
        </Section>

        <Section id="education" title="Education">
          <article className="card education" data-reveal>
            <div><h3>Sri Sairam Engineering College</h3><p>B.E. in Electrical and Electronics Engineering</p><p className="muted">Chennai, India · 2023–2027 (expected)</p></div>
            <div className="grade"><strong>8.18<span>/10</span></strong><span className="eyebrow">CGPA</span></div>
          </article>
        </Section>

        <Section id="Recommendation" title="Recommendations">
          <div className="recommendation-grid">
            {recommendations.map(({ id, description, author, category }) => <figure className="card quote" key={id} data-reveal>
              <blockquote>{description}</blockquote>
              <figcaption><a href={category.href}>{author.name} <FiArrowUpRight aria-hidden="true" /></a><span>{author.role}</span></figcaption>
            </figure>)}
          </div>
        </Section>

        <Section id="contact" title="Get in touch">
          <div className="contact-inner" data-reveal>
            <p className="large-copy">Open to software engineering roles and collaborations.</p>
            <div className="actions">
              <a className="button primary" href={links.email}><FiMail aria-hidden="true" /> Email me <FiArrowRight aria-hidden="true" /></a>
              <a className="icon-link" href={links.github} aria-label="GitHub"><FiGithub /></a>
              <a className="icon-link" href={links.linkedin} aria-label="LinkedIn"><FiLinkedin /></a>
              <a className="button" href={links.leetcode}>LeetCode <FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-info" data-reveal>
            <nav aria-label="Social links"><a href={links.github}>Github</a><a href={links.linkedin}>LinkedIn</a><a href={links.instagram}>Instagram</a></nav>
            <a className="icon-link" href="#top" aria-label="Back to top"><FiArrowUp aria-hidden="true" /></a>
          </div>
          <p className="tamil" lang="ta" data-reveal>“அடைவதும் முன்னேற்றம் பெருக்கும் திடமுடைமை எவ்வாறு வந்தாலும் வெற்றிக்கிடைக்கின்றது.” : குறள் 448</p>
          <div className="wordmark-frame"><p className="footer-wordmark" data-reveal>Jeganath B<span>.</span></p></div>
        </div>
      </footer>
    </>
  )
}
