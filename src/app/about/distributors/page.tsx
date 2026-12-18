import PageHero from "@/components/PageHero";
import StackedCards from "@/components/StackedCards";
import ReachSection from "@/components/ReachSection";
import { distributorsPage } from "@/lib/data";

export default function DistributorsPage() {
  return (
    <main>
      <PageHero {...distributorsPage} />
      <StackedCards cards={distributorsPage.cards} />
      <ReachSection />
    </main>
  );
}
