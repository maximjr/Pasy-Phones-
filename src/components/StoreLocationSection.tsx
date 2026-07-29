import { MapPin, Clock, Phone } from "lucide-react";

export default function StoreLocationSection() {
  return (
    <section className="py-24 bg-gray-50 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">Visit Our Store</h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Experience PASY PHONES in person. Get expert advice and hands-on experience with our latest devices.</p>
        </div>
        
        <div className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm flex flex-col lg:flex-row">
          <div className="lg:w-1/3 p-8 md:p-12 flex flex-col justify-center space-y-8">
            <div>
              <h3 className="text-2xl font-display font-bold mb-6">PASY Douala</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Address</h4>
                    <p className="text-gray-500 mt-1">Boulangerie du Lycée, Bonaberi,<br/>Ancienne route, Douala</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Opening Hours</h4>
                    <p className="text-gray-500 mt-1">Mon - Sat: 10:00 AM - 9:00 PM<br/>Sunday: 11:00 AM - 7:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Contact</h4>
                    <p className="text-gray-500 mt-1">+237 654 447 087<br/>store@pasyphones.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t border-border">
              <a 
                href="https://maps.app.goo.gl/VXPb46KmaszhHwKt5" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full text-center bg-black text-white py-4 rounded-xl font-medium hover:bg-gray-800 transition-colors shadow-lg shadow-black/10"
              >
                Get Directions
              </a>
            </div>
          </div>
          
          <div className="lg:w-2/3 h-[400px] lg:h-auto min-h-[400px] relative">
            <iframe 
              src="https://maps.google.com/maps?q=PASY%20PHONES%2C%20Boulangerie%20du%20Lyc%C3%A9e%2C%20Bonaberi%2C%20Ancienne%20route%2C%20Douala&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              className="absolute inset-0 w-full h-full border-0" 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
