import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Clock, MapPin, FileCheck, Pill, Bike } from "lucide-react";
import Navbar from "@/components/Navbar";

const Index = () => {
  const features = [
    {
      icon: Pill,
      title: "Verified Pharmacies",
      description: "All pharmacies are licensed and verified for your safety",
    },
    {
      icon: FileCheck,
      title: "Easy Prescription Upload",
      description: "Upload your prescription securely via image or PDF",
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Get your medicines delivered within hours",
    },
    {
      icon: MapPin,
      title: "Real-time Tracking",
      description: "Track your order from pharmacy to doorstep",
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "WCAG AA compliant with Kenya Data Protection Act standards",
    },
    {
      icon: Bike,
      title: "Verified Riders",
      description: "Background-checked riders with proper licensing",
    },
  ];

  const steps = [
    { number: "1", title: "Search Medicine", description: "Find the medication you need" },
    { number: "2", title: "Upload Prescription", description: "Securely upload your prescription" },
    { number: "3", title: "Choose Pharmacy", description: "Select from verified pharmacies" },
    { number: "4", title: "Track & Receive", description: "Track delivery in real-time" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Your Medicine,{" "}
              <span className="text-primary">Delivered</span> to Your{" "}
              <span className="text-secondary">Doorstep</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Order from verified pharmacies across Kenya. Fast, secure, and compliant medicine delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/search">
                <Button size="lg" className="text-lg px-8 shadow-lg hover:shadow-xl transition-all">
                  Order Now
                </Button>
              </Link>
              <Link to="/upload-prescription">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Upload Prescription
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose PHARMATECH?
            </h2>
            <p className="text-muted-foreground text-lg">
              Safe, secure, and convenient medicine delivery
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 cursor-pointer group"
              >
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 group-hover:scale-110">
                    <feature.icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
                  <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg">
              Four simple steps to get your medicine
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Get Started?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Join thousands of patients who trust PHARMATECH for their medicine delivery needs.
          </p>
          <Link to="/auth">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Create Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2025 PHARMATECH. All rights reserved.</p>
            <p className="text-sm mt-2">Licensed and compliant with Kenya regulations</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
