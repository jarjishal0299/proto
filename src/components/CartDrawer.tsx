"use client";

import React from "react";
import { Plus, Minus, Trash2, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";

export const CartDrawer = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const handleWhatsAppCheckout = () => {
    const phoneNumber = "+1234567890"; // Replace with real restaurant WhatsApp number
    const cartSummary = cart
      .map((item) => `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`)
      .join("%0A");
    
    const message = `*New Order from LocaOS*%0A%0A${cartSummary}%0A%0A*Total: $${totalPrice.toFixed(2)}*%0A%0APlease confirm my order.`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <SheetContent className="w-full sm:max-w-md flex flex-col h-full bg-background">
      <SheetHeader>
        <SheetTitle className="flex items-center space-x-2 text-2xl font-heading">
          <ShoppingCart className="h-6 w-6 text-primary" />
          <span>Your Cart</span>
        </SheetTitle>
        <SheetDescription>
          Review your items and proceed to checkout via WhatsApp.
        </SheetDescription>
      </SheetHeader>

      <div className="flex-1 overflow-y-auto py-6">
        {cart.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center space-y-4 opacity-60">
            <ShoppingCart className="h-16 w-16" />
            <p className="text-xl font-medium">Your cart is empty</p>
            <Button variant="outline" render={<a href="/menu">Go to Menu</a>} />
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 border-b pb-4">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between">
                    <h3 className="font-semibold text-foreground line-clamp-1">{item.name}</h3>
                    <p className="font-medium text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center border rounded-md">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-none"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-none"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="border-t pt-6 space-y-4 bg-background">
          <div className="flex items-center justify-between text-lg font-bold">
            <span>Subtotal</span>
            <span className="text-primary">${totalPrice.toFixed(2)}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Tax and delivery fees are calculated at checkout.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" onClick={clearCart}>
              Clear All
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handleWhatsAppCheckout}>
              Checkout (WhatsApp)
            </Button>
          </div>
        </div>
      )}
    </SheetContent>
  );
};
