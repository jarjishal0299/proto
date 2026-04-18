import React from "react";
import Link from "next/link";
import { Link2, MapPin, Phone, Mail, Clock } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-background/10 pb-12 mb-8">
        {/* Logo & About */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-heading text-3xl font-bold tracking-tight text-primary">
              LOCA<span className="text-background">OS</span>
            </span>
          </Link>
          <p className="text-background/70 leading-relaxed text-sm">
            Experience culinary excellence where tradition meets modern innovation. 
            LocaOS brings you the finest ingredients and a passion for exceptional dining.
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="hover:text-primary transition-colors bg-background/5 p-2 rounded-full">
              <Link2 className="h-5 w-5" />
            </Link>
            <Link href="#" className="hover:text-primary transition-colors bg-background/5 p-2 rounded-full">
              <Link2 className="h-5 w-5" />
            </Link>
            <Link href="#" className="hover:text-primary transition-colors bg-background/5 p-2 rounded-full">
              <Link2 className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-primary">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link href="/menu" className="hover:text-primary transition-colors text-sm text-background/80">Menu</Link></li>
            <li><Link href="#booking" className="hover:text-primary transition-colors text-sm text-background/80">Book a Table</Link></li>
            <li><Link href="#contact" className="hover:text-primary transition-colors text-sm text-background/80">Contact Us</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors text-sm text-background/80">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6" id="contact">
          <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-primary">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3 text-sm text-background/80">
              <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
              <span>123 Gourmet Avenue, Food City, FC 45678</span>
            </li>
            <li className="flex items-center space-x-3 text-sm text-background/80">
              <Phone className="h-5 w-5 text-primary flex-shrink-0" />
              <span>+1 (234) 567-890</span>
            </li>
            <li className="flex items-center space-x-3 text-sm text-background/80">
              <Mail className="h-5 w-5 text-primary flex-shrink-0" />
              <span>hello@locaos.com</span>
            </li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div className="space-y-6">
          <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-primary">Opening Hours</h3>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3 text-sm text-background/80">
              <Clock className="h-5 w-5 text-primary flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-semibold text-background">Monday - Friday</span>
                <span className="text-xs">11:00 AM - 10:00 PM</span>
              </div>
            </li>
            <li className="flex items-center space-x-3 text-sm text-background/80">
              <Clock className="h-5 w-5 text-primary flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-semibold text-background">Saturday - Sunday</span>
                <span className="text-xs">10:00 AM - 11:30 PM</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 text-center text-sm text-background/40">
        <p>&copy; {new Date().getFullYear()} LocaOS Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
};
