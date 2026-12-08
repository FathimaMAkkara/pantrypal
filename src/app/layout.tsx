import type { Metadata } from "next";
import "./globals.css";
import { PantryProvider } from "@/context/pantry-context";
export const metadata: Metadata = { title: "PantryPal — Waste less, eat well", description: "Keep track of groceries, save food from the bin, and find a good meal for tonight." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><PantryProvider>{children}</PantryProvider></body></html>; }
