import { Zap, Droplets, Trash2, TreePine } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Import logos for the footer
import cdpLogo from '@/assets/CDP-300x131.webp';
import ghgLogo from '@/assets/GHG_Protocol_Logo.svg_-300x83.webp';
import sbtiLogo from '@/assets/SBTi_logo-300x162.webp';
import griLogo from '@/assets/GRI-logo.webp';
import ghgReport from '@/assets/Featherlite Furniture (FL) - GHG Emissions Report FY25 - V.2.0.pdf';

// Import image for Cleaner Energy card
import tlImage from '@/assets/tl.png'; // Make sure this path is correct based on your project setup

const EnvironmentalInitiativesSection = () => {
  const initiatives = [
    {
      title: "Cleaner Energy, Smarter Operations",
      icon: Zap,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      primaryMetric: { value: "30.70%", description: "Electricity Demand Met Through Onsite Solar in FY25" },
      highlights: [
        "Impact: ~33,400 kWh saved annually",
        "ISO 50001 Certified Internal Auditors",
        "Energy efficiency improvements such as upgrading compressors, optimizing conveyor use, increasing machine productivity, retrofitting LED lighting, and redesigning packaging lines collectively avoided close to 100 tCO₂e of emissions annually."
      ]
    },
    {
      title: "Water Stewardship",
      icon: Droplets,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      primaryMetric: { value: "100%", description: "of wastewater treated and reused" },
      highlights: [
        "**37%** reduction in water consumption at Rajanakunte since FY22",
        "**15%** reduction at Hejjala since FY22",
        "Rainwater harvesting systems across facilities",
        "Long-term goal: Water Positive Operations"
      ]
    },
    {
      title: "Waste: Towards Zero to Landfill",
      icon: Trash2,
      color: "text-green-600",
      bgColor: "bg-green-50",
      primaryMetric: { value: "15.87%", description: "Reduction in Packaging Material / Chair in FY23 (Rajanakunte Facility)" },
      highlights: [
        "Monthly tracking of all waste streams.",
        "Source reduction through process optimization and material efficiency.",
        "Employee engagement and training to build a culture of waste responsibility",
        "**100%** of plastic covers were replaced with paper bags",
        "Partnerships with certified recyclers and KSPCB-approved collectors ensure compliance with all regulatory standards."
      ]
    },
    {
      title: "Carbon Footprint",
      icon: TreePine,
      color: "text-primary",
      bgColor: "bg-primary/5",
      primaryMetric: { value: "87.45%", description: "Reduction in Emission Intensity over baseline year FY22" },
      highlights: [
        "Our carbon reduction efforts are guided by a robust, science-based approach.",
        "We follow the GHG Protocol to compute and report emissions, ensuring accuracy, comparability, and alignment with international standards.",
        "Featherlite has committed to reaching net-zero emissions across Scopes 1, 2, and 3 by 2040.",
        "In FY24 and FY25, we achieved Scope 2 carbon neutrality by purchasing 100% renewable energy, supplemented by our rooftop solar generation.",
        "**11.06%** Reduction in Emission Intensity over previous year FY24"
      ]
    }
  ];

  const partnerLogos = [
    {
      src: ghgLogo,
      alt: "Greenhouse Gas Protocol",
      href: ghgReport,
      maxHeight: 56,
    },
    {
      src: cdpLogo,
      alt: "CDP Driving Sustainable Economies",
      href: ghgReport,
      maxHeight: 55,
    },
    {
      src: sbtiLogo,
      alt: "Science Based Targets",
      href: ghgReport,
      maxHeight: 55,
    },
    {
      src: griLogo,
      alt: "GRI Standards Logo",
      href: ghgReport,
      maxHeight: 62,
    }
  ];

  return (
    <section id="environmental-initiatives" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Our Environmental Initiatives
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Featherlite Furniture's journey towards sustainability reflects a holistic approach to environmental stewardship. By integrating sustainable practices into every facet of its operations, Featherlite is paving the way for a more resilient and responsible future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {initiatives.map((initiative, index) => (
            <Card
              key={initiative.title}
              className="bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col items-start">
                    <div className={`p-3 ${initiative.bgColor} rounded-full mb-4`}>
                      <initiative.icon className={`h-8 w-8 ${initiative.color}`} />
                    </div>
                    <CardTitle className="text-xl font-semibold text-foreground">
                      {initiative.title}
                    </CardTitle>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <div className="mb-1 last:mb-0">
                      <div className="text-3xl font-bold text-primary">
                        {initiative.primaryMetric.value}
                      </div>
                      <div className="text-sm text-muted-foreground leading-tight">
                        {initiative.primaryMetric.description}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {initiative.highlights.map((highlight, highlightIndex) => (
                    <li
                      key={highlightIndex}
                      className="flex items-start text-sm text-muted-foreground"
                    >
                      <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      {highlight.split('**').map((part, partIndex) =>
                        partIndex % 2 === 1 ? <strong key={partIndex}>{part}</strong> : part
                      )}
                    </li>
                  ))}
                </ul>

                {/* Add image ONLY at the end of the Cleaner Energy card */}
                {initiative.title === "Cleaner Energy, Smarter Operations" && (
                  <div className="mt-8">
                    <img
                      src={tlImage}
                      alt="Cleaner Energy Visual"
                      className="w-full rounded-lg shadow-lg object-cover"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">Aligned with Global Standards</h3>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {partnerLogos.map((logo, index) => (
              <a key={index} href={logo.href} target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform duration-200">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  style={{ maxHeight: `${logo.maxHeight}px`, width: 'auto' }}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnvironmentalInitiativesSection;
