import type { Metadata } from "next";
import { metaDescription, ogFor } from "@/lib/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { site } from "@/config/site";
import { Finishes, TestimonialsAndFaq } from "@/components/home/HomeSections";
import { BlogTeaser, BoxBuild, BoxRails, FactoryStory, FinalCta, HowItWorks, Industries, Products, ProblemStack, ServicesFold, Statement, WorkWall } from "@/components/home/HomeStory";
import { TrustedBy } from "@/components/home/TrustedBy";

export const metadata: Metadata = {
  title: { absolute: "The World of Packaging | Custom Packaging Design and Boxes" },
  description: metaDescription(`Packaging designed and made under one roof, in our own factory: ${site.facts.yearsExperience}+ years of boxes, labels and pouches for food, cosmetic and supplement brands. Free quote.`),
  alternates: { canonical: "/" }, openGraph: ogFor("/"),
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Statement />
      <WorkWall />
      <TrustedBy />
      <Products />
      <ServicesFold />
      <BoxRails />
      <BoxBuild />
      <FactoryStory />
      <ProblemStack />
      <Finishes />
      <HowItWorks />
      <Industries />
      <BlogTeaser />
      <TestimonialsAndFaq />
      <FinalCta />
    </>
  );
}
