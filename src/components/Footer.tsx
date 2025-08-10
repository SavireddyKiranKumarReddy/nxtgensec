import { Shield, Mail, Phone, MapPin, Twitter, Linkedin, Github, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Instructors', href: '#instructors' },
    { name: 'Careers', href: '#careers' },
  ];

  const courses = [
    { name: 'Ethical Hacking', href: '#' },
    { name: 'Computer Networks', href: '#' },
    { name: 'Linux Fundamentals', href: '#' },
    { name: 'Bug Bounty', href: '#' },
    { name: 'VAPT', href: '#' },
    { name: 'Operating Systems', href: '#' },
  ];

  const socialLinks = [
    { icon: Twitter, href: 'https://x.com/NxtgenSec', label: 'Twitter' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/nxtgen-sec-7a267b374/', label: 'LinkedIn' },
    { icon: Github, href: 'https://medium.com/@demonxtgensec', label: 'Medium' },
    { icon: Youtube, href: 'https://www.youtube.com/@NxtGenSec', label: 'YouTube' },
  ];

  return (
    <footer className="bg-background border-t border-border relative overflow-hidden">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Shield className="w-8 h-8 text-primary-glow animate-matrix-glow" />
              <span className="text-2xl font-bold font-mono terminal-text hero-text">
                NXTGENSEC
              </span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Building the next generation of cybersecurity professionals through 
              comprehensive training and hands-on experience.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary-glow hover:border-primary transition-colors glow"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary-glow transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Popular Courses</h3>
            <ul className="space-y-3">
              {courses.map((course, index) => (
                <li key={index}>
                  <a
                    href={course.href}
                    className="text-muted-foreground hover:text-primary-glow transition-colors duration-300"
                  >
                    {course.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-glow" />
                <span className="text-muted-foreground">demonxtgensec@gmail.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-glow" />
                <span className="text-muted-foreground">+91 7672010211</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4 hero-text">Stay Updated</h3>
            <p className="text-muted-foreground mb-6">
              Get the latest cybersecurity insights, course updates, and industry news.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="cyber-button text-primary-foreground">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-card/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-muted-foreground text-sm">
              © 2025 NXTGENSEC. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-muted-foreground hover:text-primary-glow text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary-glow text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary-glow text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-terminal-cyan/5 rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};

export default Footer;