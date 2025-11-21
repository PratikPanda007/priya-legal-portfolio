
import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const VisitingCard = () => {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleDownload = () => {
    // Create a simple visiting card as a downloadable file
    const cardContent = `
PRIYA BANERJEE
Legal Professional | Business Law Specialist

LLM in Business Law | Legal Apprentice at Calcutta High Court
2+ Years Experience in Corporate Law & Litigation Support

Specializations:
• Corporate Law & M&A
• Contract Drafting & Review
• Regulatory Compliance
• Legal Research & Analysis
• Litigation Support

Contact Information:
Email: priya.banerjee@legal.com
Phone: +91-98765-43210
LinkedIn: linkedin.com/in/priyabanerjee-legal

Professional Background:
- LLM in Business Law, Amity University
- BA LLB, Calcutta University
- Legal Apprentice, Calcutta High Court
- Coursera Certifications in Corporate & Commercial Law
    `;

    const blob = new Blob([cardContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Priya_Banerjee_Visiting_Card.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Success",
      description: "Visiting card downloaded successfully!",
    });
  };

  const handleEmailSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter an email address",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate email sending (in real app, this would connect to an email service)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Success",
      description: `Visiting card sent to ${email}`,
    });
    
    setEmail("");
    setShowEmailForm(false);
    setIsLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-slate-50 p-8 rounded-xl">
      <h3 className="text-2xl font-semibold text-slate-800 mb-6 headerBrown">Get My Visiting Card</h3>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-6 border-l-4 border-brown">
        <div className="text-center">
          <h4 className="text-xl font-bold text-slate-800 mb-2 primaryBrown">PRIYA BANERJEE</h4>
          <p className="text-blue-900 font-semibold mb-4">Legal Professional | Business Law Specialist</p>
          <div className="text-sm text-slate-600 space-y-1 brownText">
            <p>LLM in Business Law</p>
            <p>Legal Apprentice at Calcutta High Court</p>
            <p>3.5 Years Experience in High Court of Calcutta</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <Button 
          onClick={handleDownload}
          className="w-full bg-blue-900 hover:bg-blue-800"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Visiting Card
        </Button>

        {!showEmailForm ? (
          <Button 
          onClick={() => setShowEmailForm(true)}
          className="w-full bg-blue-900 hover:bg-blue-800"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Visiting Card
        </Button>
          // <Button 
          //   onClick={() => setShowEmailForm(true)}
          //   variant="outline"
          //   className="w-full"
          // >
          //   <Mail className="w-4 h-4 mr-2" />
          //   Email Visiting Card
          // </Button>
        ) : (
          <form onSubmit={handleEmailSend} className="space-y-3">
            <Input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="flex gap-2">
              <Button 
                type="submit" 
                disabled={isLoading}
                className="flex-1 bg-blue-900 hover:bg-blue-800"
              >
                {isLoading ? "Sending..." : "Send"}
              </Button>
              <Button 
                type="button" 
                variant="outline"
                onClick={() => {
                  setShowEmailForm(false);
                  setEmail("");
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default VisitingCard;
