import { Shield, Users, GraduationCap, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Import images using @ alias
import isoImage from '@/assets/certification/ISO 45001.png';
import deiImage from '@/assets/certification/DEI Award.jpeg';

const PeopleSocialSection = () => {
  const initiatives = [
    {
      title: "Workplace Safety Excellence",
      icon: Shield,
      metric: "ISO 45001",
      description: "Certified occupational health and safety management",
      highlights: [
        "Zero workplace accidents target achieved",
        "Comprehensive safety training programs",
        "Regular safety audits and assessments",
        "Employee safety committee participation"
      ],
      image: isoImage
    },
    {
      title: "Green Skilling Programs",
      icon: GraduationCap,
      metric: "100%",
      description: "Employee empowerment through sustainability education",
      highlights: [
        "Sustainability awareness training for all employees",
        "Technical skills development in green technologies",
        "Leadership development in environmental stewardship",
        "Continuous learning and development opportunities"
      ]
    },
    {
      title: "Diversity & Inclusion",
      icon: Users,
      metric: "DEI Award",
      description: "Women in manufacturing workforce",
      highlights: [
        "Partnership with National Association for the Blind",
        "Rotary DEI Award recognition",
        "Inclusive hiring practices and policies",
        "Equal opportunity employment initiatives"
      ],
      image: deiImage
    },
    {
      title: "Community Giving",
      icon: Heart,
      metric: "Active",
      description: "Supporting local communities and social causes",
      highlights: [
        "Education support programs in local communities",
        "Healthcare initiatives for underserved populations",
        "Environmental conservation community projects",
        "Skill development programs for youth"
      ]
    },
    // New card added here
    
  ];

  const achievements = [
    { metric: "1000+", description: "Employees trained in sustainability" },
    { metric: "25%", description: "Women in manufacturing" },
    { metric: "0", description: "Workplace accidents (Target achieved)" },
    { metric: "10+", description: "Community programs supported" }
  ];

  return (
    <section id="people-social" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            People & Social Responsibility
          </h2>
          <p className="text-xl text-muted-foreground">
            Safe and Inclusive Workplaces
          </p>
        </div>

        {/* Main Initiatives */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {initiatives.map((initiative, index) => (
            <Card 
              key={initiative.title}
              className="bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <initiative.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-semibold text-foreground">
                        {initiative.title}
                      </CardTitle>
                      <p className="text-muted-foreground mt-1">
                        {initiative.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {initiative.image ? (
                      <img
                        src={initiative.image}
                        alt={`${initiative.title} logo`}
                        className="inline-block h-16 w-auto object-contain mx-auto"
                      />
                    ) : (
                      // Show metric text only if no image
                      initiative.metric && (
                        <div className="text-2xl font-bold text-primary">{initiative.metric}</div>
                      )
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-row items-start gap-6">
                  {/* Highlights */}
                  <ul className="space-y-3 flex-1">
                    {initiative.highlights?.map((highlight, highlightIndex) => (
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
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="p-8 rounded-2xl shadow-strong text-white mb-16 bg-gradient-to-r from-[#6FA842] to-[#A4D974]">
          <h3 className="text-2xl font-semibold text-center mb-8">
            Our People Impact
          </h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {achievements.map((achievement, index) => (
              <div 
                key={achievement.description}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl font-bold mb-2">
                  {achievement.metric}
                </div>
                <div className="text-white/90 text-sm">
                  {achievement.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vision Statement */}
        <div className="text-center mt-16">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              People-First Sustainability
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that true sustainability begins with people. By creating safe, inclusive, and 
              empowering workplaces, we're not just manufacturing furniture—we're building stronger 
              communities and fostering a culture where everyone can thrive while contributing to 
              environmental stewardship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PeopleSocialSection;
