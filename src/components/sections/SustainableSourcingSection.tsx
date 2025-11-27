import { Truck, Shield, TreePine, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Import FSC logo image
import fscLogo from '@/assets/FSC-logo-R-288x300.webp';

const SustainableSourcingSection = () => {
  const sourcingMetrics = [
    {
      icon: MapPin,
      metric: "96.7%",
      description: "Raw materials sourced locally",
      detail: "Supporting local economies and reducing transportation emissions"
    },
    {
      icon: Truck,
      metric: "43.75%",
      description: "Reduction in imported materials",
      detail: "Achieved through strategic local supplier partnerships"
    },
    {
      icon: TreePine,
      metric: "100%",
      description: "FSC-certified wood sourcing",
      detail: "Ensuring sustainable forest management practices"
    },
    {
      icon: Shield,
      metric: "100%",
      description: "Supplier Code compliance",
      detail: "All suppliers adhere to our ethical and environmental standards"
    }
  ];

  const principles = [
    {
      title: "Forest Stewardship Council (FSC) Certification",
      description: "All wood materials are sourced from responsibly managed forests that provide environmental, social, and economic benefits.",
      highlights: [
        "Certified chain of custody for all wood products",
        "Supporting biodiversity conservation",
        "Ensuring indigenous rights protection",
        "Promoting responsible forest management"
      ],
      image: fscLogo // FSC logo for this card
    },
    {
      title: "Supplier Code of Conduct",
      description: "Our comprehensive code ensures that all partners share our commitment to sustainability, ethics, and social responsibility.",
      highlights: [
        "Environmental compliance requirements",
        "Fair labor practices mandatory",
        "Anti-corruption and ethics standards",
        "Regular audits and compliance monitoring"
      ]
    }
  ];

  return (
    <section id="sustainable-sourcing" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-foreground text-center mb-4">
            Sustainable Sourcing
          </h2>
          <div className="max-w-4xl mx-auto text-left">
            <p className="text-xl text-muted-foreground mb-8">
              Every product begins with the choices we make about materials and partners. At Featherlite, sourcing is more than procurement, it's a responsibility to forests, ecosystems, communities, and future generations.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              We work only with suppliers who share our values. Every partner is measured against our Supplier Code of Conduct, covering labor rights, ethics, health and safety, and environmental performance. Many of our key suppliers already carry FSC® chain-of-custody certification, ensuring that every piece of wood we use can be traced back to responsibly managed forests.
            </p>
            <p className="text-lg text-muted-foreground">
              Our strategy is built on collaboration and accountability. All critical suppliers have signed our Sustainability Commitment Letter, pledging to continuously improve their environmental and social practices. Through supplier training, emissions benchmarking, and alignment with the Science Based Targets initiative (SBTi), we extend sustainability deep into our supply chain.
            </p>
          </div>
        </div>

        {/* Sourcing Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {sourcingMetrics.map((metric, index) => (
            <Card 
              key={metric.description}
              className="bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300 text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <metric.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">
                    {metric.metric}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {metric.description}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {metric.detail}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sourcing Principles */}
        <div className="grid lg:grid-cols-2 gap-12">
          {principles.map((principle, index) => (
            <Card 
              key={principle.title}
              className="bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {principle.title}
                </CardTitle>
              </CardHeader>
              {/* Flex container for content text and image side by side */}
              <CardContent>
                <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                  {/* Text content */}
                  <div className="flex-1">
                    <p className="text-muted-foreground mb-4">
                      {principle.description}
                    </p>
                    <ul className="space-y-3">
                      {principle.highlights.map((highlight, highlightIndex) => (
                        <li 
                          key={highlightIndex} 
                          className="flex items-start text-sm text-muted-foreground"
                        >
                          <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Image on right side, larger */}
                  {principle.image && (
                    <img
                      src={principle.image}
                      alt={`${principle.title} Logo`}
                      className="h-36 w-auto object-contain self-center"
                    />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SustainableSourcingSection;
