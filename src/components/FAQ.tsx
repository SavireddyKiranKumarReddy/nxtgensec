import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: "What makes NXTGENSEC different from other cybersecurity training providers?",
      answer: "Our courses are designed with AI integration from the ground up. We don't fight against AI technology - we embrace it to make learning faster, more efficient, and more effective. Our curriculum combines traditional cybersecurity fundamentals with modern AI-powered tools and techniques."
    },
    {
      question: "Do I need prior experience to start these courses?",
      answer: "Not at all! We offer courses for all skill levels, from complete beginners to advanced professionals. Our beginner courses like Computer Networks and Linux Fundamentals are perfect starting points, while our advanced courses like VAPT and Bug Bounty are designed for those with some experience."
    },
    {
      question: "How are the courses structured and delivered?",
      answer: "Our courses combine theoretical knowledge with hands-on practical exercises. Each course includes interactive labs, real-world scenarios, and AI-assisted learning tools. You'll have access to virtual environments where you can practice safely without risking real systems."
    },
    {
      question: "What support do I get during the course?",
      answer: "You'll have direct access to our expert instructor Kiran Kumar Reddy Savireddy, along with AI-powered assistance for quick queries. We provide mentorship, code reviews, project guidance, and career advice throughout your learning journey."
    },
    {
      question: "Are these courses suitable for career changers?",
      answer: "Absolutely! Many of our students come from different technical backgrounds. Our structured approach helps you build cybersecurity skills systematically, starting from fundamentals and progressing to advanced topics. We also provide career guidance to help you transition successfully."
    },
    {
      question: "What kind of projects will I work on?",
      answer: "You'll work on real-world projects including network security assessments, penetration testing scenarios, vulnerability analysis, and security tool development. These projects are designed to give you practical experience that employers value."
    },
    {
      question: "How long does it take to complete a course?",
      answer: "Course duration varies from 6 weeks for foundational courses like Linux Fundamentals to 16 weeks for comprehensive programs like VAPT. Each course is designed to be completed while maintaining a work-life balance, with flexible pacing options."
    },
    {
      question: "Will I receive a certificate upon completion?",
      answer: "Yes, you'll receive a completion certificate for each course. More importantly, you'll have hands-on experience and a portfolio of projects that demonstrate your skills to potential employers."
    },
    {
      question: "Can I get help with job placement after completing the courses?",
      answer: "We provide career guidance, resume review, interview preparation, and industry networking opportunities. Our instructor has extensive industry connections and can provide recommendations for qualified students."
    },
    {
      question: "What tools and software will I need?",
      answer: "Most tools we use are free and open-source. We'll guide you through setting up your cybersecurity lab environment, including virtual machines, penetration testing tools, and AI-powered security platforms. Detailed setup guides are provided for each course."
    }
  ];

  return (
    <section id="faq" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked <span className="hero-text">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get answers to common questions about our cybersecurity training programs 
            and learning approach.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card/30 border border-border rounded-lg px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left hover:text-primary-glow transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a 
            href="mailto:demonxtgensec@gmail.com"
            className="inline-flex items-center space-x-2 text-primary-glow hover:text-primary transition-colors"
          >
            <span>Contact us directly</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;