import { Wrench, Droplets, Cog, Battery, Thermometer, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: Droplets,
    title: "Oil Change",
    description: "Premium synthetic oil change with multi-point inspection",
    price: "From $49",
    duration: "30 mins",
  },
  {
    icon: Wrench,
    title: "Brake Service",
    description: "Complete brake inspection, pad replacement, and rotor resurfacing",
    price: "From $149",
    duration: "1-2 hours",
  },
  {
    icon: Cog,
    title: "Engine Repair",
    description: "Diagnostic and repair services for all engine types",
    price: "From $199",
    duration: "Varies",
  },
  {
    icon: Battery,
    title: "Battery Service",
    description: "Battery testing, replacement, and electrical system check",
    price: "From $89",
    duration: "30 mins",
  },
  {
    icon: Thermometer,
    title: "AC Service",
    description: "Air conditioning diagnostics, recharge, and repair",
    price: "From $129",
    duration: "1 hour",
  },
  {
    icon: Shield,
    title: "Full Inspection",
    description: "Comprehensive 50-point vehicle safety inspection",
    price: "From $79",
    duration: "1 hour",
  },
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Professional Auto Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From routine maintenance to complex repairs, our certified mechanics handle it all with precision and care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-6 lg:p-8 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <service.icon className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-sm font-medium text-accent">{service.price}</span>
                  <span className="text-sm text-muted-foreground ml-2">• {service.duration}</span>
                </div>
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {service.description}
              </p>
              <Button 
                variant="outline" 
                className="w-full group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-colors"
                onClick={() => navigate("/book")}
              >
                Book Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
