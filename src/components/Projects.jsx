import './Projects.css'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, product catalog, shopping cart, and payment integration.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛍️',
      link: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates. Built with React, Firebase, and Firestore. Features include drag-and-drop, team collaboration, and notifications.',
      tags: ['React', 'Firebase', 'Tailwind CSS'],
      image: '✅',
      link: '#'
    },
    {
      id: 3,
      title: 'AI Chat Bot',
      description: 'An intelligent chatbot application powered by machine learning. Features natural language processing, multi-language support, and seamless integration with web platforms.',
      tags: ['Python', 'TensorFlow', 'React', 'Node.js'],
      image: '🤖',
      link: '#'
    },
    {
      id: 4,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media metrics. Displays real-time data visualization with charts and graphs. Built with React, D3.js, and Express backend.',
      tags: ['React', 'D3.js', 'Express', 'PostgreSQL'],
      image: '📊',
      link: '#'
    },
    {
      id: 5,
      title: 'Weather Application',
      description: 'Real-time weather application with location-based forecasts. Features include hourly updates, weather alerts, and interactive maps using external APIs.',
      tags: ['React', 'API Integration', 'CSS3'],
      image: '🌤️',
      link: '#'
    },
    {
      id: 6,
      title: 'Code Editor Online',
      description: 'Browser-based code editor supporting multiple languages. Features syntax highlighting, real-time compilation, and code sharing functionality.',
      tags: ['React', 'Monaco Editor', 'Node.js'],
      image: '💻',
      link: '#'
    }
  ]

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <span className="project-emoji">{project.image}</span>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
                <a href={project.link} className="project-link">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
