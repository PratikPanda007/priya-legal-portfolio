
import VisitingCard from "./VisitingCard";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4 primaryBrown">About Me</h2>
          <div className="w-24 h-1 bg-blue-900 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 lightBrown">Professional Background</h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              As a dedicated Legal Professional with an LLM in Business Law, I bring over 3.5 years of specialized experience gained through my tenure as a Legal Apprentice at the prestigious Calcutta High Court. My academic foundation from Amity University, combined with practical court experience, has equipped me with a comprehensive understanding of both theoretical and applied aspects of business law.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              My expertise spans across multiple domains of corporate and commercial law, with particular strength in contract drafting, litigation support, regulatory compliance, and comprehensive legal research. I have successfully handled complex legal matters while maintaining the highest standards of professionalism and client service.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3 brownText">Core Specializations</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• Contract Drafting & Review</li>
                  <li>• Corporate Litigation Support</li>
                  <li>• Regulatory Compliance</li>
                  <li>• Legal Research & Analysis</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3 brownText">Client Relations</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• Strategic Legal Advisory</li>
                  <li>• Client Communication</li>
                  <li>• Case Management</li>
                  <li>• Documentation Support</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-br from-blue-50 to-slate-50 p-8 rounded-xl">
              <h3 className="text-2xl font-semibold text-slate-800 mb-6 primaryBrown">Professional Philosophy</h3>
              <blockquote className="text-lg text-slate-700 italic mb-6 leading-relaxed">
                "Excellence in legal practice stems from the perfect blend of rigorous academic training, practical experience, and unwavering commitment to ethical standards. Every case is an opportunity to deliver justice and create value for clients."
              </blockquote>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-900 rounded-full mr-4"></div>
                  <span className="text-slate-700">Precision in Legal Documentation</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-900 rounded-full mr-4"></div>
                  <span className="text-slate-700">Strategic Problem-Solving Approach</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-900 rounded-full mr-4"></div>
                  <span className="text-slate-700">Commitment to Client Success</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-900 rounded-full mr-4"></div>
                  <span className="text-slate-700">Continuous Legal Education</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <VisitingCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
