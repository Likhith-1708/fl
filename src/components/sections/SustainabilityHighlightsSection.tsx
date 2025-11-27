import { Leaf, Award, Users, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SustainabilityHighlightsSection = () => {
  const highlights = [
    {
      category: "Environment & Energy",
      icon: Leaf,
      color: "text-primary",
      items: [
        "87% reduction in emissions intensity since FY22",
        "100% green electricity powering operations (FY24 & FY25)",
        "40% reduction in energy intensity since FY22",
        "3.135 MW renewable energy capacity (solar & wind) installed"
      ]
    },
    {
      category: "Global Recognition & Standards",
      icon: Award,
      color: "text-accent",
      items: [
        "B- Score (2024) from CDP, highest globally for SMEs",
        "GreenCo Gold and IGBC Gold Factory Ratings for sustainable manufacturing"
      ]
    },
    {
      category: "People & Inclusion",
      icon: Users,
      color: "text-primary-light",
      items: [
        "100% of workforce trained through Green Skilling initiatives",
        "Rotary DEI Award (2024) for inclusive employment of visually challenged individuals"
      ]
    },
    {
      category: "Future Goals",
      icon: Target,
      color: "text-primary",
      items: [
        "Near-Term 2030 Target validated by SBTi",
        "Net-Zero by 2040 commitment"
      ]
    }
  ];

  return (
    <section id="sustainability-highlights" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Our Progress in Numbers
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every milestone reflects our belief that good design and sustainability belong together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((section, index) => (
            <Card 
              key={section.category}
              className="bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-background rounded-full shadow-soft">
                  <section.icon className={`h-8 w-8 ${section.color}`} />
                </div>
                <CardTitle className="text-lg font-semibold text-foreground">
                  {section.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <li 
                      key={itemIndex} 
                      className="flex items-start text-sm text-muted-foreground"
                    >
                      <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default SustainabilityHighlightsSection;