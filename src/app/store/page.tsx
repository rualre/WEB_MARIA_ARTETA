import { products } from "@/data/data";
import { ProductCard } from "@/components/product-card";

export default function StorePage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Nuestra Tienda</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Explora nuestra selección de productos de alta calidad.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
