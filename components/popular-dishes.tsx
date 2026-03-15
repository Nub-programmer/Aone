import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const dishes = [
  {
    name: "Korma",
    description: "Rich, creamy curry with aromatic spices and tender meat",
    price: "₹180",
    image: "/images/korma.jpg",
  },
  {
    name: "Shahi Paneer",
    description: "Royal paneer in a luscious cashew and cream gravy",
    price: "₹160",
    image: "/images/shahi-paneer.jpg",
  },
  {
    name: "Chicken Changezi",
    description: "Mughlai classic with ginger-spiced dark gravy",
    price: "₹220",
    image: "/images/chicken-changezi.jpg",
  },
  {
    name: "Butter Chicken",
    description: "Iconic creamy tomato curry with succulent chicken",
    price: "₹200",
    image: "/images/butter-chicken.jpg",
  },
  {
    name: "Dal Makhani",
    description: "Slow-cooked black lentils with butter and cream",
    price: "₹140",
    image: "/images/dal-makhani.jpg",
  },
  {
    name: "Tandoori Roti",
    description: "Fresh whole wheat bread from the tandoor",
    price: "₹15",
    image: "/images/tandoori-roti.jpg",
  },
]

export function PopularDishes() {
  return (
    <section id="menu" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Our Specialties
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Popular Dishes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our most loved dishes, prepared with authentic recipes passed down through generations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {dishes.map((dish, index) => (
            <Card 
              key={dish.name} 
              className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    {dish.price}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  {dish.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {dish.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            <span className="text-primary font-semibold">Call us</span> for the complete menu and daily specials
          </p>
        </div>
      </div>
    </section>
  )
}
