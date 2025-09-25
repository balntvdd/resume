import React from "react";
import "./App.css";

// --- Sidebar Components ---
function ProfilePicture() {
  return (
    <div className="avatar-container">
      <img src="profile.jpg" alt="Profile" className="profile-image" />
    </div>
  );
}

function DeveloperName() {
  return (
    <div className="full-name-block">
      <div className="name-part-one">Baltazar</div>
      <div className="name-part-two">Natividad</div>
    </div>
  );
}

function ContactDetails() {
  return (
    <div className="sidebar-section info-block">
      <div className="contact-heading">
        <h3 className="section-title">Contact</h3>
      </div>
      <div className="info-item">
        <div className="info-label">Address</div>
        <div className="info-value">San Luis Pampanga</div>
      </div>
      <div className="info-item">
        <div className="info-label">Phone</div>
        <div className="info-value">+639673641124</div>
      </div>
      <div className="info-item">
        <div className="info-label">E-mail</div>
        <div className="info-value">bonatividadjr@gmail.com</div>
      </div>
    </div>
  );
}

function TechSkills() {
  return (
    <div className="sidebar-section skills-list-block">
      <div className="skills-heading-container">
        <h3 className="section-title">Skills</h3>
      </div>
      <ul className="dev-skills-list">
        <li>Certified IT Database Specialist</li>
        <li>Skilled in creating responsive, mobile-first websites with HTML, CSS, JavaScript, and React.</li>
        <li>Capable of building secure and scalable back-end systems using Node.js, PHP, and MySQL.</li>
        <li>Recognized for strong problem-solving, creativity, and collaboration in every project.</li>
        <li>Skilled at ensuring cross-browser and cross-device compatibility for seamless accessibility.</li>
      </ul>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="main-sidebar">
      <ProfilePicture />
      <DeveloperName />
      <ContactDetails />
      <TechSkills />
    </aside>
  );
}

// --- Main Content Components ---
function AboutMe() {
  return (
    <section className="about-section">
      <p className="about-text">
       Creative Web Developer with experience in building responsive,
       user-friendly websites and web apps. Skilled in HTML, CSS, JavaScript,
       React, Node.js, PHP, and MySQL. Proficient in API integration, performance optimization, 
       and cross-browser compatibility. Strong problem-solver, team player, and focused on delivering clean, 
       efficient, and user-centered digital solutions. Always driven to turn ideas into impactful online experiences that inspire and engage users.
      </p>
    </section>
  );
}

function AcademicEntry({ degree, school, date }) {
  return (
    <div className="academic-entry">
      <div className="academic-left-col" />
      <div className="academic-right-col">
        <div className="academic-degree">{degree}</div>
        <div className="academic-school">{school}</div>
        <div className="academic-date">{date}</div>
      </div>
    </div>
  );
}

function AcademicSection() {
  return (
    <section className="content-section">
      <h2 className="content-heading">Education</h2>
      <div className="academic-details-container">
        <AcademicEntry
          degree="Bachelor of Science: Information Technology"
          school="University of the Assumption – Unisite Subd., Del Pilar, City of San Fernando, Pampanga , Philippines"
        />
        <AcademicEntry
          degree="Senior High School – STEM Strand"
          school="San Luis National High School - Sto. Tomas, San Luis, Pampanga, Philippines"
        />
      </div>
    </section>
  );
}

function WorkEntry({ fromTo, title, company, bullets }) {
  return (
    <div className="work-entry">
      <div className="work-period">{fromTo}</div>
      <div className="work-details">
        <div className="work-title">{title}</div>
        <div className="work-company">{company}</div>
        <ul className="work-responsibilities">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function WorkExperience() {
  return (
    <section className="content-section">
      <h2 className="content-heading">Experience</h2>
      <WorkEntry
        fromTo="2029 - Present"
        title="Web Developer"
        company="House of I.T, Clark Freeport, Mabalacat 2023, Pampanga, Philippines"
        bullets={[
          "Promoted from Associate to Web Developer, leading projects and ensuring high-quality deliverables.",
          "Designed and developed responsive, scalable websites and applications using HTML, CSS, JavaScript, and React.",
          "Built and maintained backend services with Node.js, PHP, and MySQL for seamless integration.",
          "Optimized website performance, SEO, and accessibility to improve user experience and visibility.",
          "Collaborated closely with clients and internal teams to deliver customized digital solutions.",
        ]}
      />
      <WorkEntry
        fromTo="2027 - 2029"
title="Associate Web Developer"
company="House of I.T, Clark Freeport, Mabalacat 2023, Pampanga, Philippines"
bullets={[
  "Collaborated with the development team to build and maintain responsive company websites and client web applications.",
  "Translated UI/UX wireframes into clean, functional, and mobile-friendly interfaces using HTML, CSS, JavaScript, and React.",
  "Assisted in backend development and database management tasks with PHP and MySQL, ensuring secure and efficient systems.",
]}
      />
      <WorkEntry
        fromTo="2026 - 2027"
        title="On the Job Training"
        company="Staff Domain Inc, Clark, Pampanga, Philippines"
        bullets={[
          "Assisted in building and maintaining responsive websites using HTML, CSS, JavaScript, and React.",
          "Supported the back-end team in developing and testing systems with Node.js, PHP, and MySQL.",
          "Performed API integration, debugging, and cross-browser testing to ensure smooth functionality",
        ]}
      />
    </section>
  );
}

function MainContent() {
  return (
    <main className="main-content-area">
      <AboutMe />
      <AcademicSection />
      <WorkExperience />
    </main>
  );
}

function App() {
  return (
    <div className="portfolio-layout">
      <Sidebar />
      <MainContent />
    </div>
  );
}

export default App;