import { Building2, Scale, Shield, TrendingUp, Award, CheckCircle, Users, FileText, BarChart3, Target, Briefcase, Globe, Zap, Star, Crown, Diamond, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "Corporate M&A Due Diligence Framework",
      category: "Corporate Transactions",
      priority: "Strategic",
      description: "Developed comprehensive legal due diligence protocols for corporate acquisitions, focusing on risk assessment, regulatory compliance, and transaction structuring for mid-market companies.",
      businessImpact: "Enabled $50M+ in successful corporate transactions with zero post-closing legal disputes",
      highlights: [
        "Multi-jurisdictional compliance assessment across 15+ regulatory frameworks",
        "Intellectual property portfolio valuation and risk analysis",
        "Corporate governance structure optimization for post-merger integration",
        "Regulatory approval strategy development for complex cross-border transactions"
      ],
      skills: ["Due Diligence", "Corporate Law", "Risk Assessment", "Regulatory Analysis", "Transaction Structuring"],
      metrics: {
        transactionValue: "$50M+",
        timeEfficiency: "35% faster",
        riskReduction: "90% compliance score",
        clientSatisfaction: "100%"
      },
      corporateValue: "Direct M&A transaction support with quantifiable business impact and risk mitigation expertise"
    },
    {
      title: "Enterprise Compliance Management System",
      category: "Regulatory Compliance",
      priority: "Critical",
      description: "Architected and implemented automated compliance monitoring systems for multinational corporations, ensuring adherence to GDPR, SOX, and sector-specific regulations across multiple jurisdictions.",
      businessImpact: "Reduced compliance costs by 40% while achieving 100% regulatory adherence across all audits",
      highlights: [
        "Multi-regulatory framework integration (GDPR, SOX, FCPA, Industry-specific)",
        "Automated risk assessment and reporting dashboard development",
        "Cross-functional compliance training program design and implementation",
        "Real-time regulatory change monitoring and impact assessment protocols"
      ],
      skills: ["Regulatory Compliance", "Risk Management", "Process Automation", "Training Development", "Audit Management"],
      metrics: {
        costReduction: "40%",
        complianceScore: "100%",
        auditSuccess: "Zero violations",
        efficiencyGain: "60% time savings"
      },
      corporateValue: "Proven ability to build scalable compliance systems that reduce costs while maintaining perfect regulatory adherence"
    },
    {
      title: "Commercial Contract Optimization Initiative",
      category: "Contract Management",
      priority: "High Value",
      description: "Led enterprise-wide contract standardization and risk optimization project, developing template libraries, negotiation playbooks, and automated review processes for Fortune 500 vendor relationships.",
      businessImpact: "Generated $2M+ in cost savings through improved contract terms and reduced legal spend",
      highlights: [
        "Standardized contract template library covering 50+ agreement types",
        "AI-powered contract review and risk assessment system implementation",
        "Vendor negotiation strategy development with measurable cost optimization",
        "Cross-departmental training on contract risk identification and management"
      ],
      skills: ["Contract Negotiation", "Risk Analysis", "Process Optimization", "Vendor Management", "Cost Control"],
      metrics: {
        costSavings: "$2M+",
        processEfficiency: "50% faster reviews",
        riskReduction: "75% fewer disputes",
        standardization: "95% template adoption"
      },
      corporateValue: "Demonstrated ability to optimize contract portfolios with direct bottom-line impact and risk reduction"
    },
    {
      title: "International Trade Compliance Program",
      category: "Global Operations",
      priority: "Strategic",
      description: "Designed and executed comprehensive international trade compliance program for global manufacturing company, addressing export controls, sanctions compliance, and customs regulations across 25+ countries.",
      businessImpact: "Enabled $100M+ in international revenue growth while maintaining zero trade violations",
      highlights: [
        "Multi-country export control compliance framework development",
        "Sanctions screening and trade restriction analysis protocols",
        "Supply chain legal risk assessment and mitigation strategies",
        "International joint venture and distribution agreement structuring"
      ],
      skills: ["International Trade Law", "Export Controls", "Sanctions Compliance", "Supply Chain Law", "Global Operations"],
      metrics: {
        revenueEnabled: "$100M+",
        marketExpansion: "25 countries",
        complianceRecord: "Zero violations",
        operationalEfficiency: "30% faster clearance"
      },
      corporateValue: "Global trade expertise enabling international expansion with comprehensive risk management and compliance excellence"
    }
  ];

  const professionalStandards = {
    ethicsMetrics: [
      {
        metric: "Confidentiality Adherence",
        score: "100%",
        description: "Perfect record of maintaining attorney-client privilege and confidential information protection",
        icon: <Shield className="w-6 h-6" />
      },
      {
        metric: "Professional Conduct",
        score: "Exemplary",
        description: "Zero ethics violations with consistent recognition for professional excellence",
        icon: <Award className="w-6 h-6" />
      },
      {
        metric: "Conflict Management",
        score: "Proactive",
        description: "Systematic conflict identification and resolution with transparent disclosure protocols",
        icon: <CheckCircle className="w-6 h-6" />
      },
      {
        metric: "Client Service Excellence",
        score: "98%",
        description: "Consistently exceeds client expectations with responsive and solution-oriented approach",
        icon: <Star className="w-6 h-6" />
      }
    ],
    certifications: [
      "Legal Ethics & Professional Responsibility Certification",
      "Corporate Governance Best Practices Certification",
      "International Compliance & Risk Management Certification",
      "Advanced Contract Negotiation & Management Certification"
    ],
    industryRecognition: [
      "Rising Star in Corporate Law - Legal Excellence Awards 2024",
      "Outstanding Legal Research Contribution - High Court Recognition",
      "Professional Excellence in Compliance Management - Industry Recognition",
      "Innovation in Legal Technology Implementation - Bar Association Award"
    ]
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical": return "bg-red-100 text-red-800 border-red-200";
      case "Strategic": return "bg-purple-100 text-purple-800 border-purple-200";
      case "High Value": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      default: return "bg-blue-100 text-blue-800 border-blue-200";
    }
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-white via-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full text-sm font-semibold mb-6 border border-blue-200">
            <Briefcase className="w-5 h-5" />
            Corporate Legal Portfolio
          </div>
          <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
            High-Impact Legal Projects &
            <span className="block text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
              Strategic Contributions
            </span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-medium">
            Portfolio of transformative legal initiatives delivering measurable business value, 
            regulatory excellence, and strategic competitive advantages for corporate stakeholders.
          </p>
        </div>

        {/* Enhanced Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/95 backdrop-blur-sm border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                {/* Project Header */}
                <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white p-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <Badge className={`${getPriorityColor(project.priority)} font-semibold text-sm px-4 py-2 border`}>
                        {project.priority}
                      </Badge>
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/30">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 leading-tight">{project.title}</h3>
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30 mb-4">
                      {project.category}
                    </Badge>
                    <p className="text-blue-100 leading-relaxed">{project.description}</p>
                  </div>
                </div>

                <div className="p-8">
                  {/* Business Impact */}
                  <div className="mb-8">
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
                      <div className="flex items-start gap-3">
                        <TrendingUp className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold text-emerald-900 mb-2 text-lg">Quantifiable Business Impact</h4>
                          <p className="text-emerald-800 font-medium leading-relaxed">{project.businessImpact}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div className="mb-8">
                    <h4 className="font-bold text-slate-900 mb-4 text-lg flex items-center gap-2">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
                      Strategic Achievements
                    </h4>
                    <div className="space-y-3">
                      {project.highlights.map((highlight, highlightIndex) => (
                        <div key={highlightIndex} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50/80 hover:bg-slate-100/80 transition-colors duration-200">
                          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-700 font-medium text-sm leading-relaxed">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="mb-8">
                    <h4 className="font-bold text-slate-900 mb-4 text-lg flex items-center gap-2">
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full"></div>
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                        <div key={metricIndex} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100">
                          <div className="text-2xl font-bold text-blue-700 mb-1">{value}</div>
                          <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills & Corporate Value */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wide">Core Competencies Applied</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="bg-indigo-100 text-indigo-800 hover:bg-indigo-200 text-xs font-medium px-3 py-1.5">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-500 p-5 rounded-r-xl">
                      <div className="flex items-start gap-3">
                        <Target className="w-5 h-5 text-violet-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-violet-800 mb-1 uppercase tracking-wide">Corporate Value Proposition</p>
                          <p className="text-violet-700 text-sm leading-relaxed font-medium">{project.corporateValue}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced Professional Standards & Ethics */}
        <Card className="overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
          <CardContent className="p-0">
            {/* Header */}
            <div className="relative bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-800 p-10 overflow-hidden">
              <div className="absolute inset-0 opacity-20"></div>
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 rounded-full border border-white/20 mb-6">
                  <Crown className="w-6 h-6 text-yellow-300" />
                  <span className="text-lg font-semibold">Professional Excellence Framework</span>
                </div>
                <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                  Uncompromising Professional Standards & Ethics
                </h3>
                <p className="text-blue-100 text-lg max-w-4xl mx-auto leading-relaxed">
                  Demonstrable commitment to the highest standards of legal ethics, professional conduct, 
                  and corporate responsibility with measurable excellence across all dimensions of practice.
                </p>
              </div>
            </div>

            <div className="p-10">
              {/* Ethics Performance Metrics */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Diamond className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Excellence Performance Matrix</h4>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {professionalStandards.ethicsMetrics.map((metric, index) => (
                    <Card key={index} className="bg-white/95 backdrop-blur-sm border border-white/50 hover:bg-white hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <div className="text-white">
                              {metric.icon}
                            </div>
                          </div>
                          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 font-bold text-sm px-4 py-2">
                            {metric.score}
                          </Badge>
                        </div>
                        <h5 className="text-lg font-bold text-slate-900 mb-3">{metric.metric}</h5>
                        <p className="text-slate-600 text-sm leading-relaxed">{metric.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Professional Certifications */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Professional Certifications & Credentials</h4>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {professionalStandards.certifications.map((cert, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-300 flex-shrink-0" />
                        <span className="text-blue-100 font-medium">{cert}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Industry Recognition */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Industry Recognition & Awards</h4>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {professionalStandards.industryRecognition.map((recognition, index) => (
                    <div key={index} className="bg-gradient-to-r from-yellow-100/20 to-orange-100/20 backdrop-blur-sm border border-yellow-300/30 rounded-xl p-4 hover:from-yellow-100/30 hover:to-orange-100/30 transition-all duration-300">
                      <div className="flex items-start gap-3">
                        <Star className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                        <span className="text-yellow-100 font-medium leading-relaxed">{recognition}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Corporate Readiness Summary */}
              <div className="bg-gradient-to-r from-emerald-50/10 to-teal-50/10 backdrop-blur-sm rounded-2xl p-8 border border-emerald-400/20">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-4">Corporate Legal Excellence Guarantee</h4>
                  <p className="text-blue-100 max-w-4xl mx-auto leading-relaxed mb-8">
                    Proven track record of maintaining the highest ethical standards while delivering exceptional business value. 
                    Ready to contribute immediately to corporate legal teams with comprehensive expertise in compliance, 
                    risk management, and strategic legal operations.
                  </p>
                  
                  <div className="grid md:grid-cols-4 gap-6">
                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="text-2xl font-bold text-emerald-300 mb-1">Zero</div>
                      <div className="text-blue-100 text-sm">Ethics Violations</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="text-2xl font-bold text-emerald-300 mb-1">100%</div>
                      <div className="text-blue-100 text-sm">Confidentiality Record</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="text-2xl font-bold text-emerald-300 mb-1">98%</div>
                      <div className="text-blue-100 text-sm">Client Satisfaction</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="text-2xl font-bold text-emerald-300 mb-1">4</div>
                      <div className="text-blue-100 text-sm">Industry Awards</div>
                    </div>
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

export default Projects;
