import PageHero from "@/components/PageHero";
import StackedCards from "@/components/StackedCards";
import { bincoCaresPage } from "@/lib/data";

export default function BincoCaresPage() {
  return (
    <main>
      <PageHero {...bincoCaresPage} />
      <StackedCards cards={bincoCaresPage.cards} />
    </main>
  );
}
