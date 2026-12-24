
import "./App.css";

const github = "https://github.com/saithrisha01";
const linkedin = "https://www.linkedin.com/in/mottreddy-saithrisha";
const email = "mottreddysaithrisha@gmail.com";

const skills = [
  {
    title: "Frontend",
    icon: "💻",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Backend",
    icon: "⚙️",
    items: ["Node.js", "Express.js", "MongoDB", "REST API"],
  },
  {
    title: "Tools & Others",
    icon: "🛠️",
    items: ["Git", "GitHub", "VS Code", "Python", "Java"],
  },
];

const projects = [
  {
    number: "01",
    title: "SheSupport",
    category: "Women Support and Awareness Portal",
    description:
      "A MERN stack portal providing information about women's rights, government schemes, helplines and support organizations, with an admin dashboard.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/saithrisha01/Capstone-SheSupport",
    live: "https://she-support-frontend.onrender.com",
  },
  {
    number: "02",
    title: "Task Management System",
    category: "Task Management REST API",
    description:
      "A REST API application for creating, viewing, updating and deleting tasks with MongoDB database integration.",
    tech: ["Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/saithrisha01/task-management-system",
    live: "https://task-management-system-44bb.onrender.com",
  },
  {
    number: "03",
    title: "Student Placement Dashboard",
    category: "Placement Tracking Application",
    description:
      "A dashboard for tracking student job applications, interviews, placement activities and selection status.",
    tech: ["React.js", "JavaScript", "CSS"],
    github: "",
    live: "",
  },
  {
    number: "04",
    title: "Finora",
    category: "Income and Expense Tracker",
    description:
      "A personal finance application for recording income, expenses and monitoring spending.",
    tech: ["React.js", "JavaScript", "LocalStorage"],
    github: "",
    live: "https://income-expense-tracker-pv38.onrender.com",
  },
  {
    number: "05",
    title: "ShopEase",
    category: "E-Commerce Website",
    description:
      "An online shopping interface featuring product listings and shopping functionality using the Fake Store API.",
    tech: ["React.js", "JavaScript", "CSS", "API"],
    github: "",
    live: "https://e-commerce-storefront-39ia.onrender.com",
  },
];

function App() {
  const handleContact = (event) => {
    event.preventDefault();

    const form = event.target;
    const subject = form.subject.value;
    const body =
      `Name: ${form.name.value}\nEmail: ${form.email.value}\n\n${form.message.value}`;

    window.location.href =
      `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          M. Sai Thrisha
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Connect ↗
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">
            WELCOME TO MY DIGITAL PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>M. Sai Thrisha</span>
          </h1>

          <h2>Aspiring Software Developer</h2>

          <p className="hero-description">
            I am a passionate technology enthusiast and
            undergraduate student interested in software
            development and full-stack web technologies.
            I enjoy creating practical applications,
            exploring new technologies and solving
            real-world problems through code.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Projects ↗
            </a>

            <a
              href="/sai-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-btn"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="hero-socials">
            <a href={github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>

            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-photo-area">
          <img
            src="/profile-circle.png"
            alt="M. Sai Thrisha"
            className="profile-photo"
          />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
          <p>
            A little introduction about my background and aspirations.
          </p>
        </div>

        <div className="about-content">
          <article className="about-card">
            <div className="about-icon">👩‍💻</div>
            <h3>Who Am I?</h3>
            <p>
              I am an undergraduate student passionate about
              technology, programming and software development.
              I enjoy learning new concepts and transforming
              ideas into useful applications.
            </p>
          </article>

          <article className="about-card">
            <div className="about-icon">🎯</div>
            <h3>My Career Goal</h3>
            <p>
              My goal is to become a skilled software developer,
              strengthen my technical knowledge and contribute
              to innovative projects.
            </p>
          </article>

          <article className="about-card">
            <div className="about-icon">🚀</div>
            <h3>My Interests</h3>
            <p>
              Full-stack development, web technologies,
              problem-solving and application development.
            </p>
          </article>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="section-label">MY TECHNICAL EXPERTISE</p>
          <h2>
            Technical <span>Skills</span>
          </h2>
          <p>
            Technologies and tools I use to build applications.
          </p>
        </div>

        <div className="skills-container">
          {skills.map((group) => (
            <article className="skill-category" key={group.title}>
              <h3>
                <span className="category-icon">
                  {group.icon}
                </span>
                {group.title}
              </h3>

              <div className="technology-grid">
                {group.items.map((item) => (
                  <div className="technology" key={item}>
                    <span className="tech-symbol">◇</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="section-label">MY RECENT WORK</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            Explore my applications and development projects.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">
                  PROJECT {project.number}
                </span>
                <span className="project-symbol">⌘</span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-category">
                {project.category}
              </p>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="live-link"
                  >
                    Live Demo ↗
                  </a>
                ) : (
                  <span className="unavailable-link">
                    Demo coming soon
                  </span>
                )}

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="github-link"
                  >
                    GitHub ↗
                  </a>
                ) : (
                  <span className="unavailable-link">
                    Repository pending
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section className="section education-section" id="education">
        <div className="section-heading">
          <p className="section-label">
            MY ACADEMIC BACKGROUND
          </p>
          <h2>
            My <span>Education</span>
          </h2>
        </div>

        <div className="education-card">
          <div className="education-icon">🎓</div>

          <div>
            <p className="education-date">
              Undergraduate Studies
            </p>

            <h3>Bachelor of Technology</h3>

            <p>
              Artificial Intelligence and Data Science
            </p>

            <p className="education-note">
              Prathyusha Engineering College
            </p>

            <p className="education-note">
              Currently pursuing undergraduate studies.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <p className="section-label">LET'S CONNECT</p>
          <h2>
            Contact <span>Me</span>
          </h2>
          <p>
            Have an opportunity or want to connect?
            Feel free to reach out.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-left">
            <div className="contact-box">
              <h3>Contact Information</h3>

              <div className="contact-item">
                <div className="contact-icon">✉</div>
                <div>
                  <h4>Email</h4>
                  <a href={`mailto:${email}`}>
                    {email}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">⌖</div>
                <div>
                  <h4>Location</h4>
                  <p>India</p>
                </div>
              </div>
            </div>

            <div className="contact-box">
              <h3>Connect with Me</h3>

              <div className="contact-item">
                <div className="contact-icon">⌘</div>
                <div>
                  <h4>GitHub</h4>
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/saithrisha01 ↗
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">in</div>
                <div>
                  <h4>LinkedIn</h4>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit my LinkedIn profile ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            <h3>Send a Message</h3>

            <form onSubmit={handleContact}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="Your email"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  required
                />
              </div>

              <button type="submit" className="send-button">
                ✉ Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>M. Sai Thrisha</h3>

        <p>
          Designed and developed by M. Sai Thrisha
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © 2026 M. Sai Thrisha. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
