import Link from "next/link"
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#menu", label: "Menu" },
    { href: "#about", label: "About Us" },
    { href: "#gallery", label: "Gallery" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl font-bold mb-4">
              A One Food Centre
            </h3>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Serving authentic North Indian & Mughlai cuisine with love and tradition. 
              A trusted name in Delhi since generations.
            </p>
            <a 
              href="https://wa.me/919313066470"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-background/70 hover:text-accent transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-background/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <a 
                  href="tel:+919313066470"
                  className="text-background/70 hover:text-accent transition-colors text-sm"
                >
                  +91 93130 66470
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <span className="text-background/70 text-sm">
                  440, Shahzada Bagh, Phase 1,<br />
                  Shivaji Nagar, Inderlok,<br />
                  Delhi, 110035
                </span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Opening Hours</h4>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
              <div className="text-background/70 text-sm">
                <p className="font-medium text-background mb-1">Every Day</p>
                <p>10:00 AM - 10:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} A One Food Centre. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
