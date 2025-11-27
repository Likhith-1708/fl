import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/factory-tour.jpg';

import sdg1Image from '@/assets/sdg\'s/1.png';
import sdg3Image from '@/assets/sdg\'s/3.png';
import sdg4Image from '@/assets/sdg\'s/4.png';
import sdg5Image from '@/assets/sdg\'s/5.png';
import sdg6Image from '@/assets/sdg\'s/6.png';
import sdg7Image from '@/assets/sdg\'s/7.png';
import sdg8Image from '@/assets/sdg\'s/8.png';
import sdg9Image from '@/assets/sdg\'s/9.png';
import sdg10Image from '@/assets/sdg\'s/10.png';
import sdg11Image from '@/assets/sdg\'s/11.png';
import sdg12Image from '@/assets/sdg\'s/12.png';
import sdg13Image from '@/assets/sdg\'s/13.png';
import sdg14Image from '@/assets/sdg\'s/14.png';
import sdg15Image from '@/assets/sdg\'s/15.png';
import sdg16Image from '@/assets/sdg\'s/16.png';
import sdg17Image from '@/assets/sdg\'s/17.png';

const sdgData = {
  1: {
    title: "No Poverty",
    targets: [
      {
        target: "1.3 - Implement nationally appropriate social protection systems and measures...",
        action: "Featherlite provides fair employment practices, benefits, and policies supporting employee well-being."
      },
      {
        target: "1.4 - Ensure equal rights to economic resources and access to basic services by 2030.",
        action: "Featherlite ensures equal opportunity in recruitment and remuneration."
      }
    ]
  },
  3: {
    title: "Good Health and Well-being",
    targets: [
      {
        target: "3.4 - Reduce premature mortality from non-communicable diseases by one third by 2030.",
        action: "Featherlite provides regular health check-ups and wellness programs."
      },
      {
        target: "3.6 - Halve global deaths and injuries from road traffic accidents by 2020.",
        action: "Featherlite conducts safety awareness sessions for employees."
      },
      {
        target: "3.9 - Reduce deaths from hazardous chemicals and pollution by 2030.",
        action: "Featherlite ensures safe material handling and air quality control."
      }
    ]
  },
  4: { 
    title: "Quality Education", 
    targets: [
      {
        target: "4.3 By 2030, ensure equal access for all women and men to affordable and quality technical, vocational and tertiary education, including university",
        action: "Featherlite offers training programs, technical skill development, and support for employees to pursue further education relevant to their work."
      },
      {
        target: "4.4-By 2030, substantially increase the number of youth and adults who have relevant skills, including technical and vocational skills, for employment, decent jobs and entrepreneurship",
        action: "Featherlite provides structured skill enhancement programs, including technical upskilling for manufacturing roles and soft skills training."
      },
      {
        target: "4.5-By 2030, eliminate gender disparities in education and ensure equal access to all levels of education and vocational training for the vulnerable",
        action: "Featherlite ensures equal access to training and development opportunities for all employees, regardless of gender or background."
      }
    ]
  },
  5: {
    title: "Gender Equality",
    targets: [
      {
        target: "5.1-End all forms of discrimination against all women and girls everywhere",
        action: "Featherlite has policies prohibiting gender-based discrimination in recruitment, promotion, pay, and workplace practices."
      },
      {
        target: "5.2-Eliminate all forms of violence against all women and girls in the public and private spheres, including trafficking and sexual and other types of exploitation",
        action: "Featherlite has zero-tolerance policies and grievance redressal mechanisms for harassment or violence, supported by POSH compliance."
      },
      {
        target: "5.5- Ensure women's full and effective participation and equal opportunities for leadership at all levels of decision-making in political, economic, and public life",
        action: "Featherlite ensures representation of women in leadership and management positions, with equal access to career advancement."
      },
      {
        target: "5.6-Ensure universal access to sexual and reproductive health and reproductive rights",
        action: "Featherlite provides health insurance coverage that includes maternity benefits and access to healthcare facilities for employees."
      },
      {
        target: "5.c-Adopt and strengthen sound policies and enforceable legislation for the promotion of gender equality",
        action: "Featherlite has formal gender equality and diversity policies in alignment with legal requirements and best practices."
      }
    ]
  },
  6: {
    title: "Clean Water and Sanitation",
    targets: [
      {
        target: "6.3By 2030, improve water quality by reducing pollution, eliminating dumping, minimizing release of hazardous chemicals, halving the proportion of untreated wastewater, and substantially increasing recycling and safe reuse globally",
        action: "Featherlite monitors wastewater generation and treatment, ensures no untreated discharge, and promotes reuse of treated water where feasible."
      },
      {
        target: "6.4-By 2030, substantially increase water-use efficiency across all sectors and ensure sustainable withdrawals and supply of freshwater to address water scarcity",
        action: "Featherlite implements measures to track water usage, improve process efficiency, and adopt water conservation practices."
      },
      {
        target: "6.6 By 2020, protect and restore water-related ecosystems, including mountains, forests, wetlands, rivers, aquifers, and lakes",
        action: "Featherlite takes steps to avoid impacts on local water-related ecosystems through compliance with environmental regulations and sustainable operations."
      }
    ]
  },
  7: {
    title: "Affordable and Clean Energy",
    targets: [
      {
        target: "7.2-By 2030, increase substantially the share of renewable energy in the global energy mix",
        action: "Featherlite is increasing renewable energy procurement, including plans for open access renewable power, contributing to higher renewable share in operations."
      },
      {
        target: "7.3By 2030, double the global rate of improvement in energy efficiency",
        action: "Featherlite has adopted energy efficiency measures in production processes and facility operations, including equipment upgrades and optimization."
      }
    ]
  },
  8: {
    title: "Decent Work and Economic Growth",
    targets: [
      {
        target: "8.2-Achieve higher levels of economic productivity through diversification, technological upgrading and innovation",
        action: "Featherlite incorporates sustainable product design, material efficiency, and technology upgrades to improve productivity with reduced environmental impact."
      },
      {
        target: "8.4-Improve progressively, through 2030, global resource efficiency in consumption and production and endeavour to decouple economic growth From environmental degradation",
        action: "Featherlite implements material optimization, waste reduction, and energy efficiency to improve resource efficiency while growing production."
      },
      {
        target: "8.5-By 2030, achieve full and productive employment and decent work for all women and men... and equal pay for work of equal value",
        action: "Featherlite ensures fair employment practices, diversity, and equal pay policies."
      },
      {
        target: "8.8-Protect labour rights and promote safe and secure working environments for all workers",
        action: "Featherlite has workplace health & safety programs, risk assessments, and training for safe working conditions."
      }
    ]
  },
  9: {
    title: "Industry, Innovation and Infrastructure",
    targets: [
      {
        target: "9.2-Promote inclusive and sustainable industrialization and, by 2030, significantly raise industry's share of employment and GDP",
        action: "Featherlite's manufacturing upgrades focus on sustainable processes, resource efficiency, and job creation in the furniture sector."
      },
      {
        target: "9.4-By 2030, upgrade infrastructure and retrofit industries to make them sustainable, with increased resource-use efficiency and greater adoption of clean and environmentally sound technologies and industrial processes",
        action: "Featherlite invests in modernizing equipment, optimizing material use, and adopting clean technologies for sustainable production."
      },
      {
        target: "9.5-Enhance scientific research, upgrade the technological capabilities of industrial sectors",
        action: "Featherlite invests in design REED for material efficiency and energy-saving manufacturing methods."
      }
    ]
  },
  10: {
    title: "Reduced Inequalities",
    targets: [
      {
        target: "10.2 By 2030, empower and promote the social, economic and political inclusion of all, irrespective of age, sex, disability, race, ethnicity, origin, religion or economic or other status",
        action: "Featherlite promotes workplace diversity, equal opportunity, and inclusive policies for all employees."
      },
      {
        target: "10.3-Ensure equal opportunity and reduce inequalities of outcome, including by eliminating discriminatory laws, policies, and practices",
        action: "Policies and grievance mechanisms in place to address discrimination and ensure fair treatment in recruitment, pay, and career progression."
      },
      {
        target: "10.4-Adopt policies, especially fiscal, wage, and social protection policies, and progressively achieve greater equality",
        action: "Equal pay policies and benefits for all employees, regardless of gender or background."
      }
    ]
  },
  11: {
    title: "Sustainable Cities and Communities",
    targets: [
      {
        target: "11.6 By 2030, reduce the adverse per capita environmental impact of cities, including by paying special attention to air quality and municipal and other waste management",
        action: "Featherlite tracks and manages waste, promotes recycling, and implements measures to reduce emissions from operations."
      },
      {
        target: "11.7 By 2030, provide universal access to safe, inclusive, and accessible, green, and public spaces",
        action: "Featherlite ensures safe and inclusive workspaces, ergonomic designs, and healthy indoor environments for employees."
      },
      {
        target: "11.a Support positive economic, social and environmental links between urban, peri-urban, and rural areas",
        action: "Sourcing policies encourage engagement with local suppliers, contributing to local economic development."
      }
    ]
  },
  12: {
    title: "Responsible Consumption and Production",
    targets: [
      {
        target: "12.2-By 2030, achieve the sustainable management and efficient use of natural resources",
        action: "Featherlite monitors and optimizes material use, energy efficiency, water conservation, and emission reduction in operations."
      },
      {
        target: "12.4-By 2020, achieve the environmentally sound management of chemicals and all wastes throughout their life cycle",
        action: "Featherlite manages hazardous and non-hazardous waste responsibly and complies with disposal regulations."
      },
      {
        target: "12.5-By 2030, substantially reduce waste generation through prevention, reduction, recycling and reuse",
        action: "Initiatives to reduce waste at source, increase recycling rates, and promote reuse of materials."
      },
      {
        target: "12.6-Encourage companies to adopt sustainable practices and to integrate sustainability information into their reporting cycle",
        action: "Featherlite publishes sustainability information following GRI framework and embeds sustainable practices in business strategy."
      },
      {
        target: "12.7-Promote public procurement practices that are sustainable",
        action: "Procurement policies consider environmental and social performance of suppliers."
      },
      {
        target: "12.8 By 2030, ensure that people everywhere have the relevant information and awareness for sustainable development",
        action: "Employee awareness programs on sustainability practices and environmental responsibility."
      }
    ]
  },
  13: {
    title: "Climate Action",
    targets: [
      {
        target: "13.1-Strengthen resilience and adaptive capacity to climate-related hazards and natural disasters in all countries",
        action: "Featherlite integrates energy efficiency, emission reduction, and climate resilience considerations into operational planning."
      },
      {
        target: "13.2 Integrate climate change measures into national policies, strategies and planning",
        action: "Featherlite sets sustainability goals aligned with climate action, including renewable energy adoption and emission reduction targets."
      },
      {
        target: "13.3-Improve education, awareness-raising and human and institutional capacity on climate change mitigation, adaptation, impact reduction and early warning",
        action: "Featherlite conducts internal awareness sessions on energy conservation and environmental best practices."
      }
    ]
  },
  14: {
    title: "Life Below Water",
    targets: [
      {
        target: "14.1-By 2025, prevent and significantly reduce marine pollution of all kinds, in particular from land-based activities, including marine debris and nutrient pollution",
        action: "Featherlite implements waste management and material efficiency practices that reduce potential land-based waste leakage into waterways."
      },
      {
        target: "14.2-Sustainably manage and protect marine and coastal ecosystems to avoid significant adverse impacts",
        action: "Waste reduction, water efficiency measures, and proper effluent handling indirectly support marine ecosystem health."
      }
    ]
  },
  15: {
    title: "Life on Land",
    targets: [
      {
        target: "15.1 By 2020, ensure the conservation, restoration and sustainable use of terrestrial and inland freshwater ecosystems and their services",
        action: "Featherlite monitors water usage and ensures operations avoid harmful discharge, indirectly supporting terrestrial and freshwater ecosystems."
      },
      {
        target: "15.2-Promote sustainable management of all types of forests, halt deforestation, restore degraded forests, and substantially increase afforestation and reforestation globally",
        action: "Use of certified, sustainable wood products and low-emission processes to reduce pressure on forests."
      },
      {
        target: "15.3-Combat desertification, restore degraded land and soil, and strive to achieve a land degradation-neutral world",
        action: "Practices to optimize material usage and water consumption, indirectly reducing land degradation."
      },
      {
        target: "15.5-Take urgent action to reduce the degradation of natural habitats and halt the loss of biodiversity",
        action: "Avoidance of activities in biodiversity-sensitive areas and sustainable sourcing policies."
      },
      {
        target: "15.9-Integrate ecosystem and biodiversity values into national/local planning and accounts",
        action: "Integration of biodiversity considerations into sourcing and site selection."
      }
    ]
  },
  16: {
    title: "Peace, Justice and Strong Institutions",
    targets: [
      {
        target: "16.5 - Substantially reduce corruption and bribery in all forms.",
        action: "Anti-corruption policy, employee ethics training, zero tolerance."
      },
      {
        target: "16.6 - Develop effective, accountable and transparent institutions.",
        action: "Disclosure of governance structure and ethical conduct."
      },
      {
        target: "16.7 - Ensure inclusive and participatory decision-making.",
        action: "Stakeholder consultations and employee engagement."
      },
      {
        target: "16.10 - Ensure public access to information and protect fundamental freedoms.",
        action: "Public sustainability reports and performance disclosure."
      },
      {
        target: "16.b - Promote non-discriminatory laws and policies.",
        action: "Policies prohibiting discrimination and grievance mechanisms."
      }
    ]
  },
  17: {
    title: "Partnerships for the Goals",
    targets: [
      {
        target: "17.16 – Enhance the Global Partnership for Sustainable Development",
        action: "Featherlite collaborates globally with partners to strengthen sustainable development efforts and implement joint solutions."
      },
      {
        target: "17.17 – Encourage and promote effective public, public–private, and civil society partnerships",
        action: "Featherlite fosters partnerships across sectors to accelerate regional and global sustainable initiatives."
      },
      {
        target: "17.18 – Increase availability of high-quality, timely and reliable data",
        action: "Featherlite prioritizes data transparency and reporting to support evidence-based decision-making and sustainability tracking."
      },
      {
        target: "17.19 – Develop measures of progress on sustainable development",
        action: "Featherlite adopts internationally recognized frameworks to monitor and publicly disclose sustainability performance."
      }
    ]
  }
};

