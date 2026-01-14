import './Hero.css'
import profilePhoto from '../assets/sb.jpg'

export default function Hero() {
  const scrollToContact = () => {
    const el = document.getElementById('contact')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title fade-in">
          Hi, I'm <span className="highlight">Saswata</span>
        </h1>
        <p className="hero-subtitle fade-in">
          Full Stack Developer specializing in React
        </p>
        <p className="hero-description fade-in">
          I build modern, responsive web applications with a focus on clean UI, performance, and real-world usability.
          I enjoy turning ideas into reliable, scalable products.
        </p>
        <div className="hero-buttons fade-in">
          {/* <button className="btn btn-primary">View My Work</button> */}
          <button type="button" className="btn btn-secondary" onClick={scrollToContact}>
            Get In Touch
          </button>
        </div>
      </div>

      <div className="hero-visual">
        <img
          src={profilePhoto}
          alt="Saswata profile photo"
          className="profile-photo fade-in"
        />
      </div>
    </section>
  )
}
