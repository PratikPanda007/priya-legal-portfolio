
import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1
              className="text-5xl lg:text-6xl font-bold mb-6 leading-tight font-cinzel text-[#7B3F00]"
            >
              {/* bg-gradient-to-r from-[#FFD700] via-[#00BFFF] to-[#abff1b] */}
              {/* bg-clip-text text-transparent */}
              Priya <span>Banerjee</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-600 mb-6 font-medium"
            style={{"color": "#895129"}}
            >
              Legal Professional | Business Law | Corporate Advisory | Litigation Support
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl">
              LLM graduate in Business Law with over 3.5 years of specialized experience as a Legal Apprentice at the Calcutta High Court. Expertise in corporate law, contract drafting, and regulatory compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="/PRIYA BANERJEE_Legal Apprentice_4_yoe.pdf"
                download="PRIYA BANERJEE_Legal Apprentice_4_yoe.pdf"
                className="bg-blue-900 text-white px-8 py-4 rounded-md text-lg font-semibold hover:bg-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-md text-lg font-semibold hover:bg-blue-900 hover:text-white transition-all duration-300"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center shadow-2xl">
                <div className="w-72 h-72 lg:w-88 lg:h-88 rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <img 
                    src="/Priya1.jpeg"
                    alt="Priya Banerjee - Legal Professional"
                    className="w-full h-full object-cover rounded-full image_fit"
                  />
                </div>
              </div>
              {/* <div className="absolute -bottom-4 -right-4 bg-blue-900 text-white p-3 rounded-full shadow-lg">
                <ArrowDown size={24} />
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
