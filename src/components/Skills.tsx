import { useEffect, useRef } from 'react';

const skillCategories = [
  {
    title: 'Programming',
    skills: ['Java', 'Python', 'SQL'],
  },
  {
    title: 'Core CS & Technologies',
    skills: ['Data Structures', 'Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Computer Networks', 'Machine Learning'],
  },
  {
    title: 'Tools',
    skills: ['GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab'],
  },
  {
    title: 'Soft Skills',
    skills: ['Problem Solving', 'Adaptability', 'Initiative', 'Time Management'],
  },
];

const Skills = () => {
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

    const cards = sectionRef.current?.querySelectorAll('.skill-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section-padding" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title scroll-reveal">Skills</h2>
        
        <div className="grid gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="skill-card card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex} 
                    className="skill-tag"
                    style={{ animationDelay: `${(index * 100) + (skillIndex * 50)}ms` }}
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
  );
};

export default Skills;
