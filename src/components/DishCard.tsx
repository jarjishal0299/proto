"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Info, Check } from "lucide-react";
import { MenuItem } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

interface DishCardProps {
  item: MenuItem;
}

export const DishCard: React.FC<DishCardProps> = ({ item }) => {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(item);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow bg-card">
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute top-4 right-4 flex flex-col space-y-2">
            {item.isFeatured && (
              <Badge className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                Chef's Special
              </Badge>
            )}
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-foreground font-medium">
              {item.category}
            </Badge>
          </div>
        </div>
        <CardContent className="p-5">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-heading text-xl font-bold line-clamp-1 text-foreground">{item.name}</h3>
            <span className="text-primary font-bold text-lg">${item.price.toFixed(2)}</span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
            {item.description}
          </p>
        </CardContent>
        <CardFooter className="p-5 pt-0 flex space-x-2">
          <Button 
            className={`flex-1 font-semibold transition-all duration-300 ${
              isAdded 
                ? "bg-green-600 hover:bg-green-600 text-white" 
                : "bg-primary hover:bg-primary/90 text-primary-foreground"
            }`}
            onClick={handleAddToCart}
            disabled={isAdded}
          >
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="flex items-center"
                >
                  <Check className="mr-2 h-4 w-4" /> Added!
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="flex items-center"
                >
                  <Plus className="mr-2 h-4 w-4" /> Add to Cart
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
          <Button variant="outline" size="icon" className="border-primary/20 hover:bg-primary/10 hover:text-primary">
            <Info className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
