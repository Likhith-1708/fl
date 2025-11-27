import { Shield, FileText, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Import PDF files
import chemicalManagementPDF from '@/assets/policy/Chemical management policy.pdf';
import designPolicyPDF from '@/assets/policy/Design policy.pdf';
import energyPolicyPDF from '@/assets/policy/EnMS Policy - v3 - Appr.pdf'; // assumed
import guidelinesSuppliersPDF from '@/assets/policy/Guidelines for Suppliers V2.pdf';
import inclusivenessPolicyPDF from '@/assets/policy/Inclusiveness policy.pdf';
import durabilityPolicyPDF from '@/assets/policy/policy on design for durability and upgradability.pdf';
import qualityEnvOHSPolicyPDF from '@/assets/policy/FP - Integrated Management System Manual - Policy.pdf';
import reductionCOCPDF from '@/assets/policy/Redcution Strategy for COC.pdf';
import socialResponsibilityPDF from '@/assets/policy/Social Responsibility Policy.pdf';
import solidWastePDF from '@/assets/policy/Solid waste Diversion goal.pdf';
import transportationPDF from '@/assets/policy/Transportation policy FOS Hejjalla.pdf';
import siteManagementPDF from '@/assets/policy/Site Management Policy-2019.pdf';
import integratedManagementPDF from '@/assets/policy/FP - Integrated Management System Manual - Policy.pdf';
import sustainabilityPDF from '@/assets/policy/Sustainability Policy _ Featherlite - FINAL.pdf';

const policiesMap = {
  "Chemical management policy": chemicalManagementPDF,
  "Design Policy": designPolicyPDF,
  "Energy Policy": energyPolicyPDF,
  "Guidelines for Suppliers": guidelinesSuppliersPDF,
  "Policy on Inclusiveness": inclusivenessPolicyPDF,
  "Policy for Design on Durability & Upgradability": durabilityPolicyPDF,
  "Quality, Environmental and Occupational Health & Safety Policy": qualityEnvOHSPolicyPDF,
  "Strategy for Reduction in Chemicals of Concern(s)": reductionCOCPDF,
  "Social Responsibility Policycs": socialResponsibilityPDF,
  "Solid Waste Diversion Goal": solidWastePDF,
  "Transportation Policy": transportationPDF,
  "Site Management Policy": siteManagementPDF,
  "Integrated Management System - Policy": integratedManagementPDF,
  "Sustainability Policy": sustainabilityPDF,
};

const governancePillars = [
  {
    title: "Transparency & Accountability",
    description: "Open communication and responsible decision-making across all levels of the organization.",
    examples: [
      "Regular sustainability reporting and disclosure",
      "Stakeholder engagement and feedback mechanisms",
      "Independent audits and third-party certifications"
    ]
  },
  {
    title: "Ethical Business Practices",
    description: "Conducting business with integrity and respect for all stakeholders and communities.",
    examples: [
      "Anti-corruption and anti-bribery policies",
      "Fair trade and supplier ethical standards",
      "Whistleblower protection and grievance systems"
    ]
  },
  {
    title: "Risk Management & Compliance",
    description: "Proactive identification and management of environmental, social, and governance risks.",
    examples: [
      "Environmental risk assessment and mitigation",
      "Legal and regulatory compliance monitoring",
      "Business continuity and crisis management"
    ]
  },
  {
    title: "Leadership & Oversight",
    description: "A dedicated sustainability and governance team ensures integration across the business. Regular reviews at the leadership level hold us accountable for meeting our targets, and for raising the bar year after year.",
    examples: []
  }
];

const policies = Object.keys(policiesMap);

const GovernanceSection = () => {
  return (
    <section id="governance" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Governance & Policies
          </h2>
          <p className="text-xl text-muted-foreground">
            Built on Trust, Guided by Integrity
          </p>
          <p className="text-xl text-muted-foreground">
            Sustainability at Featherlite is anchored in strong governance. Behind every product and every initiative lies a framework of policies, codes, and checks that ensure we act responsibly and transparently.
          </p>
        </div>

        {/* Governance Pillars 2x2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {governancePillars.map((pillar, index) => (
            <Card 
              key={pillar.title}
              className="bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {pillar.title}
                </CardTitle>
                <p className="text-muted-foreground">
                  {pillar.description}
                </p>
              </CardHeader>
              {pillar.examples.length > 0 && (
                <CardContent>
                  <ul className="space-y-3">
                    {pillar.examples.map((example, exampleIndex) => (
                      <li 
                        key={exampleIndex} 
                        className="flex items-start text-sm text-muted-foreground"
                      >
                        <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Policies Section */}
        <div className="bg-gradient-card p-8 rounded-2xl shadow-medium">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Policies That Protect
            </h3>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              We have dedicated policies across multiple dimensions. These policies are not just documents, they are action blueprints applied daily across our value chain.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {policies.map((policy, index) => (
              <a
                key={policy}
                href={policiesMap[policy]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-3 bg-background rounded-lg shadow-soft animate-scale-in hover:bg-primary/10 transition-colors duration-300"
                style={{ animationDelay: `${index * 0.03}s` }}
                aria-label={`Open ${policy} policy document`}
              >
                <FileText className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                <span className="text-sm text-foreground font-medium">{policy}</span>
              </a>
            ))}
          </div>

          
        </div>

        {/* Governance Commitment */}
        <div className="mt-16">
          <div className="p-8 rounded-2xl shadow-strong text-white text-center bg-gradient-to-r from-[#6FA842] to-[#A4D974]">
            <h3 className="text-2xl font-semibold mb-6">
              Our Governance Commitment
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-white/90">Policy Compliance</div>
                <div className="text-sm text-white/70 mt-2">
                  Across all operations and facilities
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">Annual</div>
                <div className="text-white/90">Third-Party Audits</div>
                <div className="text-sm text-white/70 mt-2">
                  Independent verification and assessment
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">14</div>
                <div className="text-white/90">Active Policies</div>
                <div className="text-sm text-white/70 mt-2">
                  Covering all aspects of sustainability
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Future Vision */}
        <div className="text-center mt-16">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Evolving Governance for a Sustainable Future
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our governance framework is not static—it evolves with changing stakeholder expectations, 
              regulatory requirements, and industry best practices. We are committed to continuous 
              improvement in our governance approach, ensuring that we remain accountable, transparent, 
              and effective in delivering on our sustainability commitments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GovernanceSection;
