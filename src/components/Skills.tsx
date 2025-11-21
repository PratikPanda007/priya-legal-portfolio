
import { Code, Scale, Users, FileText, Shield, Lightbulb, Clock, Target } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Corporate & Commercial Law",
      icon: <Scale className="w-8 h-8 text-[#2E191B]" />,
      description: "Comprehensive expertise in business law and corporate governance",
      skills: [
        "Corporate Law",
        "M&A Transactions", 
        "Contract Law",
        "Joint Ventures"
      ]
    },
    {
      title: "Legal Research & Compliance",
      icon: <FileText className="w-8 h-8 text-[#2E191B]" />,
      description: "Advanced research methodologies and regulatory expertise",
      skills: [
        "Legal Research",
        "Regulatory Compliance",
        "Policy Analysis", 
        "Risk Assessment"
      ]
    },
    {
      title: "Litigation & Advisory",
      icon: <Shield className="w-8 h-8 text-[#2E191B]" />,
      description: "Strategic litigation management and client advisory services",
      skills: [
        "Litigation Management",
        "Client Advisory",
        "Legal Drafting",
        "Case Strategy"
      ]
    }
  ];

  const coreCompetencies = [
    { name: "Strategic Thinking", icon: <Target className="w-5 h-5" /> },
    { name: "Client Communication", icon: <Users className="w-5 h-5" /> },
    { name: "Analytical Problem Solving", icon: <Lightbulb className="w-5 h-5" /> },
    { name: "Attention to Detail", icon: <FileText className="w-5 h-5" /> },
    { name: "Time Management", icon: <Clock className="w-5 h-5" /> },
    { name: "Team Collaboration", icon: <Users className="w-5 h-5" /> }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4 primaryBrown">Professional Expertise</h2>
          <div className="w-24 h-1 Brownunderline mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Specialized legal expertise built through comprehensive academic foundation and hands-on experience in dynamic corporate environments.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-xl bg-slate-50 group-hover:bg-slate-100 transition-colors duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 ml-4 primaryBrown">{category.title}</h3>
              </div>
              
              <p className="text-slate-600 mb-6 leading-relaxed lightBrown">
                {category.description}
              </p>
              
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="flex items-center p-3 rounded-lg bg-slate-50 hover:bg-blue-50 transition-colors duration-300 group "
                  >
                    <div className="w-2 h-2 brownBullet rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-slate-700 font-medium ">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-lg border border-slate-100">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Core Competencies</h3>
            <p className="text-slate-600">Essential skills that drive exceptional legal service delivery</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coreCompetencies.map((competency, index) => (
              <div 
                key={index} 
                className="flex items-center p-4 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 transition-all duration-300 hover:scale-105 group cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-white shadow-sm group-hover:shadow-md transition-shadow duration-300 text-slate-600">
                  {competency.icon}
                </div>
                <span className="ml-3 font-semibold text-slate-700 group-hover:text-slate-800 transition-colors duration-300">
                  {competency.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