const sdgIcons = [1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17];

const sdgImages = {
  1: sdg1Image,
  3: sdg3Image,
  4: sdg4Image,
  5: sdg5Image,
  6: sdg6Image,
  7: sdg7Image,
  8: sdg8Image,
  9: sdg9Image,
  10: sdg10Image,
  11: sdg11Image,
  12: sdg12Image,
  13: sdg13Image,
  14: sdg14Image,
  15: sdg15Image,
  16: sdg16Image,
  17: sdg17Image,
};

const IntroductionSection = () => {
  const [selectedSDG, setSelectedSDG] = useState<number | null>(null);

  const firstRowIcons = sdgIcons.slice(0, 8);
  const secondRowIcons = sdgIcons.slice(8);

  const handleScrollNext = () => {
    window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' });
  };

  return (
    <>
      {/* Hero Section */}
      <section id="introduction" className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/90" />
        <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-pulse" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-accent/20 blur-3xl animate-pulse" aria-hidden="true" style={{ animationDelay: '1s' }} />
        <div className="relative z-10 flex items-center min-h-screen py-20">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-5xl mx-auto text-center animate-fade-in-up">
              <div className="mb-8">
                <h1 className="text-6xl md:text-8xl font-bold text-foreground tracking-tight mb-4 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text">
                  It's Natural <br />to Be with Nature
                </h1>
                <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              </div>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button
                  size="lg"
                  onClick={handleScrollNext}
                  className="text-lg px-10 py-4 bg-gradient-to-r from-[#8EBE51] to-[#E0DA3D] hover:opacity-90 text-white transition-all duration-300 shadow-strong hover:shadow-stronger hover:scale-105"
                >
                  Explore our sustainability
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SDG Section */}
      <section id="sdgs" className="relative bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-semibold text-center mb-8 text-foreground">
            Prioritized United Nations SDGs
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Click on any SDG icon below to learn how Featherlite contributes to global sustainability goals
          </p>

          {/* First Row of SDG icons */}
          <div className="grid grid-cols-2 md:grid-cols-8 gap-4 max-w-6xl mx-auto mb-8">
            {firstRowIcons.map((number) => (
              <Button
                key={number}
                variant="ghost"
                className="p-2 h-auto hover:scale-105 transition-transform duration-200 hover:bg-gray-200"
                onClick={() => setSelectedSDG(number)}
              >
                <div className="w-35 h-28 rounded-lg overflow-hidden shadow-medium hover:shadow-strong transition-shadow duration-200">
                  <img src={sdgImages[number]} alt={`SDG ${number}`} className="w-full h-full object-cover" />
                </div>
              </Button>
            ))}
          </div>

          {/* Second Row of SDG icons */}
          <div className="grid grid-cols-2 md:grid-cols-8 gap-4 max-w-6xl mx-auto">
            {secondRowIcons.map((number) => (
              <Button
                key={number}
                variant="ghost"
                className="p-2 h-auto hover:scale-105 transition-transform duration-200 hover:bg-gray-200"
                onClick={() => setSelectedSDG(number)}
              >
                <div className="w-35 h-28 rounded-lg overflow-hidden shadow-medium hover:shadow-strong transition-shadow duration-200">
                  <img src={sdgImages[number]} alt={`SDG ${number}`} className="w-full h-full object-cover" />
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Modal showing selected SDG details */}
        <Dialog open={selectedSDG !== null} onOpenChange={() => setSelectedSDG(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl text-primary">
                SDG {selectedSDG}: {selectedSDG && sdgData[selectedSDG]?.title}
              </DialogTitle>
            </DialogHeader>
            <div className="mt-4 space-y-4">
              {selectedSDG &&
                sdgData[selectedSDG]?.targets?.map((item, idx) => (
                  <div key={idx} className="border-l-4 border-primary pl-4">
                    <p className="font-semibold text-foreground text-lg mb-1">{item.target}</p>
                    <p className="text-muted-foreground leading-relaxed">{item.action}</p>
                  </div>
                ))}
            </div>
          </DialogContent>
        </Dialog>
      </section>
    </>
  );
};

export default IntroductionSection;
