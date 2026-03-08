import { Phone, AlertTriangle } from "lucide-react";

export default function EmergencyBar() {
  return (
    <div className="sticky top-16 md:top-20 z-40 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-accent animate-pulse" />
          <span className="text-sm md:text-base font-semibold">
            Emergency? Call Now:{" "}
            <a href="tel:3139996070" className="text-accent hover:underline">
              (313) 999-6070
            </a>
          </span>
        </div>
        <a
          href="tel:3139996070"
          className="hidden sm:inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          <Phone className="w-4 h-4" />
          Request Tow Truck
        </a>
      </div>
    </div>
  );
}
