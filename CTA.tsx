import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">
            Ready to Get Your Vehicle Serviced?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-10">
            Book your appointment today and experience the difference of professional auto care. 
            Our expert mechanics are ready to help.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" onClick={() => navigate("/book")}>
              Book Appointment
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="outline-light" size="xl">
              <Phone className="h-5 w-5" />
              Call (555) 123-4567
            </Button>
          </div>

          <p className="mt-8 text-sm text-primary-foreground/60">
            Emergency service available 24/7. No appointment needed for urgent repairs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
