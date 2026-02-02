import { Calendar, Clock, CreditCard, Bell, Truck, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Easy Online Booking",
    description: "Schedule appointments 24/7 with real-time availability. No phone calls needed.",
  },
  {
    icon: Clock,
    title: "Real-Time Tracking",
    description: "Track your vehicle's service progress from check-in to completion.",
  },
  {
    icon: Bell,
    title: "Instant Notifications",
    description: "Get SMS and email updates about your service status and when it's ready.",
  },
  {
    icon: Truck,
    title: "Parts Catalog",
    description: "Browse and order genuine spare parts with delivery to your doorstep.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payments",
    description: "Pay online, in-store, or through insurance. Multiple payment options available.",
  },
  {
    icon: BarChart3,
    title: "Service History",
    description: "Complete digital record of all services, repairs, and parts for your vehicle.",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            A Smarter Way to Service
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We've reimagined the auto service experience to be seamless, transparent, and customer-first.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="flex gap-4 p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg gradient-hero">
                  <feature.icon className="h-5 w-5 text-primary-foreground" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
