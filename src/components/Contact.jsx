import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // const handleSubmit = (e) => {
  //   e.preventDefault()
  //   // Here you would typically send the form data to a server
  //   console.log('Form submitted:', formData)
  //   setSubmitted(true)
  //   setTimeout(() => {
  //     setSubmitted(false)
  //     setFormData({ name: '', email: '', message: '' })
  //   }, 3000)
  // }

  const handleSubmit = (e) => {
  e.preventDefault()
  setLoading(true)

  emailjs
    .send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 3000)
    })
    .catch((error) => {
      console.error('EmailJS Error:', error)
      alert('Failed to send message. Try again.')
    })
    .finally(() => {
      setLoading(false)
    })
}

  const contacts = [
    {label: 'Email', value: 'saswatabhuin72729282@gmail.com', link: 'mailto:saswatabhuin72729282@gmail.com' },
    {label: 'LinkedIn', value: 'linkedin.com/in/Saswataduity-Bhuin', link: 'https://www.linkedin.com/in/saswataduity-bhuin-1b0ab8323/' },
    {label: 'GitHub', value: 'github.com/Saswata2006', link: 'https://github.com/Saswata2006' }
  ]

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-content">
          <div className="contact-info">
            <p className="contact-intro">
              Have a project in mind or want to connect? Feel free to reach out.
              I’m always open to discussing ideas, opportunities, and collaborations.
            </p>

            <div className="contact-methods">
              {contacts.map((contact, idx) => (
                <a
                  key={idx}
                  href={contact.link}
                  className="contact-method"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {/* <span className="contact-icon">{contact.icon}</span> */}
                  <div className="contact-details">
                    <div className="contact-label">{contact.label}</div>
                    <div className="contact-value">{contact.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Your message here..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {submitted ? '✓ Message Sent!' : 'Let’s Talk'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
