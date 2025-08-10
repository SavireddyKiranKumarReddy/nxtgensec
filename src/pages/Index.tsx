import MatrixRain from '@/components/MatrixRain';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Courses from '@/components/Courses';
import About from '@/components/About';
import Instructor from '@/components/Instructor';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Matrix Rain Background Effect */}
      <MatrixRain />
      
      {/* Main Content */}
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Courses />
          <About />
          <Instructor />
          <FAQ />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
