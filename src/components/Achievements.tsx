import { Trophy, Code, Users, BookOpen } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: '3rd Place in Coding Competition',
    description: 'Secured third place in a college-level coding competition conducted by the SVECW CSE department among 176 participants.',
  },
  {
    icon: Users,
    title: 'IDE Boot Camp Phase 2',
    description: 'Successfully participated in a 5-day IDE Boot Camp Phase 2 at GITAM, organized by AICTE and the Ministry of Education\'s Innovation Cell.',
  },
  {
    icon: BookOpen,
    title: 'Machine Learning Workshop',
    description: 'Completed a hands-on Machine Learning workshop covering supervised learning, model training, and model evaluation techniques.',
  },
  {
    icon: Code,
    title: 'TechSprint Hackathon',
    description: 'Participated in TechSprint, a hackathon organized by Google Developer Group and Hack2Skill, focusing on building real-world solutions through rapid prototyping.',
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="section-padding bg-secondary/30">
      <div className="section-container">
        <h2 className="section-title">Achievements & Activities</h2>
        
        <div className="grid sm:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div 
                key={index} 
                className="card-hover group p-6 flex items-start gap-5"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {achievement.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
