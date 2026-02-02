import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import {
  Wrench, ArrowLeft, ArrowRight, Calendar as CalendarIcon,
  Car, User, Phone, Mail, Clock, Check, Droplets,
  Cog, Battery, Thermometer, Shield
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const services = [
  { id: "oil-change", name: "Oil Change", icon: Droplets, price: 49, duration: "30 mins" },
  { id: "brake-service", name: "Brake Service", icon: Wrench, price: 149, duration: "1-2 hours" },
  { id: "engine-repair", name: "Engine Repair", icon: Cog, price: 199, duration: "Varies" },
  { id: "battery-service", name: "Battery Service", icon: Battery, price: 89, duration: "30 mins" },
  { id: "ac-service", name: "AC Service", icon: Thermometer, price: 129, duration: "1 hour" },
  { id: "full-inspection", name: "Full Inspection", icon: Shield, price: 79, duration: "1 hour" },
];

const timeSlots = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

type BookingStep = 1 | 2 | 3 | 4;

const Book = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<BookingStep>(1);
  
  // Form data
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState<string>();
  const [vehicleInfo, setVehicleInfo] = useState({
    make: "",
    model: "",
    year: "",
    licensePlate: "",
  });
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const selectedServiceDetails = services.filter(s => selectedServices.includes(s.id));
  const totalPrice = selectedServiceDetails.reduce((sum, s) => sum + s.price, 0);

  const canProceed = () => {
    switch (step) {
      case 1: return selectedServices.length > 0;
      case 2: return date && timeSlot;
      case 3: return vehicleInfo.make && vehicleInfo.model && vehicleInfo.year;
      case 4: return customerInfo.name && customerInfo.email && customerInfo.phone;
      default: return false;
    }
  };

  const handleSubmit = () => {
    toast.success("Booking confirmed! We'll send you a confirmation email shortly.");
    navigate("/dashboard");
  };

  const stepTitles = [
    "Select Services",
    "Choose Date & Time",
    "Vehicle Information",
    "Your Details"
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg gradient-accent">
                <Wrench className="h-4 w-4 text-accent-foreground" />
              </div>
              <span className="font-display font-bold text-lg">
                AutoServe<span className="text-accent">Pro</span>
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => step === 1 ? navigate("/") : setStep((step - 1) as BookingStep)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          {step === 1 ? "Back to Home" : "Previous Step"}
        </Button>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors",
                s < step ? "bg-accent text-accent-foreground" :
                s === step ? "bg-primary text-primary-foreground" :
                "bg-muted text-muted-foreground"
              )}>
                {s < step ? <Check className="h-5 w-5" /> : s}
              </div>
              {s < 4 && (
                <div className={cn(
                  "w-16 sm:w-24 h-1 mx-2",
                  s < step ? "bg-accent" : "bg-muted"
                )} />
              )}
            </div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-display">
              Step {step}: {stepTitles[step - 1]}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Choose the services you need for your vehicle"}
              {step === 2 && "Select your preferred appointment date and time"}
              {step === 3 && "Tell us about your vehicle"}
              {step === 4 && "Enter your contact information"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Step 1: Select Services */}
            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service) => {
                  const isSelected = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={cn(
                        "p-4 rounded-xl border-2 text-left transition-all",
                        isSelected
                          ? "border-accent bg-accent/5 shadow-md"
                          : "border-border hover:border-accent/50"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "p-2 rounded-lg transition-colors",
                          isSelected ? "bg-accent text-accent-foreground" : "bg-muted"
                        )}>
                          <service.icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-foreground">{service.name}</h3>
                            {isSelected && <Check className="h-5 w-5 text-accent" />}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary">${service.price}</Badge>
                            <span className="text-sm text-muted-foreground">{service.duration}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <Label className="mb-3 block">Select Date</Label>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0}
                    className="rounded-lg border p-4"
                  />
                </div>
                <div>
                  <Label className="mb-3 block">Select Time</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setTimeSlot(time)}
                        className={cn(
                          "p-3 rounded-lg border text-sm font-medium transition-colors",
                          timeSlot === time
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border hover:border-accent/50"
                        )}
                      >
                        <Clock className="h-4 w-4 inline mr-2" />
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Vehicle Info */}
            {step === 3 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="make">Make</Label>
                  <Select
                    value={vehicleInfo.make}
                    onValueChange={(v) => setVehicleInfo({ ...vehicleInfo, make: v })}
                  >
                    <SelectTrigger id="make">
                      <SelectValue placeholder="Select make" />
                    </SelectTrigger>
                    <SelectContent>
                      {["Toyota", "Honda", "Ford", "Chevrolet", "BMW", "Mercedes", "Audi", "Volkswagen", "Hyundai", "Kia", "Other"].map((make) => (
                        <SelectItem key={make} value={make.toLowerCase()}>{make}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="model">Model</Label>
                  <Input
                    id="model"
                    placeholder="e.g., Camry, Civic, F-150"
                    value={vehicleInfo.model}
                    onChange={(e) => setVehicleInfo({ ...vehicleInfo, model: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Select
                    value={vehicleInfo.year}
                    onValueChange={(v) => setVehicleInfo({ ...vehicleInfo, year: v })}
                  >
                    <SelectTrigger id="year">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 30 }, (_, i) => 2025 - i).map((year) => (
                        <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="license">License Plate (Optional)</Label>
                  <Input
                    id="license"
                    placeholder="e.g., ABC 1234"
                    value={vehicleInfo.licensePlate}
                    onChange={(e) => setVehicleInfo({ ...vehicleInfo, licensePlate: e.target.value })}
                  />
                </div>
              </div>
            )}

            {/* Step 4: Customer Info */}
            {step === 4 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="name"
                        placeholder="John Doe"
                        className="pl-10"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        placeholder="(555) 123-4567"
                        className="pl-10"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="pl-10"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any specific concerns or requests..."
                    rows={3}
                    value={customerInfo.notes}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                  />
                </div>

                {/* Booking Summary */}
                <Card className="bg-muted/50 border-dashed mt-6">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Booking Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Services:</span>
                      <span className="font-medium">{selectedServiceDetails.map(s => s.name).join(", ")}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Date & Time:</span>
                      <span className="font-medium">{date && format(date, "PPP")} at {timeSlot}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Vehicle:</span>
                      <span className="font-medium">{vehicleInfo.year} {vehicleInfo.make} {vehicleInfo.model}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between">
                      <span className="font-semibold">Estimated Total:</span>
                      <span className="font-bold text-accent text-lg">${totalPrice}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {selectedServices.length > 0 && step === 1 && (
                <div className="text-sm text-muted-foreground">
                  {selectedServices.length} service(s) selected • 
                  <span className="font-semibold text-accent ml-1">${totalPrice} total</span>
                </div>
              )}
              <div className="ml-auto">
                {step < 4 ? (
                  <Button
                    variant="accent"
                    size="lg"
                    disabled={!canProceed()}
                    onClick={() => setStep((step + 1) as BookingStep)}
                  >
                    Continue
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    variant="hero"
                    size="lg"
                    disabled={!canProceed()}
                    onClick={handleSubmit}
                  >
                    Confirm Booking
                    <Check className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Book;
