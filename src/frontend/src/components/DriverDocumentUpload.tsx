import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, FileText, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function DriverDocumentUpload() {
  const [licenseFile, setLicenseFile] = useState<File | null>(null);
  const [aadharFile, setAadharFile] = useState<File | null>(null);
  const [vehicleRegFile, setVehicleRegFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'license' | 'aadhar' | 'vehicleReg') => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'license') setLicenseFile(file);
      if (type === 'aadhar') setAadharFile(file);
      if (type === 'vehicleReg') setVehicleRegFile(file);
    }
  };

  const handleUpload = async () => {
    if (!licenseFile || !aadharFile || !vehicleRegFile) {
      toast.error('Please select all required documents');
      return;
    }

    setUploading(true);
    try {
      // Backend blob storage integration would go here
      // For now, just simulate upload
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success('Documents uploaded successfully! Awaiting admin review.');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload documents. Backend functionality not yet implemented.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Verification Documents
        </CardTitle>
        <CardDescription>
          Upload clear photos or scans of your documents for verification
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <FileText className="h-4 w-4" />
          <AlertDescription>
            All documents must be valid, clearly visible, and match your profile information.
          </AlertDescription>
        </Alert>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="license">Driver's License *</Label>
            <Input
              id="license"
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => handleFileChange(e, 'license')}
            />
            {licenseFile && (
              <p className="text-sm text-green-600 flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                {licenseFile.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="aadhar">Aadhar Card *</Label>
            <Input
              id="aadhar"
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => handleFileChange(e, 'aadhar')}
            />
            {aadharFile && (
              <p className="text-sm text-green-600 flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                {aadharFile.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="vehicleReg">Vehicle Registration *</Label>
            <Input
              id="vehicleReg"
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => handleFileChange(e, 'vehicleReg')}
            />
            {vehicleRegFile && (
              <p className="text-sm text-green-600 flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                {vehicleRegFile.name}
              </p>
            )}
          </div>
        </div>

        <Button
          onClick={handleUpload}
          disabled={uploading || !licenseFile || !aadharFile || !vehicleRegFile}
          className="w-full"
        >
          {uploading ? 'Uploading...' : 'Upload Documents'}
        </Button>
      </CardContent>
    </Card>
  );
}
