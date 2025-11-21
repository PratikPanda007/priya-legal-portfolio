
import CertificateDialog from "./CertificateDialog";

const Education = () => {
  const education = [
    {
      degree: "Master of Laws (LLM)",
      specialization: "Business Law",
      institution: "Amity University",
      year: "2021-2022",
      grade: "First Class with Distinction",
      description: "Specialized in corporate and commercial law with focus on M&A, contract law, and regulatory compliance.",
      coursework: ["Corporate Governance", "Mergers & Acquisitions", "International Commercial Law", "Securities Regulation", "Contract Law", "Competition Law"]
    },
    {
      degree: "Bachelor of Arts & Bachelor of Laws (BA LLB)",
      specialization: "Integrated Law Program",
      institution: "University of Calcutta",
      year: "2016-2021",
      grade: "First Class",
      description: "Comprehensive 5-year integrated program covering both legal and liberal arts education with strong foundation in Indian law.",
      coursework: ["Constitutional Law", "Criminal Law", "Civil Procedure", "Corporate Law", "Property Law", "Family Law"]
    }
  ];

  const certifications = [
    {
      title: "Corporate Law Specialization",
      provider: "Coursera - University of Illinois",
      year: "2023",
      grade: "Certificate of Completion",
      description: "Advanced specialization in corporate law covering corporate finance, mergers & acquisitions, and securities regulation.",
      coursework: ["Corporate Finance", "M&A", "Securities Law", "Corporate Governance", "Business Ethics"]
    },
    {
      title: "Commercial Law Certificate",
      provider: "Coursera - University of Pennsylvania",
      year: "2023",
      grade: "Certificate with Honors",
      description: "Comprehensive certification in commercial law focusing on contract law, commercial transactions, and business ethics.",
      coursework: ["Contract Law", "Commercial Transactions", "Business Ethics", "International Trade Law", "Consumer Protection"]
    },
    {
      title: "Legal Research & Writing",
      provider: "Indian Law Institute",
      year: "2022",
      grade: "Advanced Certificate",
      description: "Professional certification in legal research methodologies, academic writing, and case analysis techniques.",
      coursework: ["Legal Research", "Academic Writing", "Case Analysis", "Legal Citation", "Comparative Law"]
    }
  ];

  return (
    <section id="education" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Education & Certifications</h2>
          <div className="w-24 h-1 bg-blue-900 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Strong academic foundation in legal studies complemented by specialized certifications in corporate and commercial law.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-slate-800 mb-8 text-center">Academic Qualifications</h3>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h4 className="text-2xl font-bold text-slate-800">{edu.degree}</h4>
                        <p className="text-lg text-blue-900 font-semibold">{edu.specialization}</p>
                        <p className="text-slate-600">{edu.institution}</p>
                      </div>
                      <div className="mt-2 lg:mt-0 text-right">
                        <span className="bg-blue-100 text-blue-900 px-4 py-2 rounded-full font-semibold">
                          {edu.year}
                        </span>
                        <p className="text-slate-700 font-medium mt-2">{edu.grade}</p>
                      </div>
                    </div>
                    <p className="text-slate-600 mb-4 leading-relaxed">{edu.description}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-800 mb-3">Key Coursework:</h5>
                    <div className="space-y-2">
                      {edu.coursework.map((course, courseIndex) => (
                        <div key={courseIndex} className="flex items-center">
                          <div className="w-2 h-2 bg-blue-900 rounded-full mr-3"></div>
                          <span className="text-slate-600 text-sm">{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-slate-800 mb-8 text-center">Professional Certifications</h3>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h4 className="text-2xl font-bold text-slate-800">{cert.title}</h4>
                        <p className="text-lg text-blue-900 font-semibold">{cert.provider}</p>
                      </div>
                      <div className="mt-2 lg:mt-0 text-right">
                        <span className="bg-blue-100 text-blue-900 px-4 py-2 rounded-full font-semibold">
                          {cert.year}
                        </span>
                        <p className="text-slate-700 font-medium mt-2">{cert.grade}</p>
                        <CertificateDialog 
                          title={cert.title}
                          provider={cert.provider}
                          year={cert.year}
                        />
                      </div>
                    </div>
                    <p className="text-slate-600 mb-4 leading-relaxed">{cert.description}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-800 mb-3">Skills Gained:</h5>
                    <div className="space-y-2">
                      {cert.coursework.map((course, courseIndex) => (
                        <div key={courseIndex} className="flex items-center">
                          <div className="w-2 h-2 bg-blue-900 rounded-full mr-3"></div>
                          <span className="text-slate-600 text-sm">{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white p-8 rounded-xl text-center">
          <h3 className="text-2xl font-semibold mb-4">Commitment to Continuous Learning</h3>
          <p className="text-blue-100 max-w-3xl mx-auto">
            Staying current with evolving legal landscapes through ongoing professional development, industry seminars, and specialized training programs in corporate and commercial law.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
