import type { Metadata } from "next";
import { canonical } from "@/config/site";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Trust } from "@/components/landing/trust";
import { Community } from "@/components/landing/community";
import { FAQ } from "@/components/landing/faq";
import { ProductFilm } from "@/components/landing/product-film";

export const metadata: Metadata = { alternates: canonical("/") };
export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <ProductFilm />
      <Trust />
      <Community />
      <FAQ />
    </>
  );
}
