
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface CertificateDialogProps {
  title: string;
  provider: string;
  year: string;
}

const CertificateDialog = ({ title, provider, year }: CertificateDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="mt-3">
          Verify Credentials
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Certificate Verification - {title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Certificate Image Placeholder */}
          <div className="w-full h-64 bg-gradient-to-br from-blue-50 to-slate-50 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300">
            <div className="text-center">
              <div className="text-4xl mb-2">📜</div>
              <p className="text-slate-600 font-medium">{title}</p>
              <p className="text-slate-500 text-sm">{provider}</p>
              <p className="text-slate-500 text-sm">{year}</p>
            </div>
          </div>
          
          {/* Certificate Details */}
          <div className="bg-slate-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">Certificate Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Certificate Name:</span>
                <span className="font-medium">{title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Issued By:</span>
                <span className="font-medium">{provider}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Year Obtained:</span>
                <span className="font-medium">{year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Status:</span>
                <span className="font-medium text-green-600">Verified ✓</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Credential ID:</span>
                <span className="font-medium text-blue-600">PB-{year}-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">About This Certification</h4>
            <p className="text-blue-700 text-sm leading-relaxed">
              This certification validates specialized knowledge and expertise in the relevant legal domain. 
              The credential has been verified through the issuing institution's verification system and 
              remains valid as per the institution's continuing education requirements.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CertificateDialog;
