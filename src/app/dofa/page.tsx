import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const dofaData = {
  fortalezas: [
    "Productos de alta calidad y diseño moderno.",
    "Enfoque en sostenibilidad y materiales orgánicos.",
    "Equipo fundador con experiencia en diseño y marketing.",
    "Marca con un fuerte compromiso con la moda consciente."
  ],
  oportunidades: [
    "Crecimiento del mercado de la moda sostenible.",
    "Expansión a nuevos mercados internacionales online.",
    "Colaboraciones con influencers y marcas afines.",
    "Aumento de la demanda de productos duraderos y de calidad."
  ],
  debilidades: [
    "Marca nueva con bajo reconocimiento en el mercado.",
    "Recursos limitados para marketing a gran escala.",
    "Dependencia de pocos proveedores para materiales clave.",
    "Catálogo de productos todavía pequeño."
  ],
  amenazas: [
    "Alta competencia en el sector del e-commerce de moda.",
    "Cambios rápidos en las tendencias de la moda.",
    "Aumento de los costos de las materias primas y el envío.",
    "Posibles crisis económicas que afecten el poder adquisitivo."
  ]
};

const DofaCard = ({ title, items, className }: { title: string, items: string[], className?: string }) => (
  <Card className={className}>
    <CardHeader>
      <CardTitle className="text-2xl text-center">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="space-y-3 list-disc pl-5">
        {items.map((item, index) => (
          <li key={index} className="text-muted-foreground">{item}</li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

export default function DofaPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Análisis DOFA</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Un análisis de nuestras Debilidades, Oportunidades, Fortalezas y Amenazas.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DofaCard title="Fortalezas" items={dofaData.fortalezas} className="bg-green-50 border-green-200" />
        <DofaCard title="Oportunidades" items={dofaData.oportunidades} className="bg-blue-50 border-blue-200" />
        <DofaCard title="Debilidades" items={dofaData.debilidades} className="bg-yellow-50 border-yellow-200" />
        <DofaCard title="Amenazas" items={dofaData.amenazas} className="bg-red-50 border-red-200" />
      </div>
    </div>
  );
}
