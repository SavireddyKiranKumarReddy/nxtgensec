import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Award, 
  Building, 
  Mail, 
  Github, 
  Linkedin,
  ExternalLink
} from 'lucide-react';

const Instructor = () => {
  const achievements = [
    {
      icon: Shield,
      title: 'Cybersecurity Expert',
      description: 'Extensive experience in security architecture and threat analysis',
      color: 'text-primary-glow'
    },
    {
      icon: Building,
      title: 'Industry Practitioner',
      description: 'Real-world experience in implementing security solutions',
      color: 'text-terminal-cyan'
    },
    {
      icon: Award,
      title: 'Certified Professional',
      description: 'Multiple industry certifications and credentials',
      color: 'text-warning'
    }
  ];

  return (
    <section id="instructor" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet Your <span className="hero-text">Instructor</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn from an industry expert with extensive real-world experience in cybersecurity 
            and a passion for emerging technologies.
          </p>
        </div>

        {/* Instructor Profile */}
        <div className="max-w-4xl mx-auto">
          <Card className="course-card">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Image & Basic Info */}
                <div className="text-center lg:text-left">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary to-terminal-cyan rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                    <span className="text-4xl font-bold text-background">KR</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">
                    Kiran Kumar Reddy Savireddy
                  </h3>
                  <p className="text-primary-glow font-mono mb-4">
                    Cybersecurity Expert & Lead Instructor
                  </p>
                  
                  {/* Contact Links */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                    <a
                      href="https://v0-kiran-portfolio-six.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-primary-glow hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm">Portfolio</span>
                    </a>
                    <a
                      href="https://github.com/SavireddyKiranKumarReddy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-primary-glow hover:text-primary transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span className="text-sm">GitHub</span>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/kiran-kumar-reddy-savireddy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-primary-glow hover:text-primary transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span className="text-sm">LinkedIn</span>
                    </a>
                    <a
                      href="mailto:kiransavireddy@gmail.com"
                      className="inline-flex items-center space-x-2 text-primary-glow hover:text-primary transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">Email</span>
                    </a>
                  </div>
                </div>

                {/* Bio & Description */}
                <div className="lg:col-span-2">
                  <div className="mb-6">
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      With extensive experience in cybersecurity and a passion for education, Kiran brings 
                      real-world expertise to the classroom. Specializing in network security, penetration 
                      testing, and secure system design, he has helped numerous organizations strengthen 
                      their security posture.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      As a professional cybersecurity trainer who is always thirsty to learn latest emerging 
                      tech updates related to Cybersecurity and Agentic AI, Kiran ensures that students 
                      receive cutting-edge knowledge that's relevant to today's threat landscape.
                    </p>
                  </div>

                  {/* Achievements Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {achievements.map((achievement, index) => {
                      const IconComponent = achievement.icon;
                      return (
                        <div 
                          key={index}
                          className="bg-card/30 border border-border rounded-lg p-4 text-center"
                        >
                          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-card border border-border mb-3 ${achievement.color}`}>
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <h4 className="font-semibold mb-2 text-foreground text-sm">
                            {achievement.title}
                          </h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {achievement.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Instructor;