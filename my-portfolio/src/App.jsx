// 




import { profileData, skills, projects } from "./data/portfolioData";
import "./App.css";

function App() {
  return (
    <div dir="rtl" className="portfolio-container">
      {/* القسم التعريفي (Hero) */}
      <header className="hero">
        <h1>{profileData.name} ({profileData.englishName})</h1>
        <h2>{profileData.title}</h2>
        <p className="bio">{profileData.bio}</p>
        <div className="social-links">
          <a href={`mailto:${profileData.email}`}>تواصل عبر الإيميل</a>
          <a href={profileData.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profileData.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </header>

      {/* قسم المهارات */}
      <section className="skills-section">
        <h3>المهارات</h3>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <span key={index} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* قسم المشاريع */}
      <section className="projects-section">
        <h3>المشاريع</h3>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
              )}
              {project.video && (
                <video controls className="project-video">
                  <source src={project.video} type="video/mp4" />
                  المتصفح لا يدعم تشغيل الفيديو.
                </video>
              )}
              <h4>{project.title}</h4>
              <p className="project-role">{project.role}</p>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              {project.link && project.link !== "#" && (
                <a href={project.link} target="_blank" rel="noreferrer">
                  عرض المشروع
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
