import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { teamMembers } from "@/data/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-home');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="relative z-10 flex h-full flex-col items-center justify-center bg-black/50 text-center p-4">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Estilo y Confort en un solo lugar
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Descubre nuestra colección de productos esenciales diseñados para tu vida diaria.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/store">Compra ahora</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
              <a href="/dofa_matriz.pdf" target="_blank" rel="noopener noreferrer">
                Análisis DOFA <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Business Description */}
      <section className="py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Nuestro Compromiso</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            En E-Commerce Essentials, nos dedicamos a ofrecer productos de alta calidad que combinan funcionalidad, estilo y sostenibilidad. Creemos en la moda consciente y en un servicio al cliente excepcional.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Conoce a Nuestro Equipo</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
              El motor detrás de nuestra visión.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {teamMembers.map((member) => (
              <Card key={member.name} className="overflow-hidden text-center transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
                <CardHeader className="p-0">
                   <div className="aspect-square relative w-full">
                    <Image
                      src={member.imageUrl}
                      alt={`Portrait of ${member.name}`}
                      data-ai-hint={member.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <p className="mt-1 text-primary font-medium">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
