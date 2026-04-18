import React from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ReviewCardProps {
  name: string;
  comment: string;
  rating: number;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ name, comment, rating }) => {
  return (
    <Card className="bg-card border-none shadow-sm hover:shadow-md transition-shadow h-full">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < rating ? "text-primary fill-primary" : "text-muted border-muted"
              }`}
            />
          ))}
        </div>
        <p className="text-muted-foreground italic mb-6 flex-1">"{comment}"</p>
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            {name.charAt(0)}
          </div>
          <span className="font-heading font-semibold text-foreground">{name}</span>
        </div>
      </CardContent>
    </Card>
  );
};
