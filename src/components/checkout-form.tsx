"use client";

import { useState, Suspense } from 'react';
import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { products } from '@/data/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { CreditCard, Landmark, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

function CheckoutFormContent() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId');
  const product = products.find(p => p.id === productId);

  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [randomOrder, setRandomOrder] = useState('');
  const { toast } = useToast();

  React.useEffect(() => {
    setRandomOrder(String(Math.floor(10000 + Math.random() * 90000)))
  }, []);

  const handleConfirmPurchase = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate payment processing
    setIsProcessing(false);
    setIsConfirmed(true);
    toast({
      title: "¡Compra Confirmada!",
      description: `Gracias por comprar ${product?.name || 'nuestro producto'}.`,
    });
  };

  if (!product) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Producto no encontrado</h2>
        <p className="mt-2 text-muted-foreground">Por favor, vuelve a la tienda y selecciona un producto.</p>
        <Button asChild className="mt-4">
          <a href="/store">Volver a la Tienda</a>
        </Button>
      </div>
    );
  }
  
  if (isConfirmed) {
      return (
          <Card className="w-full max-w-md">
              <CardHeader>
                  <CardTitle className="text-2xl text-center">¡Gracias por tu compra!</CardTitle>
                  <CardDescription className="text-center">
                    Tu pedido ha sido confirmado. Recibirás un correo electrónico con los detalles pronto.
                  </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                 <Button asChild>
                    <a href="/store">Seguir Comprando</a>
                </Button>
              </CardContent>
          </Card>
      )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-5xl">
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Resumen del Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="relative w-24 h-24 rounded-md overflow-hidden flex-shrink-0">
                           <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
                        </div>
                        <div>
                            <h3 className="font-semibold">{product.name}</h3>
                            <p className="text-muted-foreground">1 unidad</p>
                        </div>
                        <p className="ml-auto font-semibold">${product.price.toFixed(2)}</p>
                    </div>
                    <div className="border-t pt-4 space-y-2">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${product.price.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Envío</span>
                            <span>$5.00</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                            <span>Total</span>
                            <span>${(product.price + 5).toFixed(2)}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Método de Pago</CardTitle>
                    <CardDescription>Elige cómo quieres pagar.</CardDescription>
                </CardHeader>
                <CardContent>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-2 gap-4">
                        <div>
                            <RadioGroupItem value="credit-card" id="credit-card" className="peer sr-only" />
                            <Label htmlFor="credit-card" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer h-full">
                                <CreditCard className="mb-3 h-6 w-6" />
                                Tarjeta
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="wire-transfer" id="wire-transfer" className="peer sr-only" />
                            <Label htmlFor="wire-transfer" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer h-full">
                                <Landmark className="mb-3 h-6 w-6" />
                                Transferencia
                            </Label>
                        </div>
                    </RadioGroup>

                    {paymentMethod === 'credit-card' && (
                        <div className="mt-6 space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="card-number">Número de Tarjeta</Label>
                                <Input id="card-number" placeholder="0000 0000 0000 0000" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="expiry">Vencimiento</Label>
                                    <Input id="expiry" placeholder="MM/AA" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="cvc">CVC</Label>
                                    <Input id="cvc" placeholder="123" />
                                </div>
                            </div>
                        </div>
                    )}
                    {paymentMethod === 'wire-transfer' && (
                        <div className="mt-6 text-sm text-muted-foreground p-4 bg-muted/50 rounded-md">
                            <h4 className="font-semibold text-foreground">Instrucciones para Transferencia</h4>
                            <p className="mt-2">Por favor, transfiere el importe total a la siguiente cuenta bancaria:</p>
                            <ul className="mt-2 space-y-1">
                                <li><strong>Banco:</strong> Banco Ficticio S.A.</li>
                                <li><strong>IBAN:</strong> ES00 1234 5678 9012 3456 7890</li>
                                <li><strong>Concepto:</strong> Pedido #{randomOrder}</li>
                            </ul>
                            <p className="mt-2">Tu pedido será procesado una vez recibamos la confirmación del pago.</p>
                        </div>
                    )}
                    <Button onClick={handleConfirmPurchase} disabled={isProcessing} className="w-full mt-6">
                        {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Confirmar Compra
                    </Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}

export function CheckoutForm() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
            <CheckoutFormContent />
        </Suspense>
    )
}
