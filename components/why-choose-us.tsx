import { IndianRupee, Utensils, Clock, MapPin } from "lucide-react"

const features = [
  {
    icon: IndianRupee,
    title: "Affordable Prices",
    description: "Enjoy authentic flavors without breaking the bank. Quality food at pocket-friendly rates.",
  },
  {
    icon: Utensils,
    title: "Authentic Cuisine",
    description: "Traditional North Indian & Mughlai recipes prepared by experienced chefs.",
  },
  {
    icon: Clock,
    title: "Quick Service",
    description: "Fast and efficient service so you can enjoy your meal without the long wait.",
  },
  {
    icon: MapPin,
    title: "Easy Location",
    description: "Conveniently located in Shahzada Bagh, easily accessible from Inderlok Metro.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="py-20 md:py-28 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Why A One Food Centre
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Why Choose Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {"A trusted local favorite for delicious food and warm hospitality"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="text-center p-8 bg-card rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
