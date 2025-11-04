import { PropertyCard } from "@/components/PropertyCard"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { useProperties } from "@/hooks/useProperties"

export function Home() {

  // Using the custom hook to fetch properties
  const { properties, loading, error } = useProperties()

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  // Carousel images: Just pick the first image from the first few properties for the carousel
  const carouselImages = properties.slice(0, 5).map(property => property.images[0])  // Assuming the first image is the main image

  return (
    <div className="flex flex-col justify-center items-center w-full py-14 bg-black">
      
      {/* Carousel Section */}
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full max-w-3xl"
      >
        <CarouselContent>
          {carouselImages.map((image, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 sm:basis-full">
              <div className="p-0">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center">
                    <img src={image} alt={`Carousel Image ${index + 1}`} className="object-cover w-full h-full rounded" />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      {/* Property Cards Section */}
      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 ">
        {properties.map((property) => (
          <PropertyCard
            key={property._id}
            id={property._id}
            image={property.images[0] || "https://via.placeholder.com/300"} // Assuming the first image is the main image
            location={property.location}
          />
        ))}
      </div>
      
    </div>
  )
}
