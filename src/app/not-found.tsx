import Link from "next/link";
export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="font-mono text-mono-md text-bright-green mb-3">404</p>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green">Page not found</h1>
        <p className="mt-4 font-body text-body-lg text-light-on-surface-variant">The page you’re looking for doesn’t exist.</p>
        <Link href="/" className="mt-8 inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full font-label text-label-lg">Go home</Link>
      </div>
    </main>
  );
}
