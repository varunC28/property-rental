import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card"
import { Link } from "react-router-dom"
import { Button } from "./ui/button"

interface PropertyCardProps {
  id: string
  image: string
  location: string
}

export function PropertyCard({ id, image, location }: PropertyCardProps) {
  return (
    <Card className="w-full max-w-xs sm:max-w-sm lg:max-w-md shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl overflow-hidden">
      
      <CardHeader className="p-0">
        <img
          src={image}
          alt={location}
          className="w-full p-1 h-48 sm:h-56 md:h-64 object-cover border-gray-200 rounded-xl"
        />
      </CardHeader>

      <CardContent className="p-4">
        <CardTitle className="text-lg sm:text-xl font-semibold">{location}</CardTitle>
      </CardContent>

      <Button className="p-5 rounded">
            <Link
            to={`/property/${String(id)}`}
            className=" text-sm sm:text-base"
            >
            Explore More
            </Link>
      </Button>

    </Card>
  )
}
