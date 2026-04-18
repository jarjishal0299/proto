import { MenuItem, menuItems } from "@/lib/data";

export const getMenuItems = async (): Promise<MenuItem[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  return menuItems;
};

export interface BookingData {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
}

export const submitBooking = async (data: BookingData): Promise<{ success: boolean; message: string }> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1200));
  console.log("Booking submitted:", data);
  return { success: true, message: "Table booked successfully! We'll see you soon." };
};
