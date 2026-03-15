import { MapPin, Phone, Clock } from "lucide-react"

export function LocationContact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Find Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Visit Us Today
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {"We're located in the heart of Shahzada Bagh, easily accessible and ready to serve you"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.7890123456789!2d77.16234567890123!3d28.68123456789012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03c1234567890%3A0x1234567890abcdef!2sShahzada%20Bagh%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="A One Food Centre Location"
            />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    Address
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    440, Shahzada Bagh, Phase 1,<br />
                    Shivaji Nagar, Inderlok,<br />
                    Delhi, 110035, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    Phone
                  </h3>
                  <a 
                    href="tel:+919313066470" 
                    className="text-muted-foreground hover:text-primary transition-colors text-lg"
                  >
                    +91 93130 66470
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    Opening Hours
                  </h3>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Every Day</span><br />
                    10:00 AM - 10:30 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-primary/5 rounded-2xl">
              <p className="text-foreground font-medium">
                🚇 <span className="ml-2">Near Inderlok Metro Station</span>
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                Just a 5-minute walk from the metro station
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
