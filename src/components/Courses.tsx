import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Network, 
  Monitor, 
  Terminal, 
  Shield, 
  Bug, 
  Search,
  Clock,
  Users,
  Star,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useState } from 'react';

const Courses = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedSkills, setExpandedSkills] = useState<{ [key: number]: boolean }>({});

  const toggleSkills = (courseId: number) => {
    setExpandedSkills(prev => ({
      ...prev,
      [courseId]: !prev[courseId]
    }));
  };

  const courses = [
    {
      id: 1,
      title: 'Computer Networks',
      description: 'Master network protocols, architecture, and security fundamentals essential for cybersecurity professionals.',
      icon: Network,
      duration: '8 weeks',
      students: '245',
      rating: '4.9',
      level: 'Beginner',
      skills: ['TCP/IP', 'Network Security', 'Packet Analysis', 'VPN'],
      additionalSkills: ['Routing Protocols', 'Network Troubleshooting', 'Firewalls', 'VLAN Configuration'],
      color: 'text-primary-glow'
    },
    {
      id: 2,
      title: 'Operating Systems',
      description: 'Deep dive into OS internals, security mechanisms, and system administration across Windows and Linux.',
      icon: Monitor,
      duration: '10 weeks',
      students: '189',
      rating: '4.8',
      level: 'Intermediate',
      skills: ['System Security', 'Process Management', 'Memory Management', 'File Systems'],
      additionalSkills: ['Kernel Security', 'Registry Analysis', 'Boot Process', 'System Hardening'],
      color: 'text-terminal-cyan'
    },
    {
      id: 3,
      title: 'Linux Fundamentals',
      description: 'Build strong foundation in Linux administration, command line mastery, and security configurations.',
      icon: Terminal,
      duration: '6 weeks',
      students: '312',
      rating: '4.9',
      level: 'Beginner',
      skills: ['Command Line', 'Shell Scripting', 'System Admin', 'Security'],
      additionalSkills: ['Package Management', 'Cron Jobs', 'Log Analysis', 'User Management'],
      color: 'text-primary'
    },
    {
      id: 4,
      title: 'Ethical Hacking Essentials',
      description: 'Learn penetration testing methodologies, vulnerability assessment, and responsible disclosure practices.',
      icon: Shield,
      duration: '12 weeks',
      students: '156',
      rating: '4.9',
      level: 'Advanced',
      skills: ['Penetration Testing', 'OWASP Top 10', 'Metasploit', 'Social Engineering'],
      additionalSkills: ['Advanced Exploitation', 'Post-Exploitation', 'Report Writing', 'Compliance'],
      color: 'text-warning'
    },
    {
      id: 5,
      title: 'Bug Bounty',
      description: 'Master the art of finding and reporting vulnerabilities in web applications and mobile apps.',
      icon: Bug,
      duration: '14 weeks',
      students: '98',
      rating: '4.8',
      level: 'Advanced',
      skills: ['Web App Security', 'Mobile Security', 'Recon', 'Exploitation'],
      additionalSkills: ['API Security', 'Cloud Security', 'IoT Security', 'Automation'],
      color: 'text-danger'
    },
    {
      id: 6,
      title: 'VAPT (Vulnerability Assessment)',
      description: 'Comprehensive training in vulnerability assessment and penetration testing methodologies.',
      icon: Search,
      duration: '16 weeks',
      students: '76',
      rating: '4.9',
      level: 'Expert',
      skills: ['Risk Assessment', 'Compliance', 'Reporting', 'Remediation'],
      additionalSkills: ['Threat Modeling', 'Security Architecture', 'Incident Response', 'Forensics'],
      color: 'text-terminal-green'
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-primary/20 text-primary-glow border-primary/30';
      case 'Intermediate': return 'bg-terminal-cyan/20 text-terminal-cyan border-terminal-cyan/30';
      case 'Advanced': return 'bg-warning/20 text-warning border-warning/30';
      case 'Expert': return 'bg-danger/20 text-danger border-danger/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const filterTabs = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];
  
  const filteredCourses = activeFilter === 'All' 
    ? courses 
    : courses.filter(course => course.level === activeFilter);

  return (
    <section id="courses" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="hero-text">Courses</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Comprehensive cybersecurity training programs designed by industry experts 
            to prepare you for real-world challenges.
          </p>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {filterTabs.map((tab) => (
              <Button
                key={tab}
                variant={activeFilter === tab ? "default" : "outline"}
                className={`
                  ${activeFilter === tab 
                    ? 'cyber-button text-primary-foreground' 
                    : 'border-primary/30 text-primary-glow hover:bg-primary/10'
                  }
                `}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </Button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => {
            const IconComponent = course.icon;
            return (
              <Card key={course.id} className="course-card group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-card border border-border ${course.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className={getLevelColor(course.level)}>
                      {course.level}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-primary-glow transition-colors">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  {/* Course Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-warning" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-6">
                    <div className="text-sm font-medium mb-2 text-foreground">Skills you'll learn:</div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {course.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs border-primary/30 text-primary-glow">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* Expandable Additional Skills */}
                    {expandedSkills[course.id] && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {course.additionalSkills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs border-terminal-cyan/30 text-terminal-cyan">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    )}
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-1 text-xs text-muted-foreground hover:text-primary-glow"
                      onClick={() => toggleSkills(course.id)}
                    >
                      {expandedSkills[course.id] ? (
                        <>
                          <ChevronUp className="w-3 h-3 mr-1" />
                          Show less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3 h-3 mr-1" />
                          and many more
                        </>
                      )}
                    </Button>
                  </div>

                  {/* CTA Button */}
                  <Button className="w-full cyber-button text-primary-foreground group-hover:animate-cyber-pulse">
                    Enroll Now
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* View All Courses */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Courses;