import type { Metadata } from "next";
import { canonical } from "@/config/site";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features } from "@/components/landing/features";
import { Community } from "@/components/landing/community";
import { FAQ } from "@/components/landing/faq";
import { ProductFilm } from "@/components/landing/product-film";

export const metadata: Metadata = {
  description:
    "Limbuzz helps you reach the people you trust when you need help. Alert your emergency contacts, share your location and make emergency calls, even without mobile data.",
  alternates: canonical("/"),
};
export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <ProductFilm />
      <Community />
      <FAQ />
    </>
  );
}
