import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, MapPin, CheckCircle, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [showTracking, setShowTracking] = useState(false);

  const trackingSteps = [
    { icon: CheckCircle, label: "Order Placed", time: "10:30 AM", completed: true },
    { icon: Package, label: "Pharmacy Confirmed", time: "10:45 AM", completed: true },
    { icon: MapPin, label: "Out for Delivery", time: "11:20 AM", completed: true },
    { icon: CheckCircle, label: "Delivered", time: "Est. 12:30 PM", completed: false },
  ];

  const handleTrack = () => {
    if (orderId) {
      setShowTracking(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Track Your Order</h1>
            <p className="text-muted-foreground">Enter your order ID to see real-time delivery status</p>
          </div>

          {/* Track Input */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter Order ID (e.g., ORD-12345)"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleTrack}>Track</Button>
              </div>
            </CardContent>
          </Card>

          {/* Tracking Timeline */}
          {showTracking && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Order #{orderId || "ORD-12345"}</CardTitle>
                  <Badge>In Transit</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {trackingSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg ${step.completed ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}`}>
                      <step.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${step.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {step.label}
                      </p>
                      <p className="text-sm text-muted-foreground">{step.time}</p>
                    </div>
                    {step.completed && (
                      <CheckCircle className="h-5 w-5 text-success" />
                    )}
                  </div>
                ))}

                {/* Map Placeholder */}
                <div className="mt-6 h-64 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                    <p className="text-muted-foreground">Live tracking map</p>
                    <p className="text-sm text-muted-foreground">Rider location will appear here</p>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Rider:</span>
                    <span className="font-medium">James Mwangi</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Contact:</span>
                    <span className="font-medium">+254 712 345 678</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Est. Arrival:</span>
                    <span className="font-medium">12:30 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
