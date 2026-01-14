import './About.css'

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate Full Stack Developer with a keen interest in building 
              modern web applications. With expertise in React, JavaScript, and various 
              backend technologies, I love transforming ideas into elegant solutions.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing 
              to open source, or helping others learn to code. I believe in continuous learning 
              and staying updated with the latest industry trends.
            </p>
            <p>
              My goal is to create web experiences that are not only visually appealing 
              but also highly functional and user-friendly.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat">
              <div className="stat-number">30+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat">
              <div className="stat-number">15+</div>
              <div className="stat-label">Technologies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
