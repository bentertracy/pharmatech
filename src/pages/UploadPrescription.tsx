import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, FileText, X, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

const UploadPrescription = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ["image/jpeg", "image/png", "image/jpg", "application/pdf"];
      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid file type",
          description: "Please upload a JPG, PNG, or PDF file.",
          variant: "destructive",
        });
        return;
      }

      // Validate file size (10MB max)
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 10MB.",
          variant: "destructive",
        });
        return;
      }

      setSelectedFile(file);
      setIsUploaded(false);

      // Create preview for images
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPreview(null);
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select a prescription file to upload.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    // Simulate upload process
    setTimeout(() => {
      setIsUploading(false);
      setIsUploaded(true);
      toast({
        title: "Prescription uploaded successfully",
        description: "Your prescription is being processed. You'll be notified once it's verified.",
      });
    }, 2000);
  };

  const handleRemove = () => {
    setSelectedFile(null);
    setPreview(null);
    setIsUploaded(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Upload Prescription</h1>
            <p className="text-muted-foreground">
              Upload your prescription securely. Supported formats: JPG, PNG, PDF (Max 10MB)
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Prescription Details</CardTitle>
              <CardDescription>
                Upload a clear image or PDF of your prescription for verification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!selectedFile ? (
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <Label htmlFor="prescription-upload" className="cursor-pointer">
                    <div className="space-y-2">
                      <p className="text-lg font-semibold">Click to upload or drag and drop</p>
                      <p className="text-sm text-muted-foreground">
                        JPG, PNG, or PDF (Max 10MB)
                      </p>
                    </div>
                  </Label>
                  <Input
                    id="prescription-upload"
                    type="file"
                    accept="image/jpeg,image/png,image/jpg,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-primary" />
                      <div>
                        <p className="font-semibold">{selectedFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    {!isUploaded && (
                      <Button variant="ghost" size="icon" onClick={handleRemove}>
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  {preview && (
                    <div className="border rounded-lg p-4">
                      <img
                        src={preview}
                        alt="Prescription preview"
                        className="max-w-full h-auto rounded-lg"
                      />
                    </div>
                  )}

                  {isUploaded && (
                    <div className="flex items-center gap-2 p-4 bg-primary/10 rounded-lg text-primary">
                      <CheckCircle2 className="h-5 w-5" />
                      <p className="font-semibold">Prescription uploaded successfully!</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
            <CardFooter className="flex gap-3">
              {selectedFile && !isUploaded && (
                <Button onClick={handleUpload} disabled={isUploading} className="flex-1">
                  {isUploading ? "Uploading..." : "Upload Prescription"}
                </Button>
              )}
              {isUploaded && (
                <Link to="/pharmacies" className="flex-1">
                  <Button className="w-full">Select Pharmacy</Button>
                </Link>
              )}
              {selectedFile && !isUploaded && (
                <Button variant="outline" onClick={handleRemove}>
                  Remove
                </Button>
              )}
            </CardFooter>
          </Card>

          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="text-lg">What happens next?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>1. Our system will extract medication details from your prescription</p>
              <p>2. A licensed pharmacist will verify your prescription</p>
              <p>3. You'll receive a notification once verification is complete</p>
              <p>4. You can then select a pharmacy and place your order</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UploadPrescription;

