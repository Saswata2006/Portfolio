import './About.css'

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              I’m a Full Stack Developer focused on building modern, 
              responsive web applications using React and JavaScript. I enjoy working across the stack, 
              from crafting clean user interfaces to implementing reliable backend logic.
            </p>
            <p>
              Outside of coding, I spend time exploring new technologies and improving my understanding
              of how real-world applications are designed and scaled. I value writing clean,
              readable code and learning through building.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat">
              <div className="stat-number">Junior</div>
              <div className="stat-label">Level</div>
            </div>
            <div className="stat">
              <div className="stat-number">10+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat">
              <div className="stat-number">100+</div>
              <div className="stat-label">Github Commits</div>
            </div>
            <div className="stat">
              <div className="stat-number">20+</div>
              <div className="stat-label">UI Components Built</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
