import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, FileCheck, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";

const HowItWorks = () => {
  const sections = [
    {
      icon: FileCheck,
      title: "Upload Your Prescription",
      description: "Securely upload your prescription as an image or PDF. Our system uses OCR technology to extract medication details, followed by manual verification by licensed pharmacists for prescriptions requiring controlled substances.",
      features: [
        "Supported formats: JPG, PNG, PDF",
        "Maximum file size: 10MB",
        "Automatic drug interaction checks",
        "Allergy warnings based on your profile"
      ]
    },
    {
      icon: Shield,
      title: "Choose Verified Pharmacy",
      description: "All pharmacies on PHARMATECH are licensed and verified. You can see their ratings, available stock, and delivery times before placing your order.",
      features: [
        "Licensed pharmacies only",
        "Real-time stock availability",
        "Customer ratings & reviews",
        "Cold-chain capable pharmacies"
      ]
    },
    {
      icon: MapPin,
      title: "Track Your Delivery",
      description: "Once your order is confirmed, a verified rider will pick it up. Track your delivery in real-time with live GPS tracking and receive updates via SMS and in-app notifications.",
      features: [
        "Live GPS tracking",
        "SMS & push notifications",
        "In-app chat with rider",
        "OTP verification on delivery"
      ]
    },
    {
      icon: Clock,
      title: "Receive & Confirm",
      description: "Your rider will deliver your medicine to your doorstep. Verify the delivery with an OTP or signature, and rate your experience to help us maintain quality service.",
      features: [
        "Contactless delivery option",
        "OTP verification",
        "Photo proof of delivery",
        "Rate pharmacy & rider"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-foreground">How PHARMATECH Works</h1>
            <p className="text-lg text-muted-foreground">
              Your medicine delivered safely and securely in four simple steps
            </p>
          </div>

          <div className="space-y-6">
            {sections.map((section, index) => (
              <Card key={index} className="border-2">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <section.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{section.title}</CardTitle>
                      <CardDescription className="mt-2 text-base">
                        {section.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 ml-16">
                    {section.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-primary text-primary-foreground border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Safety & Compliance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p>
                PHARMATECH is fully compliant with Kenya Data Protection Act and medical regulations. Your data is encrypted, and we follow strict protocols for prescription verification and medicine delivery.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  WCAG AA accessibility compliant
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  End-to-end encryption
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Licensed pharmacies only
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Background-checked riders
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
