import type { Product, TeamMember } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        return {
            imageUrl: 'https://placehold.co/600x400',
            imageHint: 'placeholder'
        }
    }
    return {
        imageUrl: image.imageUrl,
        imageHint: image.imageHint,
    }
}

export const products: Product[] = [
  {
    id: '1',
    name: 'T-Shirt Moderna',
    description: 'Una camiseta elegante y moderna, perfecta para cualquier ocasión. Hecha con 100% algodón orgánico.',
    price: 29.99,
    imageUrl: getImage('product-1').imageUrl,
    imageHint: getImage('product-1').imageHint,
  },
  {
    id: '2',
    name: 'Zapatillas Cómodas',
    description: 'Zapatillas duraderas y cómodas, diseñadas para el uso diario. Soporte y estilo en uno.',
    price: 79.99,
    imageUrl: getImage('product-2').imageUrl,
    imageHint: getImage('product-2').imageHint,
  },
  {
    id: '3',
    name: 'Mochila de Cuero',
    description: 'Una mochila de cuero elegante con múltiples compartimentos. Ideal para el trabajo o viajes.',
    price: 129.99,
    imageUrl: getImage('product-3').imageUrl,
    imageHint: getImage('product-3').imageHint,
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Ana García',
    role: 'CEO & Founder',
    imageUrl: getImage('team-1').imageUrl,
    imageHint: getImage('team-1').imageHint,
  },
  {
    name: 'Luis Hernandez',
    role: 'Lead Designer',
    imageUrl: getImage('team-2').imageUrl,
    imageHint: getImage('team-2').imageHint,
  },
  {
    name: 'Carla Rossi',
    role: 'Marketing Director',
    imageUrl: getImage('team-3').imageUrl,
    imageHint: getImage('team-3').imageHint,
  },
];
