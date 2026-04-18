"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DishCard } from "@/components/DishCard";
import { getMenuItems } from "@/services/mockApi";
import { MenuItem } from "@/lib/data";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Utensils } from "lucide-react";

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      const data = await getMenuItems();
      setItems(data);
      setLoading(false);
    };
    fetchItems();
  }, []);

  const categories = ["All", "Veg", "Non-Veg", "Drinks"];
  
  const filteredItems = activeCategory === "All" 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Header Section */}
      <section className="bg-primary/5 py-20">
        <div className="container mx-auto px-4 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-1 rounded-full text-primary font-semibold text-sm uppercase tracking-wider"
          >
            <Utensils className="h-4 w-4" />
            <span>Exquisite Selection</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-6xl font-bold text-foreground"
          >
            Our <span className="text-primary italic">Signature</span> Menu
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            From farm-to-table freshness to artisanal craftsmanship, 
            explore our wide range of gourmet dishes and refreshing beverages.
          </motion.p>
        </div>
      </section>

      {/* Menu Grid Section */}
      <section className="py-16 flex-1">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="All" className="w-full" onValueChange={setActiveCategory}>
            <div className="flex justify-center mb-12">
              <TabsList className="bg-muted p-1 rounded-full h-14 w-full max-w-2xl border">
                {categories.map((category) => (
                  <TabsTrigger 
                    key={category} 
                    value={category}
                    className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-base transition-all"
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20 space-y-4"
                >
                  <Loader2 className="h-12 w-12 text-primary animate-spin" />
                  <p className="text-muted-foreground animate-pulse">Preparing the finest menu...</p>
                </motion.div>
              ) : (
                <motion.div
                  key="content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredItems.map((item) => (
                      <DishCard key={item.id} item={item} />
                    ))}
                  </div>
                  
                  {filteredItems.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                      No items found in this category.
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </Tabs>
        </div>
      </section>

      <Footer />
    </main>
  );
}
