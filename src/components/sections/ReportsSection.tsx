import { FileText, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Import PDF files
import ghgInventoryFY23 from '@/assets/reports/Featherlite_FL_GHG Emissions Report _FY23 - Final Version.pdf';
import ghgInventoryFY24 from '@/assets/reports/Featherlite - GHG Emissions Inventory Report 2024 - Final Version.pdf';
import ghgEmissionsFY25 from '@/assets/reports/GHG Emission Report FY 2025_Final Version.pdf';
import sustainabilityReport2025 from '@/assets/reports/Featherlite Sustainability Report 2025.pdf';
import sdgReportFY25 from '@/assets/reports/Featherlite SDGs Alignment - Sustainability Report FY25.pdf';
import sustainabilityPPTAug2025 from '@/assets/reports/Featherlite Sustainability PPT_August_2025.pdf';

const reportCategories = [
  {
    title: 'GHG Emissions Reports',
    description: '',
    reports: [
      { name: 'GHG Emissions Inventory Report - FY23', file: ghgInventoryFY23 },
      { name: 'GHG Emissions Inventory Report - FY24', file: ghgInventoryFY24 },
      { name: 'GHG Emissions Inventory Report - FY25', file: ghgEmissionsFY25 },
    ],
  },
  {
    title: 'Sustainability Reports',
    description: '',
    reports: [{ name: 'Sustainability Report - FY25', file: sustainabilityReport2025 }],
  },
  {
    title: 'SDG Reports',
    description: '',
    reports: [{ name: 'United Nations SDG Report – FY25', file: sdgReportFY25 }],
  },
  {
    title: 'Sustainability Presentations',
    description: '',
    reports: [{ name: 'Featherlite Furniture Sustainability Presentation', file: sustainabilityPPTAug2025 }],
  },
];

const standards = [
  {
    title: 'GRI Standards',
    description: 'Global Reporting Initiative compliance',
    icon: FileText,
  },
  {
    title: 'CDP Disclosure',
    description: 'Carbon Disclosure Project participant',
    icon: FileText,
  },
  {
    title: 'TCFD',
    description: 'Task Force on Climate-related Financial Disclosures',
    icon: FileText,
  },
  {
    title: 'UN SDGs',
    description: 'Sustainable Development Goals alignment',
    icon: FileText,
  },
];

const ReportsSection = () => {
  const handleContactClick = () => {
    const confirmed = window.confirm(
      'Do you want to send an email to greenoffice@featherlitefurniture.com?'
    );
    if (confirmed) {
      window.location.href = 'mailto:greenoffice@featherlitefurniture.com';
    }
  };

  return (
    <section id="reports" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">Reports & Disclosures</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Openness and accountability are central to our sustainability journey. Here you can access
            our most recent disclosures, reports, and presentations.
          </p>
        </div>

        {/* Report Categories */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {reportCategories.map((category, index) => (
            <Card
              key={category.title}
              className="bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground">{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {category.reports.map((report) => (
                    <a
                      key={report.name}
                      href={report.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block py-3 px-4 bg-background rounded-lg shadow-soft hover:bg-primary/10 transition-colors text-primary font-medium text-base"
                    >
                      {report.name}
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Reporting Standards & Frameworks */}
        <div className="mb-16">
          <div className="mx-auto rounded-2xl shadow-strong bg-gradient-to-r from-[#6FA842] to-[#A4D974] p-10">
            <h3 className="text-2xl font-semibold text-white text-center mb-8">Reporting Standards & Frameworks</h3>
            <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-8 md:gap-2">
              {standards.map((item, idx) => (
                <div key={idx} className="flex-1 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-3">
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-white/80">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="text-center mt-0">
          <div className="max-w-3xl mx-auto bg-gradient-card p-8 rounded-2xl shadow-medium">
            <h3 className="text-2xl font-semibold text-foreground mb-4">Questions About Our Reporting?</h3>
            <p className="text-muted-foreground mb-6">
              We welcome feedback and questions about our sustainability reporting. Contact our sustainability team
              for more information or specific inquiries.
            </p>
            <Button
              onClick={handleContactClick}
              className="bg-gradient-to-r from-[#6FA842] to-[#A4D974] hover:from-[#5e9138] hover:to-[#8ecb61] text-white font-semibold px-8 py-4 rounded-lg text-lg flex items-center gap-2 mx-auto transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"


            >
              <ExternalLink className="h-5 w-5" />
              Contact Sustainability Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportsSection;
