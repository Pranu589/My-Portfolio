import { Award } from 'lucide-react';

const certifications = [
  {
    title: 'Java Programming – Infosys Springboard',
    description: 'Certified in Java Programming through Infosys Springboard, gaining strong fundamentals in object-oriented development.',
  },
  {
    title: 'Python Basic – HackerRank',
    description: 'Earned Python Basic Certification from HackerRank, demonstrating proficiency in core Python concepts.',
  },
  {
    title: 'Problem Solving – HackerRank',
    description: 'Achieved Problem Solving Certification from HackerRank, validating algorithmic and logical reasoning skills.',
  },
  {
    title: 'Postman API Fundamentals – Student Expert',
    description: 'Completed Postman API Fundamentals Student Expert certification with hands-on experience in API testing and workflows.',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">Certifications</h2>
        
        <div className="grid sm:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="card-hover group p-6 flex items-start gap-5"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Award size={28} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
