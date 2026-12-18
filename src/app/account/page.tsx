import PageHero from "@/components/PageHero";
import AccountPageClient from "@/components/AccountPageClient";

const hero = {
  eyebrow: "Account",
  title: "Your Binco account",
  body: "Manage your profile and view your orders in one place.",
  image: "https://lh3.googleusercontent.com/aida/ALJJyrCuDy2sF3Y8Z_T1QNv8Bob6H6C8ZQmGQOAWWNWokR-XxTEpHrxVpaV1-Tr3L48Io6uEBQkx_7i1KTKN8E_r54P3lyhQlAlx-_dd7Gl-S6Keg6w0etwX98tIxNvyYBBg-YBKi1jQlV_SmTTxZCmPHlqGsZIyZNPKz34FX-eqI_AMwvqqk0NA8CiisYofYEoIcUbCgSlrIRCBal0ZyibF6J2LyJTmdZrEfHxDyLPYl1TkITfKX4o",
};

export default function AccountPage() {
  return (
    <main>
      <PageHero {...hero} />
      <AccountPageClient />
    </main>
  );
}
