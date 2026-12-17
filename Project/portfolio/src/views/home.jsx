import Navbar from "../components/navbar";
import "../style/home.css";
import portrait from "../images/portfiloIMG-transparent.png";
import baseballTrackImage from "../images/Baseball-Track.jpg";

const skills = [
    "React", "JavaScript", "HTML & CSS", "SASS", "OAuth","MongoDB", "Figma",
    "Git & GitHub",  "DevOps & Agile",
];

const certificates = [
    "Meta Front-End Developer Professional Certificate · 2025",
    "Oracle Cloud Infrastructure Foundations · 2024",
    "Advanced React · 2024",
    "React Basics · 2023",
    "HTML and CSS in Depth · 2023",
    "Version Control · 2022",
    "Programming with JavaScript · 2022",
    "Introduction to Front-End Development · 2022",
];

function Home () {
    return (
        <>
            <Navbar />
            <main>
                <div className="container py-4 py-lg-5">
                    <section className="home-hero" id="home" aria-labelledby="hero-title">
                        <div className="home-hero-content">
                            <p className="home-eyebrow">Computer Science Student · Full Stack Developer</p>
                            <h1 id="hero-title">Hi, I’m Chris Aguilar.</h1>
                            <p className="home-hero-copy">
                                I build web experiences with React and JavaScript, and enjoy taking ideas from the first sketch to a working application.
                            </p>
                            <div className="d-flex flex-wrap gap-3 mt-4 hero-actions">
                                <a className="btn btn-light" href="#projects">Explore my projects</a>
                                <a className="btn btn-outline-light" href="#contact">Get in touch</a>
                            </div>
                        </div>
                        <div className="home-hero-mark">
                            <img src={portrait} alt="Portrait of Chris Aguilar" />
                        </div>
                        <span className="hero-grad-date">Graduating May 2027</span>
                    </section>

                    <section className="portfolio-section about-section" id="about" aria-labelledby="about-title">
                        <div className="section-heading">
                            <p className="section-kicker">A little about me</p>
                            <h2 id="about-title">Curious by nature. Builder by practice.</h2>
                        </div>
                        <div className="about-grid">
                            <p className="section-lead">
                                I’m a Computer Science student at Westcliff University who enjoys building full-stack web applications. I like turning a rough idea into a useful, thoughtful experience, learning new tools along the way, and improving a project through iteration.
                            </p>
                            <div className="education-card">
                                <span className="card-label">Education</span>
                                <h3>Bachelor of Computer Science</h3>
                                <p>Westcliff University · Irvine, California</p>
                                <span className="education-date">Expected May 2027</span>
                            </div>
                        </div>
                        <div className="skills-block">
                            <h3>Tools I work with</h3>
                            <ul className="skill-list">
                                {skills.map((skill) => <li key={skill}>{skill}</li>)}
                            </ul>
                        </div>
                    </section>

                    <section className="portfolio-section" id="projects" aria-labelledby="projects-title">
                        <div className="section-heading section-heading-row">
                            <div>
                                <p className="section-kicker">Selected work</p>
                                <h2 id="projects-title">Projects built through curiosity.</h2>
                            </div>
                            <a className="text-link" href="https://github.com/caguilar59" target="_blank" rel="noreferrer">More on GitHub <span aria-hidden="true">↗</span></a>
                        </div>
                        <div className="project-grid">
                            <article className="project-card baseball-project-card">
                                <a className="project-preview" href="https://baseball-tracks.onrender.com/" target="_blank" rel="noreferrer" aria-label="Open Baseball Tracks">
                                    <img src={baseballTrackImage} alt="Preview of the Baseball Tracks player dashboard" />
                                </a>
                                <div className="baseball-project-content">
                                    <p className="project-type">Featured · Live project</p>
                                    <h3>Baseball Tracks</h3>
                                    <p>A player hub for logging workouts, building training consistency, and reviewing performance metrics.</p>
                                    <a className="project-link" href="https://baseball-tracks.onrender.com/" target="_blank" rel="noreferrer">
                                        Visit Baseball Tracks <span aria-hidden="true">↗</span>
                                    </a>
                                </div>
                            </article>
                        </div>
                    </section>

                    <section className="portfolio-section certificates-section" aria-labelledby="certificates-title">
                        <div className="section-heading">
                            <p className="section-kicker">Learning along the way</p>
                            <h2 id="certificates-title">Certificates & coursework</h2>
                        </div>
                        <ul className="certificate-list">
                            {certificates.map((certificate) => <li key={certificate}>{certificate}</li>)}
                        </ul>
                    </section>

                    <section className="contact-panel" id="contact" aria-labelledby="contact-title">
                        <div>
                            <p className="section-kicker">Have a project in mind?</p>
                            <h2 id="contact-title">Let’s build something useful.</h2>
                            <p>I’m always glad to connect about software, collaboration, or opportunities to learn and contribute.</p>
                        </div>
                        <div className="contact-links">
                            <a className="btn btn-light" href="mailto:aguilarchris59@gmail.com">Email me</a>
                            <a className="social-icon-link" href="https://www.linkedin.com/in/chris-aguilar-4b6655264/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                                <i className="bi bi-linkedin" aria-hidden="true"></i>
                            </a>
                            <a className="social-icon-link" href="https://github.com/caguilar59" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                                <i className="bi bi-github" aria-hidden="true"></i>
                            </a>
                        </div>
                    </section>
                </div>
            </main>
            <footer className="portfolio-footer">
                <div className="container d-flex flex-wrap justify-content-between gap-2">
                    <span>© {new Date().getFullYear()} Chris Aguilar</span>
                    <a href="#home">Back to top ↑</a>
                </div>
            </footer>
        </>
    );
}

export default Home;
