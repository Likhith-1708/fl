import { RotateCcw, RefreshCw, Heart, ArrowRightCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const CircularDesignSection = () => {
  const circularPrinciples = [
    {
      title: "Designed for Renewal",
      icon: RotateCcw,
      description: "Products designed for disassembly, repair, and material recovery",
      details: [
        "Modular construction for easy component replacement",
        "Standardized fasteners and connection systems",
        "Material selection optimized for recyclability",
        "Design documentation for end-of-life processing"
      ]
    },
    {
      title: "Take-Back and Recovery",
      icon: RefreshCw,
      description: "Comprehensive product take-back programs for material recovery",
      details: [
        "Customer take-back service for end-of-life products",
        "Material recovery and processing facilities",
        "Component refurbishment and reuse programs",
        "Responsible disposal of non-recoverable materials"
      ]
    },
    {
      title: "Circularity with Social Value",
      icon: Heart,
      description: "Creating social impact through circular economy initiatives",
      details: [
        "Job creation in repair and refurbishment sectors",
        "Skills development in circular economy practices",
        "Community engagement in sustainability programs",
        "Local economic development through circular initiatives"
      ]
    },
    {
      title: "Expanding the Circle",
      icon: ArrowRightCircle,
      description: "Scaling circular practices across the entire value chain",
      details: [
        "Supplier engagement in circular design principles",
        "Customer education on product lifecycle management",
        "Industry collaboration on circular economy standards",
        "Research and development in circular technologies"
      ]
    }
  ];

  return (
    <section id="circular-design" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Circular by Design
          </h2>
          
          <div className="max-w-4xl mx-auto bg-gradient-card p-8 rounded-2xl shadow-medium">
            <div>
  <h3 className="text-2xl font-semibold text-foreground mb-4">
    Rethinking the Old Model
  </h3>
  <p className="text-lg text-muted-foreground leading-relaxed">
    Furniture has traditionally followed a “take–make–dispose” cycle. At Featherlite, we are breaking that pattern. Circularity is built into the way we design, source, and deliver, ensuring our products are made to last, adapt, and return.
  </p>
</div>

          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {circularPrinciples.map((principle, index) => (
            <Card 
              key={principle.title}
              className="bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <principle.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    {principle.title}
                  </CardTitle>
                </div>
                <p className="text-muted-foreground">
                  {principle.description}
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {principle.details.map((detail, detailIndex) => (
                    <li 
                      key={detailIndex} 
                      className="flex items-start text-sm text-muted-foreground"
                    >
                      <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Circular Impact */}
        <div className="mt-16">
  <div className="p-8 rounded-2xl shadow-strong text-white text-center bg-gradient-to-r from-[#6FA842] to-[#A4D974]">
    <h3 className="text-2xl font-semibold mb-6">
      The Circular Impact
    </h3>
    <div className="grid md:grid-cols-3 gap-8">
      <div>
        <div className="text-4xl font-bold mb-2">85%</div>
        <div className="text-white/90">Material Recovery Rate</div>
        <div className="text-sm text-white/70 mt-2">
          Average percentage of materials recovered from products
        </div>
      </div>
      <div>
        <div className="text-4xl font-bold mb-2">3x</div>
        <div className="text-white/90">Extended Product Life</div>
        <div className="text-sm text-white/70 mt-2">
          Products designed for longevity and repairability
        </div>
      </div>
      <div>
        <div className="text-4xl font-bold mb-2">Zero</div>
        <div className="text-white/90">Waste to Landfill</div>
        <div className="text-sm text-white/70 mt-2">
          Target for all product components and packaging
        </div>
      </div>
    </div>
  </div>
</div>


        {/* Future Vision */}
        <div className="mt-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Our Circular Future
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              By 2030, we envision a furniture industry where every product is designed for multiple lifecycles, 
              where waste becomes input for new products, and where customers are partners in creating a truly 
              sustainable circular economy. This isn't just about environmental responsibility—it's about creating 
              a new paradigm for how we think about design, manufacturing, and consumption.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CircularDesignSection;