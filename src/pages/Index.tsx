import { useEffect } from 'react';
import Header from '@/components/Header';
import IntroductionSection from '@/components/sections/IntroductionSection';
import CEOMessageSection from '@/components/sections/CEOMessageSection';
import SustainabilityHighlightsSection from '@/components/sections/SustainabilityHighlightsSection';
import EnvironmentalInitiativesSection from '@/components/sections/EnvironmentalInitiativesSection';
import MakingItRightSection from '@/components/sections/MakingItRightSection';
import SustainableSourcingSection from '@/components/sections/SustainableSourcingSection';
import CircularDesignSection from '@/components/sections/CircularDesignSection';
import PeopleSocialSection from '@/components/sections/PeopleSocialSection';
import GovernanceSection from '@/components/sections/GovernanceSection';
import ReportsSection from '@/components/sections/ReportsSection';

const Index = () => {
  useEffect(() => {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Update document title and meta tags
    document.title = 'Featherlite Furniture - Sustainability Hub | It\'s Natural to Be with Nature';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        'Discover Featherlite Furniture\'s comprehensive sustainability journey. From renewable energy and circular design to social responsibility and governance, explore how we\'re creating a more sustainable future for workspaces.'
      );
    }

    // Add canonical URL
    const canonicalLink = document.querySelector('link[rel="canonical"]') || document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    canonicalLink.setAttribute('href', window.location.href);
    document.head.appendChild(canonicalLink);

    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, observerOptions);

    // Observe all sections for animations
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* SEO-optimized header */}
      <Header />
      
      {/* Main content with semantic HTML structure */}
      <main role="main">
        {/* Hero/Introduction Section */}
        <header>
          <IntroductionSection />
        </header>

        {/* CEO Message Section */}
        <section>
          <CEOMessageSection />
        </section>

        {/* Sustainability Highlights */}
        <section>
          <SustainabilityHighlightsSection />
        </section>

        {/* Environmental Initiatives */}
        <section>
          <EnvironmentalInitiativesSection />
        </section>

        {/* Manufacturing Excellence */}
        <section>
          <MakingItRightSection />
        </section>

        {/* Sustainable Sourcing */}
        <section>
          <SustainableSourcingSection />
        </section>

        {/* Circular Design */}
        <section>
          <CircularDesignSection />
        </section>

        {/* People & Social Responsibility */}
        <section>
          <PeopleSocialSection />
        </section>

        {/* Governance & Policies */}
        <section>
          <GovernanceSection />
        </section>

        {/* Reports & Disclosures */}
        <section>
          <ReportsSection />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#6FA842] to-[#A4D974] text-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Featherlite Furniture</h3>
              <p className="text-white/80 mb-4">
                Leading the furniture industry towards a sustainable future through innovation, 
                responsibility, and commitment to environmental stewardship.
              </p>
              <p className="text-white/60 text-sm">
                © 2024 Featherlite Furniture. All rights reserved.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Sustainability</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="#environmental-initiatives" className="hover:text-white transition-colors">Environmental Initiatives</a></li>
                <li><a href="#circular-design" className="hover:text-white transition-colors">Circular Design</a></li>
                <li><a href="#people-social" className="hover:text-white transition-colors">Social Responsibility</a></li>
                <li><a href="#reports" className="hover:text-white transition-colors">Reports & Disclosures</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Sustainability Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Media Inquiries</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partnership Opportunities</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center">
            <p className="text-white/60">
              Net-Zero by 2040 | FSC Certified | ISO 14001:2015 | Committed to UN SDGs
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;