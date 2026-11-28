import React from "react";
import ReactDOM from "react-dom/client";
import { Github, Linkedin, Instagram, Facebook, Twitter, ArrowUpRight, Menu, X, MapPin, Code2, BrainCircuit, Sparkles, GraduationCap, BriefcaseBusiness, Lightbulb, ChevronDown, Megaphone, ExternalLink } from "lucide-react";
import "./styles.css";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/emeh-solomon", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/", icon: Github },
  { label: "X", href: "https://x.com/emehsolomn", icon: Twitter },
  { label: "Instagram", href: "https://www.instagram.com/emehsolomonchiweike/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61594546595272", icon: Facebook },
];

const skills = ["Frontend engineering", "Backend engineering", "AI engineering"];

// MANUAL ANNOUNCEMENTS:
// Add a new object to this array to publish an announcement.
// Remove that object from this array when you want to take it down.
// No database or admin dashboard is required.
const announcements = [
  // Example:
  // { id: 1, date: "November 26, 2026", title: "A new chapter", message: "I have an update to share. More details coming soon." },
];

function GmailIcon({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M3 6.8v10.4c0 .99.81 1.8 1.8 1.8H6V9.2l6 4.5 6-4.5V19h1.2c.99 0 1.8-.81 1.8-1.8V6.8c0-1.55-1.78-2.42-3-1.5L12 9.2 6 5.3c-1.22-.92-3-.05-3 1.5Z" fill="#EA4335"/><path d="M3 7v10.2c0 .99.81 1.8 1.8 1.8H6V9.2L3 7Z" fill="#4285F4"/><path d="M18 9.2V19h1.2c.99 0 1.8-.81 1.8-1.8V7l-3 2.2Z" fill="#34A853"/><path d="m3 6.8 3 2.4V6.5L4.8 5.3C3.58 4.38 3 5.25 3 6.8Z" fill="#C5221F"/><path d="m18 6.5 1.2-1.2c1.22-.92 2.8-.05 2.8 1.5l-4 2.7V6.5Z" fill="#FBBC04"/></svg>;
}

function WhatsAppIcon({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12.04 2a9.86 9.86 0 0 0-8.48 14.9L2.2 22l5.23-1.37A9.95 9.95 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.1.81.83-3.02-.2-.31A8.13 8.13 0 1 1 12.04 20.1Zm4.46-6.08c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.15 1.51.09.46-.07 1.43-.59 1.63-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28Z"/></svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#top" onClick={closeMenu}>
            <span className="brand-mark">ESC</span>
            <span>Emeh Solomon Chiweike</span>
          </a>

          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#journey" onClick={closeMenu}>Journey</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#announcements" onClick={closeMenu}>Announcements</a>
            <a href="#contact" className="nav-cta" onClick={closeMenu}>Contact <ArrowUpRight size={16} /></a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> Full stack AI engineer</div>
            <h1>
              I build things because
              <span> ideas deserve to exist.</span>
            </h1>
            <p className="hero-text">
              I’m <strong>Emeh Solomon Chiweike</strong> — a Nigerian Full stack AI engineer and Computer Science student
              who loves turning ideas, problems and curiosity into working technology.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">Explore my work <ArrowUpRight size={18} /></a>
              <a className="btn btn-ghost" href="#about">My story <ChevronDown size={17} /></a>
            </div>

            <div className="hero-meta">
              <span><MapPin size={16} /> Nigeria</span>
              <span><Code2 size={16} /> Software + AI</span>
              <span><Sparkles size={16} /> Always building</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-frame">
              <img src={`${import.meta.env.BASE_URL}images/emeh-headshot.jpg`} alt="Emeh Solomon Chiweike speaking at a podium" />
              <div className="image-badge">
                <span className="badge-number">01</span>
                <span>Builder mindset</span>
              </div>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
        </section>

        <section className="quote-strip">
          <div className="container quote-inner">
            <span className="quote-mark">“</span>
            <p>My belief is simple: <strong>We need to build our lives around technology.</strong></p>
          </div>
        </section>

        <section id="about" className="section container">
          <div className="section-label">01 / About me</div>
          <div className="about-grid">
            <div>
              <h2>Curiosity became my way of seeing the world.</h2>
            </div>
            <div className="about-copy">
              <p>
                I am Emeh Solomon Chiweike. I’m from Aba South,
                Abia State, Nigeria, and I grew up in Lagos and Ota, Ogun State.
              </p>
              <p>
                I have always had a strong desire to build things. Even as a child, I would
                arrange broken objects, experiment with them and look for ways to solve problems.
                Technology eventually became the language through which I could express that instinct.
              </p>
              <p>
                Today, I’m focused on software engineering, computers and artificial intelligence.
                I enjoy learning by building — from websites and chatbots to small applications
                and ideas that can grow into real products.
              </p>
            </div>
          </div>
        </section>

        <section id="turning-point" className="dark-section">
          <div className="container turning-grid">
            <div className="turning-copy">
              <div className="section-label light">02 / Turning point</div>
              <h2>Iron Man made the impossible feel buildable.</h2>
              <p>
                One of the fictional characters that shaped my imagination was Iron Man.
                The technology, invention and problem-solving in the story made me believe
                that the things I imagined could someday become real.
              </p>
              <p>
                The character is fictional. The inspiration was real. It helped turn
                “I wish I could build this” into “How can I build this?”
              </p>
            </div>

            <div className="turning-card">
              <span className="card-kicker">THE BUILDER MINDSET</span>
              <div className="big-symbol">+</div>
              <p>Imagine → Learn → Build → Improve → Repeat</p>
            </div>
          </div>
        </section>

        <section id="journey" className="section container">
          <div className="section-label">03 / My journey</div>
          <div className="section-heading-row">
            <h2>A timeline of becoming a builder.</h2>
            <p>Every stage added another layer to the person I am becoming.</p>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-date">Early years</div>
              <div className="timeline-content">
                <h3>The instinct to build</h3>
                <p>Growing up in Lagos and Ota, I developed an early habit of taking things apart, arranging broken objects and looking for practical solutions.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-date">Education</div>
              <div className="timeline-content">
                <h3>Computer Science at UNIZIK</h3>
                <p>I entered Nnamdi Azikiwe University in 2024 to study Computer Science after scoring 298 in JAMB.</p>
              </div>
            </div>

            <div className="timeline-item featured">
              <div className="timeline-dot" />
              <div className="timeline-date">Professional chapter</div>
              <div className="timeline-content">
                <h3>Nestspot</h3>
                <p>I joined Nestspot as an IT student and found a platform where I could learn, build, network and grow while contributing to a real software product.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-date">Now</div>
              <div className="timeline-content">
                <h3>Building in public</h3>
                <p>I’m developing my skills across software engineering and AI while turning ideas into websites, chatbots and applications.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="container">
            <div className="section-label light">04 / Work & experience</div>
            <div className="section-heading-row light-row">
              <div>
                <h2>Where I’m learning to build for the real world.</h2>
              </div>
              <p>Nestspot is an important chapter in my journey — a place where learning and contribution happen together.</p>
            </div>

            <div className="nestspot-card">
              <div className="nestspot-image">
                <img src={`${import.meta.env.BASE_URL}images/emeh-nestspot.jpg`} alt="Emeh Solomon at Nestspot" />
                <span>MY NESTSPOT CHAPTER</span>
              </div>
              <div className="nestspot-copy">
                <div className="company-line">
                  <span className="company-logo">N</span>
                  <span>Nestspot</span>
                </div>
                <h3>Learning. Building. Networking. Growing.</h3>
                <p>
                  I currently work as an HR and frontend engineer in Nestspot, a geolocation-powered property and geo-data
                  platform. I joined as an IT student, and the experience has given me a podium
                  to learn, contribute and show what I can build.
                </p>
                <div className="tag-list">
                  <span>Software</span>
                  <span>Geo-data</span>
                  <span>Property tech</span>
                  <span>Product building</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section container">
          <div className="section-label">05 / What I work with</div>
          <div className="skills-grid">
            <div className="skills-intro">
              <h2>A growing technical toolkit.</h2>
              <p>
                I’m most interested in the intersection of software, AI and practical problem solving.
                These are the technologies and disciplines I’m actively building with.
              </p>
            </div>
            <div className="skill-cloud">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill}>
                  <span>0{index + 1}</span>
                  <strong>{skill}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="principles-section">
          <div className="container">
            <div className="section-label">06 / How I think</div>
            <div className="principles-grid">
              <article>
                <Lightbulb size={25} />
                <h3>Curiosity</h3>
                <p>I ask how things work, then try to understand them deeply enough to build with them.</p>
              </article>
              <article>
                <Code2 size={25} />
                <h3>Build first</h3>
                <p>I learn best when knowledge becomes something tangible: code, a product, a prototype or an experiment.</p>
              </article>
              <article>
                <BrainCircuit size={25} />
                <h3>Think bigger</h3>
                <p>I’m interested in technology that solves real problems and can create useful change at scale.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="education" className="section container">
          <div className="section-label">07 / Education</div>
          <div className="education-card">
            <div className="edu-icon"><GraduationCap size={30} /></div>
            <div>
              <span className="card-kicker">2024 — PRESENT</span>
              <h2>Nnamdi Azikiwe University (UNIZIK)</h2>
              <p>Computer Science</p>
            </div>
            <div className="edu-score">
              <span>JAMB</span>
              <strong>298</strong>
            </div>
          </div>
          <div className="school-note">
            <BriefcaseBusiness size={18} />
            <span>Earlier education: Coriander Nursery & Primary School → Upright → Logem → Optima</span>
          </div>
        </section>

        <section id="announcements" className="section announcements-section">
          <div className="container">
            <div className="section-label">08 / Updates</div>
            <div className="section-heading-row">
              <div>
                <h2>Announcements.</h2>
                <p className="announcement-intro">Updates, milestones and things I’m currently working on.</p>
              </div>
              <span className="announcement-note"><Megaphone size={17} /> Updates from Emeh</span>
            </div>
            {announcements.length > 0 ? (
              <div className="announcement-list">
                {announcements.map((item) => (
                  <article className="announcement-card" key={item.id}>
                    <span className="announcement-date">{item.date}</span>
                    <h3>{item.title}</h3>
                    <p>{item.message}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="announcement-empty">
                <Megaphone size={23} />
                <div><strong>No announcements at the moment.</strong><p>Check back here for my latest updates.</p></div>
              </div>
            )}
          </div>
        </section>

        <section id="elibrary" className="elibrary-section">
          <div className="container elibrary-inner">
            <div className="elibrary-mark">e.</div>
            <div className="elibrary-copy">
              <span className="founder-label">FOUNDER &amp; CEO</span>
              <h2>Building Elibrary.</h2>
              <p>I’m the Founder and CEO of Elibrary, a digital library built to make reading, discovering and accessing knowledge easier.</p>
              <a href="https://myelibrary.org" target="_blank" rel="noreferrer" className="elibrary-link">Explore Elibrary <ExternalLink size={16} /></a>
            </div>
            <div className="elibrary-url">myelibrary.org</div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-inner">
            <div className="section-label light">09 / Get in touch</div>
            <h2>Let’s connect.</h2>
            <p>For conversations, collaborations or opportunities, reach out through email or WhatsApp, or find me on social media.</p>
            <div className="contact-methods">
              <a className="contact-method" href="mailto:emehsolomonchiweike@gmail.com"><GmailIcon size={25} /><span><small>Email me</small><strong>emehsolomonchiweike@gmail.com</strong></span><ArrowUpRight size={17} /></a>
              <a className="contact-method whatsapp-method" href="https://wa.me/2347067390538" target="_blank" rel="noreferrer"><WhatsAppIcon size={25} /><span><small>Chat on WhatsApp</small><strong>+234 706 739 0538</strong></span><ArrowUpRight size={17} /></a>
            </div>
            <h3 className="social-heading">Find me on social media</h3>
            <div className="social-grid">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="social-card">
                  <Icon size={19} />
                  <span>{label}</span>
                  <ArrowUpRight size={16} />
                </a>
              ))}
              <a href="https://www.tiktok.com/@emehsolomonchiweike" target="_blank" rel="noreferrer" className="social-card">
                <span className="tiktok-mark">♪</span>
                <span>TikTok</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Emeh Solomon Chiweike</span>
          <span>Built with curiosity & code.</span>
        </div>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);