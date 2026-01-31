import { Briefcase, Github, ExternalLink } from 'lucide-react';

const experiences = [
  {
    title: 'Java Programming Intern',
    company: 'Infosys SpringBoard 6.0 (Virtual)',
    period: 'Oct 2025 – Dec 2025',
    points: [
      'Built a sustainability-focused e-commerce platform (EcoBazaarX)',
      'Implemented role-based dashboards for customers, sellers, and admins',
      'Features included order tracking, analytics, AI assistance, and eco-reward points',
      'Worked using Agile (Scrum) methodology',
    ],
    technologies: ['React', 'Java', 'Spring Boot', 'SQL'],
    projectLink: 'https://github.com/EcoBazaarX-Batch-4',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div className="section-container">
        <h2 className="section-title scroll-reveal">Experience</h2>
        
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div key={index} className="card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary icon-pulse">
                  <Briefcase size={24} />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {exp.title}
                      </h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit">
                      {exp.period}
                    </span>
                  </div>
                  
                  <ul className="space-y-2 mb-4">
                    {exp.points.map((point, pointIndex) => (
                      <li 
                        key={pointIndex} 
                        className="text-muted-foreground flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    {exp.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {exp.projectLink && (
                    <a
                      href={exp.projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-github inline-flex items-center gap-2"
                    >
                      <Github size={18} />
                      View Project on GitHub
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
