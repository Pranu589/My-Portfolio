import { useEffect, useRef } from 'react';
import { ExternalLink, Utensils, Leaf, MapPin, Github } from 'lucide-react';

const projects = [
  {
    title: 'VishnuFoodBites',
    icon: Utensils,
    description: 'Campus food ordering platform with real-time order tracking and admin pricing control.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/Pranu589/VishnuFoodBites',
  },
  {
    title: 'Annadata Mitra',
    icon: Leaf,
    description: 'Crop yield prediction system using historical agricultural data and weather inputs. Features an interactive interface designed for farmers.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-Learn', 'Streamlit'],
    github: 'https://github.com/Pranu589/AnnadataMitra',
  },
  {
    title: 'Ping & Pick',
    icon: MapPin,
    description: 'Real-time medicine availability platform with location-based pharmacy discovery, smart reservations, and emergency handling.',
    technologies: ['React', 'Firebase', 'Google Maps API'],
    github: 'https://github.com/Pranu589',
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.project-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section-padding" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title scroll-reveal">Projects</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div 
                key={index} 
                className="project-card group opacity-0 translate-y-8"
                style={{ 
                  animationDelay: `${index * 150}ms`,
                  animation: 'none'
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                    <Icon size={24} />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground font-medium transition-all duration-200 hover:bg-primary/10 hover:text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-github inline-flex items-center gap-2 mt-auto relative z-10"
                >
                  <Github size={18} />
                  View on GitHub
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
