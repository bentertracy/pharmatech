import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Search as SearchIcon, ShoppingCart, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedDrug, setSelectedDrug] = useState<string>("");

  // Commonly used drugs list
  const commonDrugs = [
    "Paracetamol 500mg",
    "Amoxicillin 250mg",
    "Ibuprofen 400mg",
    "Metformin 500mg",
    "Aspirin 100mg",
    "Cetirizine 10mg",
    "Omeprazole 20mg",
    "Amlodipine 5mg",
    "Losartan 50mg",
    "Atorvastatin 20mg",
    "Levothyroxine 50mcg",
    "Atenolol 50mg",
    "Furosemide 40mg",
    "Warfarin 5mg",
    "Metronidazole 400mg",
    "Ciprofloxacin 500mg",
    "Azithromycin 500mg",
    "Doxycycline 100mg",
    "Fluconazole 150mg",
    "Clotrimazole 1%",
    "Salbutamol Inhaler",
    "Beclomethasone Inhaler",
    "Insulin Glargine",
    "Glibenclamide 5mg",
    "Hydrochlorothiazide 25mg",
  ];

  // Mock medicine data
  const medicines = [
    { id: 1, name: "Paracetamol 500mg", price: "KES 150", category: "OTC", stock: "In Stock" },
    { id: 2, name: "Amoxicillin 250mg", price: "KES 450", category: "Prescription", stock: "In Stock" },
    { id: 3, name: "Ibuprofen 400mg", price: "KES 200", category: "OTC", stock: "In Stock" },
    { id: 4, name: "Metformin 500mg", price: "KES 350", category: "Prescription", stock: "Low Stock" },
  ];

  const filteredMedicines = medicines.filter((medicine) =>
    medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (selectedDrug && medicine.name.toLowerCase().includes(selectedDrug.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Search Medicines</h1>
            <p className="text-muted-foreground">Find the medication you need from verified pharmacies</p>
          </div>

          {/* Search Bar with Dropdown */}
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for medicines..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedDrug("");
                  }}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-[200px] justify-between h-12"
                  >
                    {selectedDrug || "Common Drugs"}
                    <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0">
                  <Command>
                    <CommandInput placeholder="Search drugs..." />
                    <CommandList>
                      <CommandEmpty>No drug found.</CommandEmpty>
                      <CommandGroup>
                        {commonDrugs.map((drug) => (
                          <CommandItem
                            key={drug}
                            value={drug}
                            onSelect={(currentValue) => {
                              const selected = commonDrugs.find(
                                (d) => d.toLowerCase() === currentValue.toLowerCase()
                              ) || "";
                              setSelectedDrug(selected === selectedDrug ? "" : selected);
                              setSearchQuery(selected === selectedDrug ? "" : selected);
                              setOpen(false);
                            }}
                          >
                            {drug}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Results */}
          <div className="grid md:grid-cols-2 gap-4">
            {filteredMedicines.length === 0 ? (
              <div className="col-span-2 text-center py-12 text-muted-foreground">
                <p>No medicines found. Try searching for a different medicine.</p>
              </div>
            ) : (
              filteredMedicines.map((medicine) => (
              <Card key={medicine.id} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{medicine.name}</span>
                    <Badge variant={medicine.category === "Prescription" ? "default" : "secondary"}>
                      {medicine.category}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-2xl font-bold text-primary">{medicine.price}</p>
                    <Badge variant={medicine.stock === "In Stock" ? "outline" : "destructive"}>
                      {medicine.stock}
                    </Badge>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full gap-2">
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
