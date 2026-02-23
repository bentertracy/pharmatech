import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, MapPin, Star, Clock, Shield, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";

interface Pharmacy {
  id: number;
  name: string;
  address: string;
  rating: number;
  deliveryTime: string;
  licenseNumber: string;
  verified: boolean;
  distance: string;
  specialties: string[];
}

const Pharmacies = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPharmacy, setSelectedPharmacy] = useState<number | null>(null);
  const { toast } = useToast();

  // Licensed pharmacies list
  const pharmacies: Pharmacy[] = [
    {
      id: 1,
      name: "Nairobi Central Pharmacy",
      address: "Tom Mboya Street, Nairobi",
      rating: 4.8,
      deliveryTime: "30-45 mins",
      licenseNumber: "PPB/2023/001234",
      verified: true,
      distance: "2.5 km",
      specialties: ["General Medicine", "Prescription Drugs", "Cold Chain"],
    },
    {
      id: 2,
      name: "Westlands Medical Pharmacy",
      address: "Westlands Road, Nairobi",
      rating: 4.9,
      deliveryTime: "25-40 mins",
      licenseNumber: "PPB/2023/002456",
      verified: true,
      distance: "5.2 km",
      specialties: ["Specialty Medicine", "Chronic Care", "Vaccines"],
    },
    {
      id: 3,
      name: "Karen Pharmacy & Health Centre",
      address: "Karen Shopping Centre, Nairobi",
      rating: 4.7,
      deliveryTime: "40-60 mins",
      licenseNumber: "PPB/2023/003789",
      verified: true,
      distance: "12.8 km",
      specialties: ["General Medicine", "OTC Drugs", "Health Supplements"],
    },
    {
      id: 4,
      name: "Parklands Pharmacy",
      address: "Parklands Avenue, Nairobi",
      rating: 4.6,
      deliveryTime: "35-50 mins",
      licenseNumber: "PPB/2023/004567",
      verified: true,
      distance: "3.1 km",
      specialties: ["Prescription Drugs", "Antibiotics", "Cold Chain"],
    },
    {
      id: 5,
      name: "Kilimani Health Pharmacy",
      address: "Kilimani Road, Nairobi",
      rating: 4.9,
      deliveryTime: "20-35 mins",
      licenseNumber: "PPB/2023/005890",
      verified: true,
      distance: "1.8 km",
      specialties: ["General Medicine", "Specialty Medicine", "Vaccines"],
    },
    {
      id: 6,
      name: "Lavington Medical Supplies",
      address: "Lavington Green, Nairobi",
      rating: 4.5,
      deliveryTime: "30-45 mins",
      licenseNumber: "PPB/2023/006123",
      verified: true,
      distance: "4.5 km",
      specialties: ["OTC Drugs", "Health Supplements", "General Medicine"],
    },
    {
      id: 7,
      name: "Runda Pharmacy",
      address: "Runda Estate, Nairobi",
      rating: 4.8,
      deliveryTime: "45-60 mins",
      licenseNumber: "PPB/2023/007456",
      verified: true,
      distance: "15.2 km",
      specialties: ["Prescription Drugs", "Chronic Care", "Cold Chain"],
    },
    {
      id: 8,
      name: "Hurlingham Pharmacy",
      address: "Hurlingham Road, Nairobi",
      rating: 4.7,
      deliveryTime: "25-40 mins",
      licenseNumber: "PPB/2023/008789",
      verified: true,
      distance: "3.7 km",
      specialties: ["General Medicine", "Antibiotics", "Vaccines"],
    },
  ];

  const filteredPharmacies = pharmacies.filter((pharmacy) =>
    pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pharmacy.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPharmacy = (pharmacyId: number) => {
    setSelectedPharmacy(pharmacyId);
    toast({
      title: "Pharmacy selected",
      description: "You can now proceed to place your order.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Select a Licensed Pharmacy</h1>
            <p className="text-muted-foreground">
              Choose from our verified and licensed pharmacies across Kenya
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search pharmacies by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>

          {/* Pharmacies Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPharmacies.map((pharmacy) => (
              <Card
                key={pharmacy.id}
                className={`border-2 transition-all duration-300 hover:shadow-lg ${
                  selectedPharmacy === pharmacy.id
                    ? "border-primary shadow-lg shadow-primary/20"
                    : "hover:border-primary/50"
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2">
                        {pharmacy.name}
                        {pharmacy.verified && (
                          <Badge variant="default" className="gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Verified
                          </Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="mt-2 flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {pharmacy.address}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{pharmacy.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{pharmacy.deliveryTime}</span>
                    </div>
                    <div className="text-muted-foreground">{pharmacy.distance}</div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Shield className="h-3 w-3" />
                      <span>License: {pharmacy.licenseNumber}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {pharmacy.specialties.map((specialty, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={selectedPharmacy === pharmacy.id ? "default" : "outline"}
                    onClick={() => handleSelectPharmacy(pharmacy.id)}
                  >
                    {selectedPharmacy === pharmacy.id ? "Selected" : "Select Pharmacy"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {filteredPharmacies.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p>No pharmacies found. Try a different search term.</p>
            </div>
          )}

          {selectedPharmacy && (
            <Card className="bg-primary text-primary-foreground border-0">
              <CardHeader>
                <CardTitle>Ready to Order?</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  You have selected a pharmacy. Proceed to complete your order.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="secondary" className="w-full">
                  Continue to Checkout
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pharmacies;

