import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Moon, Sun, Code, Database, Server, Briefcase, Award, Send } from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const techStack = [
    { name: 'React', color: 'from-cyan-400 to-blue-500' },
    { name: 'Python', color: 'from-blue-400 to-yellow-500' },
    { name: 'DevOps', color: 'from-purple-400 to-pink-500' },
    { name: 'SQL', color: 'from-orange-400 to-red-500' },
    { name: 'Docker', color: 'from-blue-500 to-cyan-400' },
    { name: 'AWS', color: 'from-yellow-400 to-orange-500' }
  ];

  const skills = {
    Languages: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL', 'HTML/CSS'],
    Frameworks: ['React', 'JakartaEE', 'Node.js', 'Express'],
    DevOps: ['Kubernetes', 'GitHub Actions'],
    Databases: ['PostgreSQL', 'MongoDB', 'MySQL'],
    Tools: ['Git', 'VS Code', 'Postman', 'Linux']
  };

  const projects = [
    {
      title: 'MediConnect',
      description: 'MediConnect is an AI-powered healthcare management platform that offers intelligent symptom screening, appointment booking and management, inventory tracking, real-time analytics, and personalized health tips to enhance patient care and streamline clinic operations.',
      tech: ['HTML5', 'TailWindCSS', 'JavaScript', 'Node.js', 'PostgreSQL', 'Express.js'],
      github: '#',
      live: '#'
    },
    {
      title: 'Student Registration System',
      description: 'A simple Jakarta EE Student Registration System that allows users to register students, validate inputs, and display the registered list dynamically using JSF and AJAX.',
      tech: ['JPA', 'JSF', 'AJAX', 'Java', 'MySQL'],
      github: '#',
      live: '#'
    },
    {
      title: 'LearnTrack',
      description: 'LearnTrack is a smart learning platform that tracks your progress across multiple skills and courses, provides personalized insights based on your performance, and helps you set achievable learning goals. It includes features like real-time progress dashboards, performance analytics, goal tracking, and adaptive recommendations to optimize your learning journey. Designed for learners who want to stay motivated and measure their growth, LearnTrack combines intuitive visuals with actionable insights to make skill development efficient and engaging.',
      tech: ['React', 'D3.js', 'Node.js', 'Express.js', 'PostgreSQL'],
      github: 'https://github.com/blessing-04/Learntrack',
      live: 'https://learntrack-nxw1.onrender.com/landing.html'
    },
    {
      title: 'AgrShield',
      description: 'AgriShield is an advanced agricultural management platform that helps farmers monitor crops, track market trends, and optimize sales. It provides real-time data on crop health, demand, and pricing, while offering insights for planting, harvesting, and inventory management. Designed to support data-driven decision-making, AgriShield combines analytics, forecasting, and reporting tools to help farmers maximize yield, reduce losses, and stay competitive in the marketplace.',
      tech: ['Python', 'FastAPI', 'MongoDB', 'React.js',],
      github: '#',
      live: '#'
    }
  ];

  const experience = [
    {
      role: 'Freelance Software Engineer',
      company: 'KhumTech',
      period: '2024 - Present',
      achievements: [
        'Developed full-stack web applications integrating React frontends with Express and Supabase backends to fetch, transform, and display real-time data.',
        'Engineered secure RESTful APIs and implemented input validation and JWT authentication to safeguard sensitive user data.',
        '•	Administered relational databases (PostgreSQL, MySQL), managing schema design, indexing, and query optimization'
      ]
    }
  ];

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    
    setFormStatus('sending');
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(''), 3000);
    }, 1500);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`${darkMode ? 'bg-slate-900 text-gray-100' : 'bg-gray-50 text-gray-900'} min-h-screen transition-colors duration-300`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 ${darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-gray-200'} backdrop-blur-sm border-b transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Code className="text-cyan-400" size={24} />
              <span className="font-bold text-xl">DevPortfolio</span>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`px-4 py-2 rounded-lg capitalize transition-all duration-200 ${
                    activeSection === section
                      ? 'bg-cyan-400/10 text-cyan-400'
                      : darkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-gray-200 hover:bg-gray-300'} transition-colors`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center animate-fade-in">
            <div className="mb-6">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center mb-6 animate-pulse-slow">
                <Code size={64} className="text-white" />
              </div>
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Sibekezelo Khumalo
            </h1>
            <p className="text-2xl sm:text-3xl mb-6 text-cyan-400">Software Engineer</p>
            <p className={`text-lg mb-8 max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Building secure, scalable web applications with modern technologies.
              Passionate about clean code, DevOps practices, and innovative solutions.
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {techStack.map(tech => (
                <span
                  key={tech.name}
                  className={`px-4 py-2 rounded-full bg-gradient-to-r ${tech.color} text-white font-medium text-sm shadow-lg hover:scale-105 transition-transform cursor-default`}
                >
                  {tech.name}
                </span>
              ))}
            </div>

            <div className="flex justify-center space-x-4">
              <a href="www.github.com/blessing-04" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors">
                <Github size={24} />
              </a>
              <a href="www.linkedin.com/in/sibekezelo-khumalo-4469b8346| " className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#contact" className="p-3 bg-cyan-500 hover:bg-cyan-600 rounded-full transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-slate-800/50' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
          <div className={`p-8 rounded-2xl ${darkMode ? 'bg-slate-900' : 'bg-gray-50'} shadow-xl`}>
            <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              I'm a passionate Software Engineer with a strong focus on building secure, scalable web applications that solve real-world problems. With expertise spanning full-stack development, DevOps practices, and cloud infrastructure, I thrive on turning complex challenges into elegant solutions.
            </p>
            <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              My experience in fintech has honed my ability to develop high-performance systems that handle critical transactions with reliability and precision. I'm particularly interested in payment systems, security architecture, and building tools that empower developers.
            </p>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects. I believe in continuous learning and staying at the forefront of technological innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} border shadow-lg hover:shadow-xl transition-shadow`}
              >
                <div className="flex items-center mb-4">
                  {category === 'Languages' && <Code className="text-cyan-400 mr-2" />}
                  {category === 'Frameworks' && <Server className="text-blue-400 mr-2" />}
                  {category === 'DevOps' && <Server className="text-purple-400 mr-2" />}
                  {category === 'Databases' && <Database className="text-green-400 mr-2" />}
                  {category === 'Tools' && <Briefcase className="text-orange-400 mr-2" />}
                  <h3 className="text-xl font-bold">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <span
                      key={skill}
                      className={`px-3 py-1 rounded-full text-sm ${
                        darkMode ? 'bg-slate-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-slate-800/50' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`group p-6 rounded-xl ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-gray-50 border-gray-200'} border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
              >
                <h3 className="text-2xl font-bold mb-3 text-cyan-400">{project.title}</h3>
                <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <Github size={20} />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.live}
                    className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <ExternalLink size={20} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Work Experience</h2>
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} border shadow-lg hover:shadow-xl transition-shadow`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-cyan-400">{exp.role}</h3>
                    <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {exp.company}
                    </p>
                  </div>
                  <span className={`px-4 py-1 rounded-full text-sm ${darkMode ? 'bg-slate-700' : 'bg-gray-100'} mt-2 md:mt-0`}>
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className={`flex items-start ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="text-cyan-400 mr-2">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-slate-800/50' : 'bg-white'}`}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Education & Certifications</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-gray-50 border-gray-200'} border shadow-lg`}>
              <Award className="text-cyan-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-2">Bachelor of Information and Communication Technology</h3>
              <p className={`mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                University of Mpumalanga
              </p>
              <p className={`${darkMode ? 'text-gray-500' : 'text-gray-500'}`}></p>
            </div>
            
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-gray-50 border-gray-200'} border shadow-lg`}>
              <Award className="text-blue-400 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-4">Professional Certifications</h3>
              <ul className="space-y-2">
                <li className={`flex items-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="text-cyan-400 mr-2">✓</span>
                  Data Science 101 
                </li>
                <li className={`flex items-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="text-cyan-400 mr-2">✓</span>
                  FNB Full Stack Development 
                </li>
                <li className={`flex items-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="text-cyan-400 mr-2">✓</span>
                  IBM Z Datathon 2025
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Get In Touch</h2>
          <p className={`text-center mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          
          <div className={`p-8 rounded-xl ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} border shadow-xl`}>
            <div className="mb-6">
              <label className="block mb-2 font-medium">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-slate-900 border-slate-700 focus:border-cyan-400' : 'bg-gray-50 border-gray-300 focus:border-blue-500'} border focus:outline-none transition-colors`}
                placeholder="John Doe"
              />
            </div>
            
            <div className="mb-6">
              <label className="block mb-2 font-medium">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-slate-900 border-slate-700 focus:border-cyan-400' : 'bg-gray-50 border-gray-300 focus:border-blue-500'} border focus:outline-none transition-colors`}
                placeholder="john@example.com"
              />
            </div>
            
            <div className="mb-6">
              <label className="block mb-2 font-medium">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="5"
                className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-slate-900 border-slate-700 focus:border-cyan-400' : 'bg-gray-50 border-gray-300 focus:border-blue-500'} border focus:outline-none transition-colors`}
                placeholder="Your message here..."
              />
            </div>
            
            <button
              onClick={handleSubmit}
              disabled={formStatus === 'sending'}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {formStatus === 'sending' ? (
                <span>Sending...</span>
              ) : (
                <>
                  <Send size={20} />
                  <span>Send Message</span>
                </>
              )}
            </button>
            
            {formStatus === 'success' && (
              <p className="mt-4 text-center text-green-400">Message sent successfully!</p>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 px-4 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} border-t`}>
        <div className="max-w-7xl mx-auto text-center">
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            © 2024 Sibekezelo Khumalo. Software Engineer
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;