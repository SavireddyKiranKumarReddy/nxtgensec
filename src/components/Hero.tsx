import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Lock, Code, Terminal } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Hero Badge */}
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-primary/30 rounded-full px-6 py-2 mb-8 animate-float">
            <Terminal className="w-4 h-4 text-primary-glow" />
            <span className="text-sm font-mono text-primary-glow">Next Generation Cybersecurity</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Master
            <span className="hero-text block animate-matrix-glow">Cybersecurity</span>
            Skills
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Learn from industry experts and secure your future with our comprehensive 
            cybersecurity training programs. From ethical hacking to VAPT, master the 
            skills that matter.
          </p>

          {/* AI-Powered Learning Notice */}
          <div className="bg-card/50 backdrop-blur-sm border border-primary/30 rounded-lg p-6 mb-10 max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Terminal className="w-5 h-5 text-primary-glow" />
              <span className="text-lg font-semibold text-primary-glow">AI-Powered Learning</span>
            </div>
            <p className="text-center text-muted-foreground">
              Our complete course curriculum is designed to learn with the help of AI. As AI is booming, 
              we don't fight against it – we work with AI closely to make our learning fast, efficient, 
              effective, and secure.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="cyber-button text-lg px-8 py-6 text-primary-foreground group"
            >
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6"
            >
              View Courses
            </Button>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-16">
            <div className="text-center bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-8">
              <div className="text-2xl md:text-3xl font-bold text-primary-glow mb-4 terminal-text">
                Our Vision
              </div>
              <div className="text-muted-foreground leading-relaxed">
                To be the leading platform in cybersecurity education, empowering the next generation 
                of security professionals with cutting-edge skills and AI-enhanced learning experiences.
              </div>
            </div>
            <div className="text-center bg-card/30 backdrop-blur-sm border border-terminal-cyan/20 rounded-lg p-8">
              <div className="text-2xl md:text-3xl font-bold text-terminal-cyan mb-4 terminal-text">
                Our Mission
              </div>
              <div className="text-muted-foreground leading-relaxed">
                To provide comprehensive, practical cybersecurity training that bridges the gap between 
                theoretical knowledge and real-world application, making security accessible to all.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-terminal-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
    </section>
  );
};

export default Hero;