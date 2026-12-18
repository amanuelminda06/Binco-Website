type Props = {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
};

export default function PageHero({ eyebrow, title, body, image }: Props) {
  return (
    <section className="bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter-xl items-end">
          <div className="md:col-span-5 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-red-accent uppercase tracking-wider">{eyebrow}</span>
            <h1 className="font-display text-[40px] leading-[44px] md:text-display-xl text-deep-green text-balance">{title}</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">{body}</p>
          </div>
          <div className="md:col-span-7">
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg bg-light-surface-container-low">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
