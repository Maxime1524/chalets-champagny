import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ImageCarousel } from "@/components/image-carousel"
import { InquiryButton } from "@/components/inquiry-button"
import { 
  Home, Users, Bed, Bath, Wifi, Snowflake, Waves, Wine, 
  ChefHat, Car, Mountain, TreePine, MapPin, Star, Flame,
  Coffee, Armchair, Tv, UtensilsCrossed, Wind, Eye
} from "lucide-react"
import { notFound } from "next/navigation"

const chaletsData = {
  "chalet-pepe-gaston": {
    id: "chalet-pepe-gaston",
    name: "Chalet Pepe Gaston",
    location: "Champagny-en-Vanoise",
    locationDetail: "Savoie, Alpes françaises",
    tagline: "Authenticité savoyarde et confort moderne au cœur du Parc National de la Vanoise",
    
    shortDescription:
      "Chalet authentique de 180m² alliant charme savoyard et équipements modernes. Idéal pour des séjours en famille au cœur des Alpes.",
    
    surface: 180,
    guests: 18,
    bedrooms: 9,
    beds: 18,
    bathrooms: 8,
    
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
    
    highlights: [
      "Vue panoramique sur les sommets de la Vanoise",
      "Sauna privatif et cave à vin aménagée",
      "À 5 minutes du domaine skiable Paradiski",
      "Jardin avec terrasse et salon de jardin",
      "Parking privé pour 2 véhicules",
      "Architecture savoyarde authentique entièrement rénovée"
    ],
    
    longDescription: [
      "Une TOUTE NOUVELLE ferme savoyarde magnifiquement convertie avec piscine privée, hammam et jacuzzi en contrebas. De superbes espaces de vie et 8 chambres avec des suites de luxe en font une expérience de vacances très spéciale.", 
      "Champagny L'Haut est un village agricole pittoresque à seulement 6 minutes du ski alpin à Champagny en Vanoise, La Plagne. C'est magique de pouvoir voir Bouquetin et Chamois cueillir dans la neige à l'extérieur du chalet. Vous pouvez également prendre les sentiers de ski de fond depuis l'extérieur du chalet.",
      "La propriété fait face au sud-est, avec des vues fabuleuses depuis les espaces de vie et les 3 chambres avant avec balcons privés. Chacune des 7 chambres a sa propre belle salle d'eau ou salle de bain attenante, toutes avec WC privé.",
      "L'une des chambres doubles dispose d'une porte intérieure le reliant à une chambre superposée, ce qui en fait une salle familiale idéale. " ,
      "Il y a également un neuvième espace de couchage dans une petite pièce mansardée au-dessus du deuxième salon. Le chalet peut accueillir 14 adultes confortables, mais vous pouvez en tenir à un total de 18 si vous utilisez la chambre superposée et les chambres mansardées.",
      "Le chalet appartient à la même famille locale depuis plusieurs générations et a été soigneusement et magnifiquement rénové, en utilisant des matériaux locaux et des méthodes de construction traditionnelles.",
      "Le chalet est situé au village de Champagny Le Haut, un ancien village agricole qui semble s'être arrêté à temps. Il y a encore de petites familles qui produisent des fromages et des vaches locales dans des salons farmes ! ! Vous verrez souvent Bouquetin et Chamois devant le chalet alors que la vie sauvage descend des montagnes à la recherche de pâturages.",
      "La piste de fond passe très près du chalet, donc parfaite si vous aimez cette forme d'exercice et est à seulement 5 minutes en voiture des pistes alpines de Champagny, juste en bas de la vallée, qui vous relie au vaste domaine skiable de La Plagne et Paradiski."
    ],
    
    amenities: [
      { icon: Wifi, label: "Wi-Fi haut débit fibre", category: "essential" },
      { icon: ChefHat, label: "Cuisine entièrement équipée", category: "essential" },
      { icon: Car, label: "Parking privé (2 places)", category: "essential" },
      { icon: Snowflake, label: "Chauffage central au sol", category: "essential" },
      { icon: Coffee, label: "Machine à café Nespresso", category: "essential" },
      { icon: UtensilsCrossed, label: "Lave-vaisselle", category: "essential" },
      { icon: Waves, label: "Sauna privatif", category: "comfort" },
      { icon: Flame, label: "Cheminée à bois", category: "comfort" },
      { icon: Wine, label: "Cave à vin aménagée", category: "comfort" },
      { icon: Armchair, label: "Salon avec coin lecture", category: "comfort" },
      { icon: Wind, label: "Sèche-linge", category: "comfort" },
      { icon: Mountain, label: "Vue montagne panoramique", category: "outdoor" },
      { icon: TreePine, label: "Jardin privatif avec terrasse", category: "outdoor" },
      { icon: Eye, label: "Balcons avec vue dégagée", category: "outdoor" },
      { icon: Tv, label: "TV écran plat et Netflix", category: "entertainment" },
    ],
    
    houseRules: [
      "Arrivée : 16h00 - 20h00",
      "Départ : avant 10h00",
      "Non-fumeur à l'intérieur",
      "Animaux non acceptés",
      "Respecter le voisinage après 22h"
    ]
  },
  
  "chalet-camillou": {
    id: "chalet-camillou",
    name: "Chalet Camillou",
    location: "Champagny-en-Vanoise",
    locationDetail: "Savoie, Alpes françaises",
    tagline: "Élégance alpine et quiétude absolue face aux sommets",
    
    shortDescription:
      "Refuge alpin de 160m² au design épuré et chaleureux. Un écrin de tranquillité avec vue exceptionnelle sur les montagnes.",
    
    surface: 300,
    guests: 18,
    bedrooms: 8,
    beds: 19,
    bathrooms: 7.5,
    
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
    
    highlights: [
      "Vue panoramique exceptionnelle sur la Vanoise",
      "Terrasse plein sud avec salon de jardin",
      "Salon cathédrale avec hauteur sous plafond",
      "Proximité immédiate des sentiers de randonnée",
      "Accès rapide au domaine Paradiski",
      "Design alpin contemporain et épuré"
    ],
    
    longDescription: [
      "Le Chalet Camillou incarne l'élégance discrète d'un refuge de montagne contemporain. Perché sur les hauteurs de Champagny-en-Vanoise, ce chalet de 160m² bénéficie d'une vue panoramique à couper le souffle sur la chaîne de la Vanoise et les vallées environnantes.",
      "Dès l'entrée, l'atmosphère chaleureuse vous enveloppe : boiseries claires, pierre naturelle et mobilier design composent un intérieur où modernité et tradition s'harmonisent parfaitement. Le vaste salon cathédrale baigné de lumière naturelle s'ouvre sur une terrasse exposée plein sud, véritable prolongement de l'espace de vie.",
      "Les trois chambres ont été aménagées comme de véritables cocons, chacune avec sa propre identité et son confort optimal. Literie premium, rangements astucieux et décoration raffinée font de chaque pièce un lieu de repos idéal. Les salles de bain modernes complètent harmonieusement l'ensemble.",
      "La cuisine ouverte, entièrement équipée d'électroménager haut de gamme, invite à partager des moments conviviaux autour de la grande table en bois massif. Le coin repas bénéficie lui aussi de la vue imprenable, transformant chaque repas en un moment privilégié.",
      "Idéalement situé à quelques minutes en voiture du domaine skiable de La Plagne et Paradiski, le Chalet Camillou séduit autant les amateurs de sports d'hiver que les randonneurs estivaux. Le village authentique de Champagny offre commerces, restaurants typiques et l'accès direct au Parc National de la Vanoise pour des excursions inoubliables."
    ],
    
    amenities: [
      { icon: Wifi, label: "Wi-Fi haut débit", category: "essential" },
      { icon: ChefHat, label: "Cuisine équipée avec îlot central", category: "essential" },
      { icon: Car, label: "Parking privé", category: "essential" },
      { icon: Snowflake, label: "Chauffage central", category: "essential" },
      { icon: Coffee, label: "Machine à café", category: "essential" },
      { icon: Flame, label: "Poêle à granulés", category: "comfort" },
      { icon: Armchair, label: "Salon cathédrale lumineux", category: "comfort" },
      { icon: Wind, label: "Lave-linge", category: "comfort" },
      { icon: Mountain, label: "Vue panoramique 180°", category: "outdoor" },
      { icon: TreePine, label: "Grande terrasse plein sud", category: "outdoor" },
      { icon: Eye, label: "Orientation optimale sud/ouest", category: "outdoor" },
      { icon: Tv, label: "Smart TV", category: "entertainment" },
    ],
    
    houseRules: [
      "Arrivée : 16h00 - 20h00",
      "Départ : avant 10h00",
      "Non-fumeur",
      "Animaux non acceptés",
      "Calme et tranquillité du voisinage appréciés"
    ]
  }
}

