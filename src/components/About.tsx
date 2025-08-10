import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Target, Award, Users, Zap, Globe } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: 'Expert-Led Training',
      description: 'Learn from certified cybersecurity professionals with 15+ years of industry experience.',
      color: 'text-primary-glow'
    },
    {
      icon: Target,
      title: 'Hands-On Labs',
      description: 'Practice in real-world simulation environments with actual attack vectors and defenses.',
      color: 'text-terminal-cyan'
    },
    {
      icon: Award,
      title: 'Industry Certifications',
      description: 'Prepare for top certifications like CEH, CISSP, OSCP, and more with our comprehensive curriculum.',
      color: 'text-primary'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Join a thriving community of cybersecurity professionals and learners for networking and support.',
      color: 'text-warning'
    },
    {
      icon: Zap,
      title: 'Fast-Track Learning',
      description: 'Accelerated learning paths designed to get you job-ready in the shortest time possible.',
      color: 'text-danger'
    },
    {
      icon: Globe,
      title: 'Global Recognition',
      description: 'Our certificates are recognized worldwide by leading cybersecurity organizations and employers.',
      color: 'text-terminal-green'
    }
  ];

  const stats = [
    { label: 'Students Graduated', value: '2,500+', icon: Users },
    { label: 'Success Rate', value: '98%', icon: Award },
    { label: 'Industry Partners', value: '50+', icon: Globe },
    { label: 'Years of Experience', value: '15+', icon: Shield }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="hero-text">NXTGENSEC</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We are a leading cybersecurity training institute dedicated to building the next generation 
            of security professionals. Our mission is to bridge the cybersecurity skills gap by providing 
            comprehensive, hands-on training that prepares students for real-world challenges.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
                  <IconComponent className="w-8 h-8 text-primary-glow" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary-glow mb-2 terminal-text">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="course-card group">
                <CardContent className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 bg-card border border-border rounded-lg mb-4 ${feature.color}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-glow transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-card to-muted/50 rounded-2xl p-8 md:p-12 text-center border border-border">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 hero-text">
            Our Mission
          </h3>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-8 leading-relaxed">
            "To empower individuals and organizations with cutting-edge cybersecurity knowledge and skills, 
            creating a safer digital world through education, innovation, and ethical practices. We believe 
            that cybersecurity is not just about protecting systems, but about protecting people and their 
            digital lives."
          </p>
          <Button size="lg" className="cyber-button text-primary-foreground">
            Join Our Mission
          </Button>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-terminal-cyan/5 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default About;