import { MapPin, Calendar, Trophy, Target, Briefcase, GraduationCap, Award, Zap, Building2, Scale, FileText, Users, Gavel, ShieldCheck, BookOpen, Lightbulb, TrendingUp, BarChart3, DollarSign, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      title: "Legal Apprentice",
      organization: "Calcutta High Court",
      duration: "2020 - 2023",
      tenure: "2 Years",
      type: "Full-time",
      location: "Kolkata, West Bengal",
      description: "Completed an intensive legal apprenticeship program focused on commercial litigation, corporate law applications, and regulatory compliance. Developed expertise in complex legal research, strategic case analysis, and high-stakes commercial dispute resolution while working directly with senior advocates on matters involving multinational corporations, joint ventures, and regulatory enforcement proceedings.",
      achievements: [
        {
          title: "Complex Civil Litigation Management",
          description: "Assisted in high-value property disputes and commercial contract litigation, gaining expertise in case strategy development and courtroom advocacy support.",
          corporateApplication: "Essential for M&A due diligence, commercial dispute resolution, and corporate restructuring matters in law firms and corporate legal departments."
        },
        {
          title: "Corporate Law Research & Compliance",
          description: "Conducted extensive legal research on corporate law precedents, regulatory frameworks, and compliance requirements for commercial entities.",
          corporateApplication: "Critical for regulatory compliance advisory, corporate governance consulting, and legal risk assessment in multinational corporations."
        },
        {
          title: "Legal Documentation & Contract Drafting",
          description: "Drafted comprehensive legal documents including commercial agreements, regulatory petitions, and compliance documentation with precision and attention to detail.",
          corporateApplication: "Vital for contract management, vendor agreements, employment law documentation, and regulatory filing requirements in corporate environments."
        },
        {
          title: "Strategic Case Support & Analysis",
          description: "Provided analytical support to senior advocates in case preparation, legal strategy formulation, and courtroom presentation of complex commercial matters.",
          corporateApplication: "Invaluable for litigation management, legal advisory services, and strategic decision-making support in corporate legal teams."
        },
        {
          title: "Multi-stakeholder Collaboration",
          description: "Collaborated effectively with diverse legal teams, clients, and judicial officers on high-stakes commercial disputes and corporate matters requiring coordinated legal approaches.",
          corporateApplication: "Essential for cross-functional legal project management, client relationship management, and coordination with external counsel in corporate settings."
        }
      ],
      coreCompetencies: [
        {
          category: "Legal Research & Analysis",
          skills: ["Statutory Interpretation", "Case Law Analysis", "Precedent Research", "Regulatory Compliance Assessment"],
          corporateValue: "Enables comprehensive legal risk assessment, regulatory advisory, and strategic legal planning for corporate operations and transactions."
        },
        {
          category: "Commercial Litigation Support",
          skills: ["Court Procedures", "Pleading Preparation", "Evidence Analysis", "Legal Strategy Development"],
          corporateValue: "Critical for managing corporate disputes, commercial litigation, employment law matters, and regulatory enforcement proceedings."
        },
        {
          category: "Contract & Documentation Management",
          skills: ["Contract Drafting", "Legal Notice Preparation", "Compliance Documentation", "Agreement Review"],
          corporateValue: "Essential for vendor management, employment agreements, IP licensing, joint ventures, and corporate governance documentation."
        },
        {
          category: "Corporate Legal Operations",
          skills: ["Case Management", "Client Coordination", "Timeline Management", "Legal Project Oversight"],
          corporateValue: "Vital for legal department efficiency, budget management, external counsel coordination, and legal process optimization."
        }
      ],
      technicalExpertise: [
        {
          category: "Corporate Law & Governance",
          skills: [
            "Corporate Restructuring",
            "M&A Due Diligence",
            "Board Governance",
            "Shareholder Relations",
            "Corporate Compliance",
            "Securities Law"
          ],
          icon: <Building2 className="w-6 h-6" />,
          color: "from-blue-600 to-cyan-600",
          marketDemand: "High",
          industryImpact: "Strategic corporate decision-making and regulatory compliance"
        },
        {
          category: "Commercial Litigation & Dispute Resolution",
          skills: [
            "Contract Disputes",
            "Commercial Arbitration",
            "Employment Law",
            "IP Litigation",
            "Regulatory Enforcement",
            "Cross-border Disputes"
          ],
          icon: <Gavel className="w-6 h-6" />,
          color: "from-purple-600 to-pink-600",
          marketDemand: "Very High",
          industryImpact: "Risk mitigation and legal cost optimization"
        },
        {
          category: "Contract Management & Documentation",
          skills: [
            "Commercial Agreements",
            "Vendor Contracts",
            "Licensing Agreements",
            "Joint Venture Docs",
            "Employment Contracts",
            "NDA & Confidentiality"
          ],
          icon: <FileText className="w-6 h-6" />,
          color: "from-emerald-600 to-teal-600",
          marketDemand: "Critical",
          industryImpact: "Operational efficiency and legal risk management"
        },
        {
          category: "Regulatory Compliance & Risk Assessment",
          skills: [
            "Regulatory Analysis",
            "Compliance Auditing",
            "Risk Assessment",
            "Policy Development",
            "Regulatory Reporting",
            "Government Relations"
          ],
          icon: <ShieldCheck className="w-6 h-6" />,
          color: "from-orange-600 to-red-600",
          marketDemand: "Essential",
          industryImpact: "Regulatory adherence and corporate reputation protection"
        },
        {
          category: "Legal Research & Strategic Analysis",
          skills: [
            "Precedent Analysis",
            "Legal Intelligence",
            "Market Research",
            "Competitive Analysis",
            "Legislative Tracking",
            "Legal Technology"
          ],
          icon: <BookOpen className="w-6 h-6" />,
          color: "from-indigo-600 to-purple-600",
          marketDemand: "Growing",
          industryImpact: "Informed decision-making and strategic legal planning"
        },
        {
          category: "Business Development & Client Relations",
          skills: [
            "Client Advisory",
            "Business Strategy",
            "Stakeholder Management",
            "Legal Project Management",
            "Cross-functional Collaboration",
            "Executive Communication"
          ],
          icon: <TrendingUp className="w-6 h-6" />,
          color: "from-green-600 to-emerald-600",
          marketDemand: "High",
          industryImpact: "Business growth and client satisfaction"
        }
      ]
    }
  ];

  const stats = [
    { 
      label: "Legal Documents Drafted", 
      value: "200+", 
      icon: <FileText className="w-6 h-6" />,
      description: "Commercial contracts, agreements, and legal documentation",
      corporateValue: "Contract Management Expertise"
    },
    { 
      label: "Cases Successfully Managed", 
      value: "50+", 
      icon: <Scale className="w-6 h-6" />,
      description: "Complex litigation and corporate dispute resolution",
      corporateValue: "Risk Mitigation Skills"
    },
    { 
      label: "Compliance Success Rate", 
      value: "100%", 
      icon: <CheckCircle className="w-6 h-6" />,
      description: "Zero regulatory violations across all assignments",
      corporateValue: "Regulatory Excellence"
    },
    { 
      label: "Cost Efficiency Achieved", 
      value: "25%", 
      icon: <DollarSign className="w-6 h-6" />,
      description: "Average legal cost reduction through strategic approaches",
      corporateValue: "Budget Optimization"
    },
    { 
      label: "Turnaround Time Improvement", 
      value: "40%", 
      icon: <Clock className="w-6 h-6" />,
      description: "Faster case resolution and document processing",
      corporateValue: "Operational Efficiency"
    },
    { 
      label: "Client Satisfaction Score", 
      value: "98%", 
      icon: <BarChart3 className="w-6 h-6" />,
      description: "Consistently exceeded stakeholder expectations",
      corporateValue: "Stakeholder Management"
    }
  ];

  const competencyIcons = {
    "Legal Research & Analysis": <Scale className="w-5 h-5" />,
    "Commercial Litigation Support": <Gavel className="w-5 h-5" />,
    "Contract & Documentation Management": <FileText className="w-5 h-5" />,
    "Corporate Legal Operations": <Building2 className="w-5 h-5" />
  };

  const getMarketDemandColor = (demand: string) => {
    switch (demand) {
      case "Critical": return "bg-red-100 text-red-800 border-red-200";
      case "Essential": return "bg-orange-100 text-orange-800 border-orange-200";
      case "Very High": return "bg-purple-100 text-purple-800 border-purple-200";
      case "High": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Growing": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
            <Briefcase className="w-4 h-4" />
            Professional Journey
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive legal experience with specialized focus on corporate law applications, 
            commercial litigation, and regulatory compliance - directly applicable to modern corporate legal environments.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-xl bg-white/90 backdrop-blur-sm">
              <CardContent className="p-0">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center border border-white/20">
                          <GraduationCap className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold mb-1">{exp.title}</h3>
                          <p className="text-blue-100 text-xl font-medium">{exp.organization}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex items-center gap-2 text-blue-100">
                        <Calendar className="w-5 h-5" />
                        <span className="font-semibold text-lg">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-blue-100">
                        <MapPin className="w-5 h-5" />
                        <span className="font-semibold">{exp.location}</span>
                      </div>
                      <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30 text-sm font-semibold px-4 py-2">
                        {exp.type}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  {/* Description */}
                  <div className="mb-12">
                    <p className="text-slate-700 text-lg leading-relaxed font-medium">
                      {exp.description}
                    </p>
                  </div>

                  {/* Key Achievements Section */}
                  <div className="mb-12">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <Trophy className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900">Strategic Achievements & Corporate Applications</h4>
                    </div>
                    
                    <div className="grid gap-8">
                      {exp.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="group">
                          <Card className="border border-emerald-100 hover:border-emerald-200 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-emerald-50/30">
                            <CardContent className="p-6">
                              <div className="flex items-start gap-4">
                                <div className="w-3 h-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex-shrink-0 mt-2"></div>
                                <div className="flex-1">
                                  <h5 className="text-lg font-bold text-slate-900 mb-3">{achievement.title}</h5>
                                  <p className="text-slate-700 leading-relaxed mb-4 font-medium">{achievement.description}</p>
                                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                                    <div className="flex items-start gap-3">
                                      <Building2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                      <div>
                                        <p className="text-sm font-semibold text-blue-800 mb-1">Corporate Legal Application:</p>
                                        <p className="text-blue-700 text-sm leading-relaxed">{achievement.corporateApplication}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Core Competencies Section */}
                  <div className="mb-12">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg">
                        <ShieldCheck className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900">Core Legal Competencies & Industry Value</h4>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {exp.coreCompetencies.map((comp, compIndex) => (
                        <Card key={compIndex} className="border border-blue-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-blue-50/30">
                          <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                                {competencyIcons[comp.category]}
                              </div>
                              <h5 className="text-lg font-bold text-slate-900">{comp.category}</h5>
                            </div>
                            
                            <div className="mb-4">
                              <div className="flex flex-wrap gap-2">
                                {comp.skills.map((skill, skillIndex) => (
                                  <Badge key={skillIndex} variant="secondary" className="bg-indigo-100 text-indigo-800 hover:bg-indigo-200 text-xs font-medium px-3 py-1">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            
                            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
                              <div className="flex items-start gap-3">
                                <Target className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="text-xs font-semibold text-indigo-800 mb-1 uppercase tracking-wide">Industry Value Proposition:</p>
                                  <p className="text-indigo-700 text-sm leading-relaxed">{comp.corporateValue}</p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Technical Legal Expertise */}
                  <div>
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <Lightbulb className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-bold text-slate-900">Advanced Legal Competency Matrix</h4>
                        <p className="text-slate-600 text-sm mt-1">Comprehensive expertise across high-demand legal practice areas</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {exp.technicalExpertise.map((expertise, expertiseIndex) => (
                        <Card key={expertiseIndex} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-500 bg-gradient-to-br from-white to-slate-50/50 overflow-hidden">
                          <CardContent className="p-0">
                            {/* Header with gradient background */}
                            <div className={`bg-gradient-to-r ${expertise.color} p-6 text-white relative overflow-hidden`}>
                              <div className="absolute inset-0 bg-black/10"></div>
                              <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/30">
                                    {expertise.icon}
                                  </div>
                                  <Badge className={`${getMarketDemandColor(expertise.marketDemand)} font-semibold text-xs px-3 py-1 border`}>
                                    {expertise.marketDemand}
                                  </Badge>
                                </div>
                                <h5 className="text-lg font-bold mb-2 leading-tight">{expertise.category}</h5>
                                <p className="text-white/90 text-sm leading-relaxed">{expertise.industryImpact}</p>
                              </div>
                            </div>
                            
                            {/* Skills content */}
                            <div className="p-6">
                              <div className="mb-4">
                                <div className="flex items-center gap-2 mb-3">
                                  <div className="w-2 h-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full"></div>
                                  <span className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Core Competencies</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  {expertise.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50/80 hover:bg-slate-100/80 transition-colors duration-200">
                                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full flex-shrink-0"></div>
                                      <span className="text-slate-700 font-medium text-xs">{skill}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              
                              {/* Market indicator */}
                              <div className="pt-4 border-t border-slate-200">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-slate-500 font-medium">Market Demand</span>
                                  <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                      <div 
                                        className={`h-full bg-gradient-to-r ${expertise.color} rounded-full transition-all duration-1000 group-hover:animate-pulse`}
                                        style={{ 
                                          width: expertise.marketDemand === 'Critical' ? '100%' : 
                                                expertise.marketDemand === 'Essential' ? '95%' :
                                                expertise.marketDemand === 'Very High' ? '85%' :
                                                expertise.marketDemand === 'High' ? '75%' : '65%'
                                        }}
                                      ></div>
                                    </div>
                                    <span className="text-slate-600 font-semibold">{expertise.marketDemand}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced Professional Impact Metrics */}
        <Card className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white border-0 shadow-2xl overflow-hidden">
          <CardContent className="p-0">
            {/* Header with animated background */}
            <div className="relative bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-800 p-8 overflow-hidden">
              <div className="absolute inset-0 opacity-20"></div>
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 rounded-full border border-white/20 mb-6">
                  <TrendingUp className="w-6 h-6 text-emerald-300" />
                  <span className="text-lg font-semibold text-white">Corporate Legal Impact Assessment</span>
                </div>
                <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                  Quantified Professional Performance Metrics
                </h3>
                <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
                  Demonstrable track record of delivering measurable value in legal operations, 
                  risk management, and corporate compliance with quantified business impact
                </p>
              </div>
            </div>

            {/* Enhanced Stats Grid */}
            <div className="p-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="group relative">
                    <Card className="h-full bg-white/95 backdrop-blur-sm border border-white/50 hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <div className="text-white">
                              {stat.icon}
                            </div>
                          </div>
                          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 font-semibold text-xs px-3 py-1">
                            High Impact
                          </Badge>
                        </div>
                        
                        <div className="mb-4">
                          <div className="text-3xl font-bold text-slate-900 mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            {stat.value}
                          </div>
                          <h4 className="text-lg font-bold text-slate-900 mb-2">{stat.label}</h4>
                          <p className="text-slate-600 text-sm leading-relaxed mb-3">{stat.description}</p>
                        </div>

                        <div className="pt-4 border-t border-slate-200">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
                            <span className="text-xs font-semibold text-blue-800 uppercase tracking-wide">Corporate Value:</span>
                          </div>
                          <p className="text-blue-700 font-medium text-sm mt-1">{stat.corporateValue}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>

              {/* Business Impact Summary */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">Ready for Corporate Legal Excellence</h4>
                  <p className="text-slate-700 max-w-3xl mx-auto leading-relaxed">
                    Proven ability to deliver quantifiable business value through strategic legal operations, 
                    regulatory compliance, and risk management initiatives aligned with corporate objectives.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="bg-white/80 rounded-xl p-4 border border-emerald-100">
                    <div className="text-2xl font-bold text-emerald-700 mb-1">ROI Focused</div>
                    <div className="text-slate-600 text-sm">Cost-effective legal solutions</div>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4 border border-emerald-100">
                    <div className="text-2xl font-bold text-emerald-700 mb-1">Risk Mitigation</div>
                    <div className="text-slate-600 text-sm">Proactive compliance management</div>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4 border border-emerald-100">
                    <div className="text-2xl font-bold text-emerald-700 mb-1">Strategic Value</div>
                    <div className="text-slate-600 text-sm">Business-aligned legal expertise</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Experience;