export default async function ChaletDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const chalet = chaletsData[id as keyof typeof chaletsData]

  if (!chalet) {
    notFound()
  }

  // Organiser les équipements par catégorie
  const amenitiesByCategory = {
    essential: chalet.amenities.filter((a: any) => a.category === "essential"),
    comfort: chalet.amenities.filter((a: any) => a.category === "comfort"),
    outdoor: chalet.amenities.filter((a: any) => a.category === "outdoor"),
    entertainment: chalet.amenities.filter((a: any) => a.category === "entertainment"),
  }

  const categoryLabels = {
    essential: "Équipements essentiels",
    comfort: "Confort & bien-être",
    outdoor: "Espaces extérieurs",
    entertainment: "Divertissement"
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
            
            {/* Header avec localisation */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-muted-foreground mb-3">
                <MapPin size={16} />
                <span className="text-sm">{chalet.location} · {chalet.locationDetail}</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-foreground text-balance">
                {chalet.name}
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                {chalet.tagline}
              </p>
            </div>

            {/* Key Information */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 py-8 border-y border-border">
              <div className="flex flex-col items-center text-center gap-2">
                <Users className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.guests}</p>
                <p className="text-sm text-muted-foreground">Voyageurs</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Home className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.bedrooms}</p>
                <p className="text-sm text-muted-foreground">Chambres</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Bed className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.beds}</p>
                <p className="text-sm text-muted-foreground">Lits</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Bath className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.bathrooms}</p>
                <p className="text-sm text-muted-foreground">Salles de bain</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Home className="text-accent" size={24} />
                <p className="text-2xl font-serif text-foreground">{chalet.surface}m²</p>
                <p className="text-sm text-muted-foreground">Surface</p>
              </div>
            </div>

            {/* Points forts */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground text-center">
                Ce qui rend ce lieu unique
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {chalet.highlights.map((highlight: string, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <Star className="text-accent flex-shrink-0 mt-1" size={18} />
                    <span className="text-foreground leading-relaxed">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground text-center">
                À propos de ce chalet
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                {chalet.longDescription.map((paragraph: string, index: number) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground text-center">Équipements</h2>
              
              <div className="space-y-8">
                {Object.entries(amenitiesByCategory).map(([category, items]) => {
                  if (items.length === 0) return null
                  return (
                    <div key={category}>
                      <h3 className="text-lg font-medium text-foreground mb-4">
                        {categoryLabels[category as keyof typeof categoryLabels]}
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {items.map((amenity: any, index: number) => {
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
                  )
                })}
              </div>
            </div>

            {/* Règles de la maison */}
            {chalet.houseRules && chalet.houseRules.length > 0 && (
              <div className="space-y-6">
                <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground text-center">
                  À savoir
                </h2>
                <div className="bg-muted/20 rounded-sm p-6">
                  <ul className="space-y-3">
                    {chalet.houseRules.map((rule: string, index: number) => (
                      <li key={index} className="text-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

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