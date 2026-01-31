import { Mail, Phone, MapPin, Github, Linkedin, Code2 } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="max-w-6xl">
          <p className="text-muted-foreground mb-8 text-lg">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          
          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            <a 
              href="mailto:spranathi.589@gmail.com"
              className="card-base flex items-center gap-4 group"
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium text-foreground">spranathi.589@gmail.com</p>
              </div>
            </a>
            
            <a 
              href="tel:+917569783435"
              className="card-base flex items-center gap-4 group"
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium text-foreground">+91 7569783435</p>
              </div>
            </a>
            
            <div className="card-base flex items-center gap-4 group">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">Rajahmundry, India</p>
              </div>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center justify-center gap-4">
            <a 
              href="https://github.com/Pranu589" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a 
              href="https://www.linkedin.com/in/pranathi-samudanapalepu-0b70a1292" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href="https://leetcode.com/Pranu589" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LeetCode"
            >
              <Code2 size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
