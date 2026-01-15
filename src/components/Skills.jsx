import './Skills.css'

export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [ 'HTML5', 'CSS3', 'React', 'JavaScript', 'TypeScript', 'Tailwind CSS']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express','MySQL', 'MongoDB', 'PostgreSQL', 'REST APIs']
    },
    {
      category: 'Tools & Others',
      skills: ['Git','Pyhon', 'Docker', 'Webpack', 'Vite', 'NPM', 'Firebase', ]
    }
  ]

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-tag">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
