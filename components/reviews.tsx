import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const reviews = [
  {
    name: "Rajesh Kumar",
    location: "Inderlok, Delhi",
    rating: 5,
    text: "Best butter chicken in the area! The taste is authentic and reminds me of home-cooked food. Prices are very reasonable too.",
  },
  {
    name: "Priya Sharma",
    location: "Shivaji Nagar, Delhi",
    rating: 5,
    text: "A hidden gem in Shahzada Bagh. The dal makhani is absolutely divine. Quick service and friendly staff. Highly recommended!",
  },
  {
    name: "Mohammed Ali",
    location: "Pitampura, Delhi",
    rating: 5,
    text: "Been coming here for years. The Chicken Changezi is a must-try. Consistent quality and great value for money.",
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {"Don't just take our word for it - hear from our satisfied customers"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card 
              key={review.name}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow"
            >
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-foreground mb-6 leading-relaxed">
                  {`"${review.text}"`}
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-4 h-4 fill-accent text-accent" 
                    />
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
