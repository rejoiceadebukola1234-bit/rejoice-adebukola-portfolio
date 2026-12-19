
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, ArrowUpRight, Menu, X,
  Moon, Sun, Cpu, Code2, Brain, Microscope,
  GraduationCap, Sparkles, Rocket, CircuitBoard,
  ExternalLink, BookOpen, ChevronRight
} from "lucide-react";

const skills = [
  { name: "Python", icon: Code2, detail: "Programming" },
  { name: "Computer Engineering", icon: Cpu, detail: "Engineering" },
  { name: "Embedded Systems", icon: CircuitBoard, detail: "Hardware" },
  { name: "Computational Engineering", icon: Brain, detail: "Problem solving" },
  { name: "Engineering Research", icon: Microscope, detail: "Research" },
  { name: "Technology Innovation", icon: Rocket, detail: "Innovation" },
  { name: "Mathematics", icon: BookOpen, detail: "Foundations" },
  { name: "Learning & Development", icon: Sparkles, detail: "Growth" }
];

const projects = [
  {
    title: "Personal Study Application",
    category: "APPLICATION DEVELOPMENT",
    description:
      "A study-support application developed with AppSheet to organise learning resources and support my academic journey.",
    tech: ["AppSheet", "Google Drive"],
    icon: BookOpen,
    status: "In progress"
  },
  {
    title: "Personal Portfolio Website",
    category: "WEB DEVELOPMENT",
    description:
      "My interactive digital portfolio, designed to showcase my engineering journey, projects and technical interests.",
    tech: ["Next.js", "React", "Three.js"],
    icon: CircuitBoard,
    status: "In progress"
  },
  {
    title: "Future Engineering Projects",
    category: "ENGINEERING",
    description:
      "A growing collection of programming exercises, engineering experiments and practical technology projects.",
    tech: ["Programming", "Research"],
    icon: Cpu,
    status: "Coming soon"
  }
];

