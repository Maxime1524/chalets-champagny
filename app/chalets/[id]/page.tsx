import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ImageCarousel } from "@/components/image-carousel"
import { InquiryButton } from "@/components/inquiry-button"
import { Home, Users, Bed, Bath, Wifi, Snowflake, Waves, Wine, ChefHat, Car, Mountain, TreePine } from "lucide-react"
import { notFound } from "next/navigation"

const chaletsData = {
  "chalet-pepe-gaston": {
    id: "chalet-pepe-gaston",
    name: "Chalet Pepe & Gaston",
    location: "Champagny-en-Vanoise",
    shortDescription:
      "Chalet de charme alliant authenticité savoyarde et confort moderne. Un refuge paisible pour vos séjours en montagne.",
    description:
      "Le Chalet Pepe & Gaston incarne le charme authentique des Alpes. Niché au cœur de Champagny-en-Vanoise, ce chalet traditionnel vous offre une expérience unique alliant le cachet de l'architecture savoyarde et le confort d'un intérieur soigneusement rénové.",
    surface: 180,
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    images: [
      "/images/pepe-gaston-chalet.png",
      "/images/09-c2-a9-g-c3-a9rard-cottet.jpg",
      "/images/04-c2-a9-g-c3-a9rard-cottet.jpg",
      "/images/pepe13.jpg",
      "/images/23-c2-a9-g-c3-a9rard-cottet.jpg",
      "/images/21-c2-a9-g-c3-a9rard-cottet.jpg",
      "/images/18-c2-a9-g-c3-a9rard-cottet.jpg",
      "/images/33-c2-a9-g-c3-a9rard-cottet.jpg",
      "/images/01-c2-a9-g-c3-a9rard-cottet.jpg",
      "/images/p-c3-a9p-c3-a9-202.jpg",
      "/images/pepe-living-room.jpg",
      "/images/pepe-bedroom.jpg",
      "/images/pepe-dining.jpg",
      "/images/pepe-living-curved.jpg",
      "/images/pepe-living-alternate.jpg",
      "/images/pepe-bedroom-balcony.jpg",
      "/images/pepe-kitchen.jpg",
      "/images/pepe-staircase.jpg",
      "/images/pepe-dining-long.jpg",
    ],
    amenities: [
      { icon: Wifi, label: "Wi-Fi haut débit" },
      { icon: Snowflake, label: "Chauffage central" },
      { icon: Waves, label: "Sauna" },
      { icon: Wine, label: "Cave à vin" },
      { icon: ChefHat, label: "Cuisine équipée" },
      { icon: Car, label: "Parking privé" },
      { icon: Mountain, label: "Vue sur les montagnes" },
      { icon: TreePine, label: "Jardin privé" },
    ],
  },
  "chalet-camillou": {
    id: "chalet-camillou",
    name: "Chalet Camillou",
    location: "Champagny-en-Vanoise",
    shortDescription:
      "Élégance et quiétude au cœur des Alpes. Un cocon chaleureux avec vue imprenable sur les sommets.",
    description:
      "Le Chalet Camillou vous invite à découvrir l'élégance discrète d'un refuge alpin raffiné. Avec ses intérieurs chaleureux et ses vues panoramiques exceptionnelles, ce chalet offre un cadre idéal pour se ressourcer en famille ou entre amis.",
    surface: 160,
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    images: [
      "/images/camillou-champagny-en-vanoise-0001.jpg",
      "/images/camillou-champagny-en-vanoise-0030.jpg",
      "/images/camillou-champagny-en-vanoise-0007.jpg",
      "/images/camillou-champagny-en-vanoise-0016.jpg",
      "/images/camillou-champagny-en-vanoise-0006.jpg",
      "/images/camillou-commun-3.jpg",
      "/images/camillou-champagny-en-vanoise-0003.jpg",
      "/images/camillou-champagny-en-vanoise-0002.jpg",
      "/images/camillou-champagny-en-vanoise-0021.jpg",
      "/images/cam-1.jpg",
    ],
    amenities: [
      { icon: Wifi, label: "Wi-Fi haut débit" },
      { icon: Snowflake, label: "Chauffage central" },
      { icon: ChefHat, label: "Cuisine équipée" },
      { icon: Car, label: "Parking privé" },
      { icon: Mountain, label: "Vue panoramique" },
      { icon: TreePine, label: "Terrasse" },
    ],
  },
}

export default async function ChaletDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const chalet = chaletsData[id as keyof typeof chaletsData]

  if (!chalet) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Gallery Section */}
      <section className="pt-24 pb-12 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <ImageCarousel images={chalet.images} alt={chalet.name} />
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Header */}
            <div className="text-center">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-foreground text-balance">
                {chalet.name}
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                {chalet.shortDescription}
              </p>
            </div>

            {/* Key Information */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-border">
              <div className="flex flex-col items-center text-center gap-2">
                <Home className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.surface}m²</p>
                <p className="text-sm text-muted-foreground">Surface</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Users className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.guests}</p>
                <p className="text-sm text-muted-foreground">Voyageurs</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Bed className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.bedrooms}</p>
                <p className="text-sm text-muted-foreground">Chambres</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Bath className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.bathrooms}</p>
                <p className="text-sm text-muted-foreground">Salles de bain</p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground text-center">
                À propos de ce chalet
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                <p>{chalet.description}</p>
                <p>
                  Les espaces de vie lumineux et confortables invitent à la détente après une journée passée sur les
                  pistes ou en randonnée. La cuisine entièrement équipée permet de préparer de délicieux repas à
                  partager en famille.
                </p>
                <p>
                  Profitez du calme absolu de la montagne, de la vue imprenable sur les sommets environnants, et de
                  l'accès direct aux sentiers de randonnée et aux domaines skiables de la vallée de la Tarentaise.
                </p>
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground text-center">Équipements</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {chalet.amenities.map((amenity, index) => {
                  const Icon = amenity.icon
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <Icon className="text-accent flex-shrink-0" size={20} />
                      <span className="text-sm text-foreground">{amenity.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="bg-muted/30 rounded-sm p-8 md:p-12 text-center space-y-6">
              <h3 className="font-serif text-2xl md:text-3xl font-light text-foreground">Intéressé par ce chalet ?</h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Contactez directement le propriétaire pour obtenir plus d'informations, connaître les disponibilités et
                réserver votre séjour sans frais de plateforme.
              </p>
              <InquiryButton chaletName={chalet.name} className="bg-primary hover:bg-primary/90" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export async function generateStaticParams() {
  return [{ id: "chalet-pepe-gaston" }, { id: "chalet-camillou" }]
}