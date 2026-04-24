const personalDetails = [
  { label: 'Name', value: 'Pranav Suhas Konduru' },
  { label: 'Phone Number', value: '+91-9440447572', href: 'tel:+919440447572' },
  {
    label: 'Personal Email',
    value: 'pranavsuhasreddykonduru@gmail.com',
    href: 'mailto:pranavsuhasreddykonduru@gmail.com',
  },
  {
    label: 'College Email',
    value: 'se23ucse093@mahindrauniversity.edu.in',
    href: 'mailto:se23ucse093@mahindrauniversity.edu.in',
  },
]

const socials = [
  { label: 'GitHub', url: 'https://github.com/kpsr01', display: 'github.com/kpsr01' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kpsr01',
    display: 'linkedin.com/in/kpsr01',
  },
  { label: 'Kaggle', url: 'https://www.kaggle.com/baddu01', display: 'kaggle.com/baddu01' },
]

const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'C++', 'Java'] },
  { group: 'Frontend', items: ['React.js', 'Tailwind CSS'] },
  { group: 'Backend/AI', items: ['Node.js', 'PyTorch', 'LLMs', 'Restful APIs'] },
]

function Home() {
  return (
    <div className="page home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="section-kicker">Portfolio</p>
          <h1 id="home-title">Pranav Suhas Konduru</h1>
          <p className="hero-intro">
            B.Tech Computer Science student at Mahindra University, expected to
            graduate in June 2027.
          </p>
          <p className="hero-summary">
            I am interested in building practical AI systems, thoughtful web
            interfaces, and tools that turn complex model behavior into useful
            user experiences.
          </p>
        </div>

        <div className="portrait-block" aria-label="Profile picture">
          <img
            src="src\assets\image.png"
            alt="Profile portrait for Pranav Suhas Konduru"
            width="150"
            height="150"
          />
          <div>
            <span>Mahindra University</span>
            <strong>Computer Science</strong>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="about-heading">
        <p className="section-kicker">About me</p>
        <h2 id="about-heading">A student exploring efficient model workflows.</h2>
        <p>
          I am a B.Tech Computer Science student at Mahindra University with an
          expected graduation date of June 2027. My work sits around React
          interfaces, AI applications, and collaborative tools that make technical
          systems easier to use.
        </p>
      </section>

      <section className="home-section split-section" aria-labelledby="research-heading">
        <div>
          <p className="section-kicker">Research interests</p>
          <h2 id="research-heading">Prompt engineering, context engineering, and model efficiency.</h2>
        </div>
        <p>
          My current research interests focus on prompt engineering, context
          engineering, and learning how to make models work efficiently.
        </p>
      </section>

      <section className="home-section" aria-labelledby="details-heading">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Personal details</p>
            <h2 id="details-heading">Contact and profiles</h2>
          </div>
        </div>

        <dl className="detail-list">
          {personalDetails.map((detail) => (
            <div className="detail-row" key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>
                {detail.href ? <a href={detail.href}>{detail.value}</a> : detail.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="social-grid" aria-label="Social links">
          {socials.map((social) => (
            <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
              <span>{social.label}</span>
              <strong>{social.display}</strong>
            </a>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="skills-heading">
        <p className="section-kicker">Skills snapshot</p>
        <h2 id="skills-heading">A compact stack for frontend, systems, and AI work.</h2>
        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <article className="skill-card" key={skillGroup.group}>
              <h3>{skillGroup.group}</h3>
              <ul>
                {skillGroup.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