const interests = [
  "Embedded Systems",
  "Computational Engineering",
  "Artificial Intelligence",
  "Engineering Research",
  "Programming",
  "Hardware and Software",
  "Technology Innovation"
];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const colors = dark
    ? {
        bg: "#080713",
        panel: "#15122B",
        text: "#F7F5FF",
        muted: "#AAA7C2",
        line: "rgba(174,145,255,.2)"
      }
    : {
        bg: "#F4F3FC",
        panel: "#FFFFFF",
        text: "#17132B",
        muted: "#625D76",
        line: "rgba(70,50,130,.18)"
      };

  const navigation = [
    "About", "Skills", "Projects", "Research", "Education", "Contact"
  ];

  return (
    <main style={{
      background: colors.bg,
      color: colors.text,
      minHeight: "100vh",
      transition: "background .3s ease"
    }}>

      <style jsx global>{`
        * { box-sizing: border-box; }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 85px;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button { font: inherit; }

        .container {
          width: min(1150px, 90%);
          margin: auto;
        }

        .gradient-text {
          background: linear-gradient(105deg,#AD51FF,#478CFF,#42DCE2);
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .section {
          padding: 95px 0;
        }

        .section-label {
          color: #AB78FF;
          font-size: 12px;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .section-title {
          font-size: clamp(31px,5vw,53px);
          letter-spacing: -2px;
          line-height: 1.1;
          margin: 17px 0;
        }

        .muted { color: ${colors.muted}; }

        .glass {
          background: ${colors.panel};
          border: 1px solid ${colors.line};
          border-radius: 22px;
        }

        .button-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 14px 22px;
          border-radius: 40px;
          background: linear-gradient(110deg,#9346FF,#347CFF);
          color: white;
          font-weight: 700;
          transition: .3s;
        }

        .button-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 30px #9147ff66;
        }

        .button-outline {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 13px 21px;
          border: 1px solid ${colors.line};
          border-radius: 40px;
        }

        .button-outline:hover {
          border-color: #985CFF;
        }

        .hero-grid {
          min-height: 650px;
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 40px;
          padding-top: 65px;
          padding-bottom: 65px;
        }

        .hero-title {
          font-size: clamp(44px,7vw,83px);
          line-height: .98;
          letter-spacing: -4px;
          margin: 25px 0;
        }

        .hero-description {
          max-width: 570px;
          line-height: 1.9;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin: 27px 0;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .tag {
          font-size: 12px;
          padding: 7px 12px;
          border-radius: 30px;
          border: 1px solid ${colors.line};
          background: ${colors.panel};
        }

        .portrait-area {
          display: grid;
          place-items: center;
          position: relative;
          min-height: 470px;
        }

        .portrait-glow {
          position: absolute;
          width: 90%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            #9147ff55,
            #347cff22 50%,
            transparent 70%
          );
          filter: blur(18px);
        }

        .portrait {
          position: relative;
          z-index: 2;
          width: min(330px,85%);
          aspect-ratio: .82;
          border-radius: 46% 46% 25px 25px;
          overflow: hidden;
          border: 2px solid #A267FF;
          background: linear-gradient(145deg,#463078,#10254b);
          box-shadow: 0 0 70px #8945ff45;
        }

        .portrait img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
        }

        .fallback {
          width: 100%;
          height: 100%;
          display: grid;
          place-items: center;
          color: #D2B4FF;
          font-size: 80px;
          font-weight: 800;
        }

        .orbit {
          position: absolute;
          width: 95%;
          aspect-ratio: 1;
          border: 1px solid #985CFF55;
          border-radius: 50%;
          animation: rotateOrbit 25s linear infinite;
        }

        @keyframes rotateOrbit {
          to { transform: rotate(360deg); }
        }

        .grid-cards {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 19px;
          margin-top: 35px;
        }

        .card {
          padding: 25px;
          background: ${colors.panel};
          border: 1px solid ${colors.line};
          border-radius: 20px;
          transition: .3s ease;
        }

        .card:hover {
          transform: translateY(-7px);
          border-color: #995DFF;
          box-shadow: 0 15px 35px #743bff20;
        }

        .skill-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 15px;
          margin-top: 35px;
        }

        .skill-card {
          text-align: center;
          padding: 25px 12px;
        }

        .skill-card h3 {
          font-size: 14px;
        }

        .skill-card small {
          font-size: 12px;
        }

        .project-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          color: #BA8BFF;
          background: #9147ff20;
          border-radius: 16px;
          margin-bottom: 20px;
        }

        .status {
          display: inline-block;
          border-radius: 30px;
          padding: 6px 11px;
          background: #9147ff20;
          color: #C5A4FF;
          font-size: 11px;
          margin-top: 8px;
        }

        .education {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 28px;
        }

        .education-icon {
          color: #BA8BFF;
          background: #9147ff20;
          padding: 13px;
          border-radius: 15px;
        }

        .interest-tag {
          display: inline-block;
          background: #9147ff12;
          border: 1px solid #9147ff45;
          color: ${colors.text};
          border-radius: 30px;
          padding: 10px 15px;
          margin: 5px;
          font-size: 13px;
        }

        .contact-box {
          padding: 60px 25px;
          text-align: center;
          background:
            radial-gradient(ellipse at 50% 100%,#7139CB55,transparent 60%),
            ${colors.panel};
          border: 1px solid ${colors.line};
          border-radius: 26px;
        }

        .social {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          border: 1px solid ${colors.line};
          border-radius: 35px;
          padding: 12px 17px;
          margin: 5px;
          transition: .3s;
        }

        .social:hover {
          background: #9147ff25;
          border-color: #9147ff;
        }

        @media(max-width:800px) {
          .hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-description { margin: auto; }
          .hero-buttons, .tags { justify-content: center; }
          .portrait-area { min-height: 390px; }
          .grid-cards { grid-template-columns: 1fr; }
          .skill-grid { grid-template-columns: repeat(2,1fr); }
        }

        @media(max-width:650px) {
          .section { padding: 65px 0; }
          .hero-title { letter-spacing: -2px; }

          .mobile-navigation {
            display: ${menuOpen ? "flex" : "none"};
          }

          .education { padding: 20px; }
        }

        @media(prefers-reduced-motion:reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* NAVIGATION */}
      <header style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: colors.bg + "ed",
        backdropFilter: "blur(18px)",
        borderBottom: `1px solid ${colors.line}`
      }}>
        <div className="container" style={{
          height: 75,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <a href="#home" style={{ fontSize: 20, fontWeight: 800 }}>
            <span className="gradient-text">RA.</span> Rejoice
          </a>

          <nav className="mobile-navigation" style={{
            display: menuOpen ? "flex" : "flex",
            alignItems: "center",
            gap: 18
          }}>
            {navigation.map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{ fontSize: 13 }}
              >
                {item}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => setDark(!dark)}
              aria-label="Toggle colour theme"
              style={{
                background: colors.panel,
                color: colors.text,
                border: `1px solid ${colors.line}`,
                padding: 10,
                borderRadius: 12
              }}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{
                display: "none",
                background: colors.panel,
                color: colors.text,
                border: `1px solid ${colors.line}`,
                padding: 10,
                borderRadius: 12
              }}
            >
              {menuOpen ? <X size={18}/> : <Menu size={18}/>}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="container hero-grid">
        <div>
          <div className="tag" style={{ color: "#55E4A8" }}>
            ● OPEN TO LEARNING AND COLLABORATION
          </div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >
            REJOICE
            <br/>
            <span className="gradient-text">ADEBUKOLA.</span>
          </motion.h1>

          <h2 style={{ fontSize: "clamp(19px,3vw,27px)" }}>
            Computer Engineer in the Making.
          </h2>

          <p className="muted hero-description">
            I am a Computer Engineering student at Obafemi Awolowo
            University, exploring the intersection of hardware,
            software, research and technological innovation.
          </p>

          <div className="hero-buttons">
            <a className="button-primary" href="#projects">
              Explore My Work <ArrowUpRight size={18}/>
            </a>
            <a className="button-outline" href="#contact">
              Contact Me <Mail size={17}/>
            </a>
          </div>

          <div className="tags">
            <span className="tag">Computer Engineering</span>
            <span className="tag">Programming</span>
            <span className="tag">Research</span>
            <span className="tag">Innovation</span>
          </div>
        </div>

        <div className="portrait-area">
          <div className="portrait-glow"/>
          <div className="orbit"/>
          <div className="portrait">
            <img
              src="/images/profile.jpg"
              alt="Portrait of Rejoice Adebukola"
              onError={e => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="fallback">RA</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-label">ABOUT ME</div>
          <h2 className="section-title">
            Curiosity Meets <span className="gradient-text">Engineering.</span>
          </h2>

          <div className="grid-cards">
            <article className="card" style={{ gridColumn: "span 2" }}>
              <h3>My Journey</h3>
              <p className="muted" style={{ lineHeight: 2 }}>
                I am a Part 1 Computer Engineering student at
                Obafemi Awolowo University. I am developing my
                technical foundation and exploring how technology
                can solve meaningful real-world problems.
              </p>
              <p className="muted" style={{ lineHeight: 2 }}>
                My interests include engineering research,
                computational tools, embedded systems and
                the integration of hardware and software.
              </p>
            </article>

            <article className="card">
              <Sparkles color="#A875FF" size={32}/>
              <h3>My Philosophy</h3>
              <p className="muted">
                Learn continuously. Build intelligently.
                Innovate meaningfully.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-label">TECHNICAL INTERESTS</div>
          <h2 className="section-title">
            Exploring the <span className="gradient-text">Technology World.</span>
          </h2>
          <p className="muted">
            Engineering disciplines and technical areas I am developing.
          </p>

          <div className="skill-grid">
            {skills.map(skill => {
              const Icon = skill.icon;

              return (
                <article className="card skill-card" key={skill.name}>
                  <Icon size={32} color="#A875FF"/>
                  <h3>{skill.name}</h3>
                  <small className="muted">{skill.detail}</small>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-label">MY WORK</div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects.</span>
          </h2>
          <p className="muted">
            Projects and practical work documenting my growth.
          </p>

          <div className="grid-cards">
            {projects.map(project => {
              const Icon = project.icon;

              return (
                <motion.article
                  key={project.title}
                  className="card"
                  whileHover={{ y: -7 }}
                >
                  <div className="project-icon">
                    <Icon size={29}/>
                  </div>

                  <div className="section-label" style={{ fontSize: 10 }}>
                    {project.category}
                  </div>

                  <h3>{project.title}</h3>

                  <p className="muted" style={{ lineHeight: 1.8 }}>
                    {project.description}
                  </p>

                  <span className="status">{project.status}</span>

                  <div style={{ marginTop: 12 }}>
                    {project.tech.map(tech => (
                      <span className="tag" key={tech}>{tech}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="section">
        <div className="container">
          <div className="section-label">DISCOVERY AND INNOVATION</div>
          <h2 className="section-title">
            Research <span className="gradient-text">& Exploration.</span>
          </h2>

          <p className="muted" style={{ maxWidth: 650, lineHeight: 1.9 }}>
            I am interested in exploring emerging technologies
            and engineering concepts that can contribute to
            meaningful innovation.
          </p>

          <div style={{ marginTop: 25 }}>
            {interests.map(interest => (
              <span className="interest-tag" key={interest}>
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <div className="container">
          <div className="section-label">ACADEMIC JOURNEY</div>
          <h2 className="section-title">
            My <span className="gradient-text">Education.</span>
          </h2>

          <div className="glass education">
            <div className="education-icon">
              <GraduationCap size={35}/>
            </div>
            <div>
              <h3>Obafemi Awolowo University</h3>
             <p className="muted">Computer Engineering · Part 1</p>
              <p className="muted">Ile-Ife, Osun State, Nigeria</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="container">
          <div className="contact-box">
            <div className="section-label">LET'S CONNECT</div>

            <h2 className="section-title">
              Let's Build <span className="gradient-text">Something Great.</span>
            </h2>

            <p className="muted" style={{ maxWidth: 580, margin: "auto auto 25px" }}>
              Open to meaningful connections, collaboration,
              engineering opportunities and conversations about technology.
            </p>

            <div>
              <a
                className="social"
                href="https://www.linkedin.com/in/rejoice-adebukola-b146a0454"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={18}/> LinkedIn
                <ExternalLink size={13}/>
              </a>

              <a
                className="social"
                href="https://github.com/rejoiceadebukola1234-bit"
                target="_blank"
                rel="noopener noreferrer"
   > 
                <Github size={18}/> GitHub
                <ExternalLink size={13}/>
              </a>

              <a
                className="social"
                href="mailto:rejoiceadebukola1234@gmail.com"
              >
                <Mail size={18}/> Email Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: 28,
        borderTop: `1px solid ${colors.line}`,
        textAlign: "center",
        color: colors.muted
      }}>
        <p>© {new Date().getFullYear()} Rejoice Adebukola.</p>
        <p>Learn · Build · Innovate.</p>
      </footer>

    </main>
  );
}

 