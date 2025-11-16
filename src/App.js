import React, { useState } from 'react';
import './App.css';

function Header() {
  return (
    <header className="header">
      <h1>Teja Kumar Reddy Nareddy</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="card">
      <h2>About Me</h2>
      <p>
        <strong>O B J E C T I V E:</strong> Dedicated and self-motivated individual with a strong foundation in Python and JavaScript, a keen interest in AI technologies (<strong>LLMs, Agentic AI</strong>), and practical experience in web application development.<br /><br />
        Aspires to contribute as a Software Engineer Intern, assisting in the development and testing of innovative software solutions.<br /><br />
        <strong>Currently undertaking a Full Stack Web Development internship</strong> and highly interested in full stack web development with GEN AI integration.
      </p>
    </section>
  );
}

function SkillsList() {
  const skills = [
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "ReactJS",
    "AI & ML (LLMs, Agentic AI)",
    "Web Application Development",
    "Gen AI integration",
  ];
  return (
    <section id="skills" className="card">
      <h2>Skills</h2>
      <ul>
        {skills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', message: '' });
  const [error, setError] = useState('');
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.message) {
      setError('Please fill all fields!');
      return;
    }
    setError('');
    alert('Form submitted!');
    setForm({ name: '', message: '' });
  }
  return (
    <section id="contact" className="card">
      <h2>Contact</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          name="name"
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
        />
        <textarea
          name="message"
          placeholder="Your message"
          value={form.message}
          onChange={handleChange}
        ></textarea>
        <button type="submit">Send</button>
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  );
}

function App() {
  return (
    <div className="container">
      <Header />
      <About />
      <SkillsList />
      <ContactForm />
    </div>
  );
}

export default App;
