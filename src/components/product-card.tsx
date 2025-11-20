import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 ease-in-out hover:shadow-xl">
      <CardHeader className="border-b p-0">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            data-ai-hint={product.imageHint}
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>
      <div className="flex flex-1 flex-col p-6">
        <CardContent className="flex-1 p-0">
          <CardTitle className="text-xl">{product.name}</CardTitle>
          <CardDescription className="mt-2 text-base">{product.description}</CardDescription>
        </CardContent>
        <CardFooter className="mt-4 flex items-center justify-between p-0 pt-4">
          <p className="text-2xl font-semibold">
            ${product.price.toFixed(2)}
          </p>
          <Button asChild>
            <Link href={{ pathname: '/checkout', query: { productId: product.id } }}>
              Compra ahora
            </Link>
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
}
