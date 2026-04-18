import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DishCard } from "@/components/DishCard";
import { ReviewCard } from "@/components/ReviewCard";
import { BookingForm } from "@/components/BookingForm";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Footer } from "@/components/Footer";
import { menuItems, reviews } from "@/lib/data";
import Link from "next/link";
import { ArrowRight, Star, Clock, ShieldCheck, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const featuredDishes = menuItems.filter((item) => item.isFeatured);

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Stats/Features Banner */}
      <section className="bg-primary py-12 text-primary-foreground overflow-hidden">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center gap-8 md:gap-0">
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-full"><Award className="h-8 w-8" /></div>
            <div>
              <p className="font-bold text-2xl">15+</p>
              <p className="text-sm opacity-80 uppercase tracking-wider font-semibold">Years Excellence</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-full"><Star className="h-8 w-8" /></div>
            <div>
              <p className="font-bold text-2xl">4.9/5</p>
              <p className="text-sm opacity-80 uppercase tracking-wider font-semibold">User Rating</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-full"><ShieldCheck className="h-8 w-8" /></div>
            <div>
              <p className="font-bold text-2xl">100%</p>
              <p className="text-sm opacity-80 uppercase tracking-wider font-semibold">Fresh Ingredients</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-full"><Clock className="h-8 w-8" /></div>
            <div>
              <p className="font-bold text-2xl">30m</p>
              <p className="text-sm opacity-80 uppercase tracking-wider font-semibold">Average Prep Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Our Specialties</h2>
              <h3 className="font-heading text-4xl md:text-5xl font-bold text-foreground">Featured <span className="text-primary italic">Signature</span> Dishes</h3>
              <p className="text-muted-foreground max-w-xl text-lg">
                Hand-picked by our Master Chef, these dishes represent the pinnacle of culinary art. 
                Each ingredient is sourced from local farms for peak freshness.
              </p>
            </div>
            <Button
              size="lg"
              variant="ghost"
              className="text-primary hover:text-primary hover:bg-primary/10 group"
              render={
                <Link href="/menu" className="flex items-center">
                  View Full Menu{" "}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              }
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section with Two-Column Image */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1920&auto=format&fit=crop" 
              alt="Restaurant Interior" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-xl border-l-4 border-primary shadow-xl">
              <p className="text-primary font-bold text-3xl mb-1">Authentic</p>
              <p className="text-foreground font-semibold">Mediterranean Cuisine</p>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Since 1998</h2>
            <h3 className="font-heading text-4xl md:text-5xl font-bold text-foreground">The Heart Of <span className="text-primary italic">Fine</span> Dining</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              At LocaOS, we believe that food is not just about sustenance, but about creating memories. 
              Our chefs combine traditional recipes with modern techniques to bring you a unique 
              gastronomic journey that delights all five senses.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h4 className="font-heading font-bold text-xl mb-2">Master Chefs</h4>
                <p className="text-muted-foreground text-sm">Our culinary team is led by Michelin-starred chefs with global experience.</p>
              </div>
              <div>
                <h4 className="font-heading font-bold text-xl mb-2">Private Dining</h4>
                <p className="text-muted-foreground text-sm">Exclusive spaces available for your special celebrations and corporate events.</p>
              </div>
            </div>
            <Button
              size="lg"
              className="bg-foreground hover:bg-foreground/90 text-background px-10 py-6 rounded-full"
              render={<Link href="#booking">Learn Our Story</Link>}
            />
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Testimonials</h2>
            <h3 className="font-heading text-4xl md:text-5xl font-bold text-foreground">What Our <span className="text-primary italic">Guests</span> Say</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <ReviewCard 
                key={review.id} 
                name={review.name} 
                comment={review.comment} 
                rating={review.rating} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Table Booking Section */}
      <section className="py-24 bg-primary/5" id="booking">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-stretch gap-0 rounded-3xl overflow-hidden shadow-2xl border">
          <div className="lg:w-2/5 relative min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1544145945-f904253d0c71?q=80&w=1920&auto=format&fit=crop" 
              alt="Dining Table" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]" />
            <div className="relative z-10 p-12 text-primary-foreground h-full flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-4xl font-bold mb-4">Book A Table</h3>
                <p className="text-lg opacity-90 leading-relaxed">
                  Join us for an unforgettable evening. We recommend booking in advance, 
                  especially for weekends and holiday seasons.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-2 rounded-lg"><Clock className="h-5 w-5" /></div>
                  <p className="font-semibold">Avg. Response Time: 15 mins</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-3/5 bg-background p-8 md:p-12">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Visual Journey</h2>
            <h3 className="font-heading text-4xl md:text-5xl font-bold text-foreground">Moments At <span className="text-primary italic">LocaOS</span></h3>
          </div>
          <GalleryGrid />
        </div>
      </section>

      {/* Footer Section */}
      <Footer />
    </main>
  );
}
