import PageHero from "@/components/PageHero";
import OrderPageClient from "@/components/OrderPageClient";

const hero = {
  eyebrow: "Order",
  title: "Order your favorites",
  body: "Stock your outlet with Ethiopia's favorite brands. Choose your products, set quantities, and place your order in minutes.",
  image: "https://lh3.googleusercontent.com/aida/ALJJyrCmMwzNvwtNwyaiL_Bblhr1RzJhU5TRHYl0hLIxO1dQii15PQiU2RM-bjRuiorKHMUzB-Ff6AX8kwdwzI61j7njwz0V_gWkimVrY8gkryHi01RImE7rSO2MV8Z4UsygFsMusDYrYwRwnpJPyl7ol0OkHiI-zlDUTNo5WpUFsnShSddAlmSVIcsHKz0CjPSLQbclF732Hn8lbIDTRsdPx5BOjxs3rlHKZWymYMSRMSZuYlOS3ss",
};

export default function OrderPage() {
  return (
    <main>
      <PageHero {...hero} />
      <OrderPageClient />
    </main>
  );
}
