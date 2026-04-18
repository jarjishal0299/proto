"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar as CalendarIcon, Clock, Users, Send, Phone as PhoneIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { submitBooking } from "@/services/mockApi";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  date: z.string().min(1, { message: "Please select a date." }),
  time: z.string().min(1, { message: "Please select a time." }),
  guests: z.string().min(1, { message: "Please select number of guests." }),
});

type FormValues = z.infer<typeof formSchema>;

export const BookingForm = () => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
    },
  });

  const guestsValue = watch("guests");
  const timeValue = watch("time");

  // Celebration effect
  useEffect(() => {
    if (isSuccess) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isSuccess]);

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      const response = await submitBooking({
        ...values,
        guests: parseInt(values.guests),
      });
      if (response.success) {
        setIsSuccess(true);
        reset();
      }
    } catch (error) {
      console.error("Booking error", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-primary/5 border border-primary/20 rounded-xl p-8 text-center space-y-4"
      >
        <div className="mx-auto bg-primary w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
          <Send className="text-primary-foreground h-8 w-8" />
        </div>
        <h2 className="text-3xl font-heading text-foreground font-bold">Table Reserved!</h2>
        <p className="text-muted-foreground text-lg">
          We can't wait to host you, {watch("name").split(" ")[0]}! Your reservation at LocaOS is confirmed.
        </p>
        <div className="pt-4">
          <Button onClick={() => setIsSuccess(false)} variant="outline" className="rounded-full px-8">
            Make Another Booking
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-card p-8 rounded-xl shadow-lg border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name Field */}
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" placeholder="John Doe" {...register("name")} className="bg-background focus:ring-primary/20" />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" placeholder="john@example.com" {...register("email")} className="bg-background focus:ring-primary/20" />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>

        {/* Phone Field */}
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <div className="relative">
            <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="phone" type="tel" placeholder="+1 (234) 567-890" {...register("phone")} className="pl-10 bg-background focus:ring-primary/20" />
          </div>
          {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
        </div>

        {/* Date Field */}
        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="date" type="date" {...register("date")} className="pl-10 bg-background focus:ring-primary/20" />
          </div>
          {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
        </div>

        {/* Time Field */}
        <div className="space-y-2">
          <Label htmlFor="time">Time</Label>
          <Select onValueChange={(value) => setValue("time", value)} value={timeValue}>
            <SelectTrigger className="bg-background pl-10 relative focus:ring-primary/20">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent>
              {["12:00 PM", "1:00 PM", "2:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"].map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.time && <p className="text-sm text-destructive">{errors.time.message}</p>}
        </div>

        {/* Guests Field */}
        <div className="space-y-2">
          <Label htmlFor="guests">Number of Guests</Label>
          <Select onValueChange={(value) => setValue("guests", value)} value={guestsValue}>
            <SelectTrigger className="bg-background pl-10 relative focus:ring-primary/20">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <SelectValue placeholder="Guests" />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                <SelectItem key={n} value={n.toString()}>{n} {n === 1 ? 'Guest' : 'Guests'}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.guests && <p className="text-sm text-destructive">{errors.guests.message}</p>}
        </div>

        <div className="flex items-end">
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-10 rounded-full font-bold shadow-md transition-all hover:scale-[1.02]" disabled={isSubmitting}>
            {isSubmitting ? "Processing..." : "Reserve My Table"}
          </Button>
        </div>
      </div>
    </form>
  );
};
