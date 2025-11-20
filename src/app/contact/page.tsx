import { Mail, Phone, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Ponte en Contacto</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          ¿Tienes alguna pregunta? Estamos aquí para ayudar.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold">Información de Contacto</h2>
            <p className="mt-2 text-muted-foreground">
              Rellena el formulario o contáctanos a través de estos canales.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Correo Electrónico</h3>
                <p className="text-muted-foreground">Envíanos un correo para cualquier consulta.</p>
                <a href="mailto:soporte@ecommerce.com" className="text-primary hover:underline">
                  soporte@ecommerce.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Teléfono</h3>
                <p className="text-muted-foreground">Llámanos durante el horario de oficina.</p>
                <a href="tel:+123456789" className="text-primary hover:underline">
                  +1 (234) 567-89
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Oficina</h3>
                <p className="text-muted-foreground">Calle Falsa 123, Springfield</p>
                <a href="#" className="text-primary hover:underline">
                  Ver en el mapa
                </a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
