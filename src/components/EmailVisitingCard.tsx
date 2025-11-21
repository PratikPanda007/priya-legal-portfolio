
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const EmailVisitingCard = () => {
  const [formData, setFormData] = useState({
    recipientEmail: "",
    recipientName: "",
    message: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.recipientEmail) {
      toast({
        title: "Error",
        description: "Please enter recipient email address",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Success",
      description: `Visiting card sent to ${formData.recipientEmail}`,
    });
    
    setFormData({
      recipientEmail: "",
      recipientName: "",
      message: ""
    });
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail className="w-5 h-5" />
          Send Visiting Card via Email
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="recipientEmail">Recipient Email *</Label>
            <Input
              id="recipientEmail"
              type="email"
              value={formData.recipientEmail}
              onChange={(e) => setFormData(prev => ({ ...prev, recipientEmail: e.target.value }))}
              placeholder="john.doe@company.com"
              required
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="recipientName">Recipient Name (Optional)</Label>
            <Input
              id="recipientName"
              value={formData.recipientName}
              onChange={(e) => setFormData(prev => ({ ...prev, recipientName: e.target.value }))}
              placeholder="John Doe"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="message">Personal Message (Optional)</Label>
            <textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Add a personal message to accompany the visiting card..."
              className="mt-1 w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              rows={4}
            />
          </div>

          <Button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-blue-900 hover:bg-blue-800"
          >
            <Send className="w-4 h-4 mr-2" />
            {isLoading ? "Sending..." : "Send Visiting Card"}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-slate-50 rounded-lg">
          <h4 className="font-semibold text-slate-800 mb-2">Preview - Visiting Card Content:</h4>
          <div className="text-sm text-slate-600 space-y-1">
            <p><strong>PRIYA BANERJEE</strong></p>
            <p>Legal Professional | Business Law Specialist</p>
            <p>LLM in Business Law | Legal Apprentice at Calcutta High Court</p>
            <p>Email: priya.banerjee@legal.com</p>
            <p>Phone: +91-98765-43210</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmailVisitingCard;
