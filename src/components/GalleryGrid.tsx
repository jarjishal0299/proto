import React from "react";
import Image from "next/image";

export const GalleryGrid = () => {
  const images = [
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop", title: "Ambiance" },
    { src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop", title: "Steak House" },
    { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop", title: "Signature Platter" },
    { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop", title: "Fine Dining" },
    { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop", title: "Fresh Pasta" },
    { src: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800&auto=format&fit=crop", title: "Seafood Special" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {images.map((img, index) => (
        <div key={index} className="relative group overflow-hidden rounded-xl aspect-square">
          <Image
            src={img.src}
            alt={img.title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white font-heading font-bold text-lg">{img.title}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
