import { Github, Linkedin, FileText, Code2 } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Subtle background gradient */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{ background: 'var(--gradient-subtle)' }}
      />
      
      {/* Decorative circles */}
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      
      <div className="section-container text-center relative z-10">
        <p className="text-primary font-medium mb-4 fade-in">Hello, I'm</p>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 fade-in stagger-1 tracking-tight">
          PRANATHI
          <br />
          <span className="text-primary">SAMUDANAPALEPU</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-6 fade-in stagger-2">
          Computer Science Undergraduate | Aspiring Software Engineer
        </p>
        
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 fade-in stagger-3">
          "Building practical, scalable, and impact-driven software solutions."
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4 fade-in stagger-4">
          <a 
            href="https://drive.google.com/file/d/1hSeHGcf5Sx-L8xUVToCLdZHY_36mulq2/view?usp=sharing" 
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FileText size={20} />
            View Resume
          </a>
          
          <a 
            href="https://github.com/Pranu589" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Github size={20} />
            GitHub
          </a>
          
          <a 
            href="https://www.linkedin.com/in/pranathi-samudanapalepu-0b70a1292" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
          
          <a 
            href="https://leetcode.com/u/pranathi589/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Code2 size={20} />
            LeetCode
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
