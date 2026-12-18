import PageHero from "@/components/PageHero";
import StackedCards from "@/components/StackedCards";
import { whatWeDo } from "@/lib/data";

export default function WhatWeDoPage() {
  return (
    <main>
      <PageHero {...whatWeDo} />
      <StackedCards cards={whatWeDo.cards} />
    </main>
  );
}
