const roles = [
  { period: "Dec 2022 — Present", title: "Associate", company: "American Express · via Cognizant", summary: "Building user interfaces and service modules across a large-scale application ecosystem, with a focus on maintainable React code, secure integrations, and reliable releases.", highlights: ["Delivered 10+ user interfaces and service modules", "Led Enzyme-to-RTL migration to 100% test coverage", "Built Spring Boot APIs and introduced rate limiting"] },
  { period: "May 2021 — Dec 2022", title: "System Engineer", company: "American Express · via TCS", summary: "Developed the Amex OneApp and Design Language System experience, connecting resilient Node.js APIs with thoughtful front-end architecture.", highlights: ["Created and maintained Node.js API integrations", "Implemented scalable state with useContext and useReducer", "Defined API contracts with product stakeholders"] },
  { period: "Jul 2018 — Apr 2021", title: "Front-End Developer", company: "EDC Creative Technology Solutions", summary: "Partnered with design teams to create responsive, user-centered React experiences and reusable component systems.", highlights: ["Built reusable components for consistent delivery", "Integrated REST APIs and optimized client-side data flow", "Turned user feedback into iterative UX improvements"] },
];

const skills = ["React.js", "JavaScript / ES6", "Node.js", "Spring Boot", "Redux & React Hooks", "REST APIs", "React Testing Library", "HTML / CSS / SCSS", "Express.js", "SQL", "Jenkins", "GitHub"];

const projects = [
  { number: "01", name: "Engage Portal", label: "Enterprise portal", text: "A business portal built with React.js and Node.js. Led delivery in the team lead's absence while supporting API planning and Agile execution.", stack: "React.js · Node.js · REST APIs" },
  { number: "02", name: "IRMA", label: "Real-time web experience", text: "Responsive interface development with real-time data integration, designed for clarity and dependable performance across screens.", stack: "HTML · CSS · JavaScript" },
  { number: "03", name: "Skillablers", label: "Learning platform", text: "A responsive learning experience with smooth API integration and a reusable React component foundation.", stack: "React.js · HTML · CSS" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Akhil E N home"><span>AE</span><strong>Akhil E N</strong></a>
        <nav aria-label="Main navigation"><a href="#work">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a></nav>
        <a className="header-cta" href="mailto:akhilenmay31@gmail.com">Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Full-stack developer · Bengaluru</p>
          <h1>I build digital products that feel <em>effortless.</em></h1>
          <p className="hero-intro">I&apos;m Akhil, a full-stack developer with 7+ years of experience turning complex product needs into fast, reliable, and human-centered web applications.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore my work <span>↓</span></a><a className="text-link" href="https://linkedin.com/in/akhil-e-n-0779a6156" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div>
        </div>
        <aside className="hero-card" aria-label="Career snapshot">
          <div className="status"><i /> Available for opportunities</div><div className="monogram">A<span>khil</span></div>
          <div className="hero-card-bottom"><div><strong>7+</strong><span>years in<br />front-end</span></div><div><strong>10+</strong><span>interfaces<br />delivered</span></div><div><strong>100%</strong><span>test<br />coverage</span></div></div>
        </aside>
      </section>
      <section className="intro-strip" aria-label="Professional focus"><p>React engineering</p><span>✦</span><p>Full-stack development</p><span>✦</span><p>Product-minded delivery</p><span>✦</span></section>

      <section className="section experience" id="work">
        <div className="section-heading"><p className="eyebrow"><span /> Experience</p><h2>Building at the intersection of <em>people and performance.</em></h2></div>
        <div className="timeline">{roles.map((role) => <article className="role" key={role.period}><div className="role-date">{role.period}</div><div className="role-main"><h3>{role.title}</h3><p className="company">{role.company}</p><p className="role-summary">{role.summary}</p></div><ul>{role.highlights.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-heading horizontal"><div><p className="eyebrow"><span /> Selected projects</p><h2>Work that moved<br /><em>ideas forward.</em></h2></div><p>From enterprise systems to learning platforms, each project balances strong engineering with a clear user purpose.</p></div>
        <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.name}><div className="project-top"><span>{project.number}</span><span>↗</span></div><p className="project-label">{project.label}</p><h3>{project.name}</h3><p>{project.text}</p><div className="stack">{project.stack}</div></article>)}</div>
      </section>

      <section className="section toolkit" id="skills">
        <div className="toolkit-copy"><p className="eyebrow"><span /> Technical toolkit</p><h2>A versatile stack,<br /><em>sharpened by practice.</em></h2><p>Deep front-end experience paired with production-ready backend skills and a strong quality mindset.</p></div>
        <div className="skill-list">{skills.map((skill, index) => <div key={skill}><span>{String(index + 1).padStart(2, "0")}</span>{skill}</div>)}</div>
      </section>

      <section className="award"><div className="award-mark">✦</div><div><p>Recognition</p><h2>Best Technology Person</h2><span>American Express Program Increment · Cognizant</span></div><p>Recognized by American Express experts for technical leadership and meaningful contributions to project success.</p></section>
      <footer><div className="footer-main"><p className="eyebrow"><span /> Have a project or role in mind?</p><h2>Let&apos;s build something<br /><em>meaningful.</em></h2><a className="button light" href="mailto:akhilenmay31@gmail.com">Start a conversation <span>↗</span></a></div><div className="footer-meta"><div><span>Get in touch</span><a href="mailto:akhilenmay31@gmail.com">akhilenmay31@gmail.com</a><a href="tel:+919902946404">+91 99029 46404</a></div><div><span>Connect</span><a href="https://linkedin.com/in/akhil-e-n-0779a6156" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="#top">Back to top ↑</a></div><p>© 2026 Akhil E N</p></div></footer>
    </main>
  );
}
