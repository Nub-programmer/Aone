"use client"

import Image from "next/image"
import { useState } from "react"

const galleryImages = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Indian thali spread with various dishes",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/butter-chicken.jpg",
    alt: "Butter chicken curry",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Chef preparing food in kitchen",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/shahi-paneer.jpg",
    alt: "Shahi paneer dish",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Fresh naan from tandoor",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/korma.jpg",
    alt: "Rich korma curry",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/dal-makhani.jpg",
    alt: "Creamy dal makhani",
    span: "col-span-1 row-span-1",
  },
]

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Food Gallery
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            A Feast for the Eyes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take a visual journey through our kitchen and discover the artistry behind every dish
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={image.src}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className={`relative ${index === 0 ? "h-[300px] md:h-[500px]" : "h-[150px] md:h-[240px]"}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full">
            <Image
              src={selectedImage}
              alt="Gallery image"
              fill
              className="object-contain"
            />
          </div>
          <button 
            className="absolute top-4 right-4 text-white text-4xl hover:text-primary transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            ×
          </button>
        </div>
      )}
    </section>
  )
}
