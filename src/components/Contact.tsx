
import { Mail, Phone, Linkedin, Download, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-blue-900 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Ready to discuss legal opportunities or collaborate on challenging projects. Let's connect and explore how my expertise can contribute to your organization's success.
          </p>
        </div>

        <div className="grid gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold text-slate-800 mb-8">Contact Information</h3>
            
           <div className="flex flex-wrap gap-4 md:gap-[15px]">
              <div className="flex items-center">
                <div className="bg-blue-900 text-white p-3 rounded-lg mr-4">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Email</h4>
                  <a
                    href="mailto:durgapriya6.banerjee@gmail.com"
                    className="text-blue-900 hover:text-blue-700 transition-colors"
                  >
                    durgapriya6.banerjee@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center">
                <div className="bg-blue-900 text-white p-3 rounded-lg mr-4">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Phone</h4>
                  <p className="text-slate-600">+91 98xxx xxxxx</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="bg-blue-900 text-white p-3 rounded-lg mr-4">
                  <Linkedin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">LinkedIn</h4>
                  <a
                    href="https://www.linkedin.com/in/adv-priya-banerjee-4258452b2/"
                    className="text-blue-900 hover:text-blue-700 transition-colors"
                    target="_blank"
                  >
                    linkedin.com/in/priya-banerjee
                  </a>
                </div>
              </div>

              <div className="flex items-center">
                <div className="bg-blue-900 text-white p-3 rounded-lg mr-4">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Location</h4>
                  <p className="text-slate-600">Kolkata, West Bengal, India</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="/PRIYA BANERJEE_Legal Apprentice_4_yoe.pdf"
                download="PRIYA BANERJEE_Legal Apprentice_4_yoe.pdf"
                className="inline-flex items-center bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                <Download size={20} className="mr-2" />
                Download Resume (PDF)
              </a>
            </div>

            <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
              <h4 className="font-semibold text-slate-800 mb-4">Professional Interests</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h5 className="font-medium text-slate-700 mb-2">Practice Areas:</h5>
                  <ul className="space-y-1 text-slate-600">
                    <li>• Corporate Law</li>
                    <li>• M&A Transactions</li>
                    <li>• Contract Law</li>
                    <li>• Compliance</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-slate-700 mb-2">Industries:</h5>
                  <ul className="space-y-1 text-slate-600">
                    <li>• Financial Services</li>
                    <li>• Technology</li>
                    <li>• Manufacturing</li>
                    <li>• Startups</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="hidden">
            <h3 className="text-2xl font-semibold text-slate-800 mb-8">Send a Message</h3>
            
            <form className="bg-white p-8 rounded-xl shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="firstName" className="block text-slate-700 font-medium mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-slate-700 font-medium mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-slate-700 font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="organization" className="block text-slate-700 font-medium mb-2">
                  Organization
                </label>
                <input
                  type="text"
                  id="organization"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="subject" className="block text-slate-700 font-medium mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="career">Career Opportunity</option>
                  <option value="consultation">Legal Consultation</option>
                  <option value="collaboration">Professional Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-slate-700 font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-900 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Testimonial Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white p-8 rounded-xl">
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-6">Professional Recommendation</h3>
            <blockquote className="text-lg italic mb-6 max-w-4xl mx-auto">
              "Priya Banerjee has demonstrated exceptional legal acumen and professional dedication during her tenure as a Legal Apprentice. Her attention to detail, thorough research capabilities, and ability to handle complex legal matters make her a valuable asset to any legal team. Her commitment to excellence and ethical practice sets her apart as a promising legal professional."
            </blockquote>
            <div className="border-t border-blue-700 pt-6">
              <p className="font-semibold">Senior Advocate</p>
              <p className="text-blue-200">Calcutta High Court</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
