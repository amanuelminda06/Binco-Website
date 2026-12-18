import Link from "next/link";
import { notFound } from "next/navigation";
import { newsPosts } from "@/lib/data";

export function generateStaticParams() {
  return newsPosts.map((p) => ({ slug: p.slug }));
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const post = newsPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <main>
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-4 sm:px-gutter-xl py-10 md:py-16">
          <Link href="/news" className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-light-secondary mb-8">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            <span>Back to newsroom</span>
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-label text-label-md text-bright-green uppercase">{post.category}</span>
            <span className="font-label text-label-md text-light-on-surface-variant">{post.date}</span>
          </div>
          <h1 className="font-display text-[36px] leading-[42px] md:text-display-lg text-deep-green text-balance">{post.title}</h1>
          <p className="mt-6 font-body text-body-lg text-light-on-surface-variant max-w-prose">{post.excerpt}</p>
        </div>
      </section>
      <section className="bg-light-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-gutter-xl py-10 md:py-14">
          <div className="rounded-lg overflow-hidden aspect-[16/9] bg-light-surface-container-low mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col gap-5 max-w-prose">
            {post.content.map((para, i) => (
              <p key={i} className="font-body text-body-lg text-light-on-surface leading-relaxed">{para}</p>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
