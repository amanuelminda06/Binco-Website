import PageHero from "@/components/PageHero";
import AccountPageClient from "@/components/AccountPageClient";

const hero = {
  eyebrow: "Account",
  title: "Your Binco account",
  body: "Manage your profile and view your orders in one place.",
  image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
};

export default function AccountPage() {
  return (
    <main>
      <PageHero {...hero} />
      <AccountPageClient />
    </main>
  );
}
