import { CheckoutForm } from '@/components/checkout-form';

export default function CheckoutPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="flex flex-col items-center">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Checkout</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Estás a un paso de completar tu pedido.
            </p>
        </div>
        <CheckoutForm />
      </div>
    </div>
  );
}
