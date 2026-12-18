import PageHero from "@/components/PageHero";
import OrderPageClient from "@/components/OrderPageClient";

const hero = {
  eyebrow: "Order",
  title: "Order your favorites",
  body: "Stock your outlet with Ethiopia's favorite brands. Choose your products, set quantities, and place your order in minutes.",
  image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=1200&q=80",
};

export default function OrderPage() {
  return (
    <main>
      <PageHero {...hero} />
      <OrderPageClient />
    </main>
  );
}
