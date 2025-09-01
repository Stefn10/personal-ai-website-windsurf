import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";

// Using Plus Jakarta Sans as a modern alternative to Tomato Grotesk
// It has similar geometric qualities and great readability
export const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});
