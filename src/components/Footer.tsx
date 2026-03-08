import { Truck, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Truck className="w-6 h-6 text-accent animate-float" />
              <span className="font-heading font-bold text-lg">Sam's N Son</span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              24 Hour Towing & Auto Repair serving Wayne County, Michigan since 2014.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-primary-foreground/60 text-sm">
              <li>Emergency Towing</li>
              <li>Roadside Assistance</li>
              <li>Jump Start Service</li>
              <li>Vehicle Lockout</li>
              <li>Tire Change</li>
              <li>Auto Repair</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-primary-foreground/60 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:3139996070" className="hover:text-accent transition-colors">(313) 999-6070</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent mt-0.5" />
                <span>4970 S Beech Daly St<br />Dearborn Heights, MI 48125</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 text-center text-primary-foreground/40 text-sm">
          © {new Date().getFullYear()} Sam's N Son 24 Hour Towing & Auto Repair. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
