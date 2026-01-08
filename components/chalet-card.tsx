"use client"

import Link from "next/link"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ChaletCardProps {
  id: string
  name: string
  location: string
  description: string
  imageUrl: string
}

export function ChaletCard({ id, name, location, description, imageUrl }: ChaletCardProps) {
  return (
    <Link href={`/chalets/${id}`} className="group block">
      <div className="overflow-hidden rounded-sm mb-4">
        <div
          className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      </div>
      <div className="space-y-3">
        <h3 className="font-serif text-2xl md:text-3xl text-foreground group-hover:text-accent transition-colors">
          {name}
        </h3>
        <div className="flex items-center gap-1 text-muted-foreground">
          <MapPin size={14} />
          <p className="text-sm">{location}</p>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors bg-transparent"
        >
          Découvrir le chalet
        </Button>
      </div>
    </Link>
  )
}
