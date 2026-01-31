import { GraduationCap } from 'lucide-react';

const education = [
  {
    degree: 'B.Tech in Computer Science',
    institution: 'Shri Vishnu Engineering College for Women',
    period: '2023 – 2027 (Expected)',
    score: 'CGPA: 9.0 / 10',
  },
  {
    degree: 'Intermediate',
    institution: 'Tirumala Junior College',
    period: '2021 – 2023',
    score: 'Percentage: 95.8%',
  },
  {
    degree: 'SSC (10th)',
    institution: 'Sri Chaitanya EM School',
    period: '2020 – 2021',
    score: 'Marks: 600',
  },
];

const Education = () => {
  return (
    <section id="education" className="section-padding bg-secondary/30">
      <div className="section-container">
        <h2 className="section-title">Education</h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="relative flex gap-6">
                {/* Timeline dot */}
                <div className="hidden md:flex shrink-0 w-12 h-12 rounded-full bg-primary/10 items-center justify-center z-10">
                  <GraduationCap className="text-primary" size={20} />
                </div>
                
                <div className="card-base flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit">
                      {edu.period}
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground mb-2">{edu.institution}</p>
                  <p className="text-primary font-semibold">{edu.score}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
