import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Pill, ShoppingCart, User } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-primary rounded-lg p-2">
            <Pill className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-primary">PHARMATECH</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/search" className="text-sm font-medium hover:text-primary transition-colors">
            Search Medicines
          </Link>
          <Link to="/upload-prescription" className="text-sm font-medium hover:text-primary transition-colors">
            Upload Prescription
          </Link>
          <Link to="/track-order" className="text-sm font-medium hover:text-primary transition-colors">
            Track Order
          </Link>
          <Link to="/how-it-works" className="text-sm font-medium hover:text-primary transition-colors">
            How it Works
          </Link>
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Link to="/auth">
            <Button variant="default" className="gap-2">
              <User className="h-4 w-4" />
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
