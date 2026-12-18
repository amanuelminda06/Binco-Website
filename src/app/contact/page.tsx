import PageHero from "@/components/PageHero";
import StackedCards from "@/components/StackedCards";
import ContactForm from "@/components/ContactForm";
import { contactPage, site } from "@/lib/data";

export default function ContactPage() {
  return (
    <main>
      <PageHero {...contactPage} />
      <StackedCards cards={contactPage.cards} />

      <section className="bg-light-surface py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 flex flex-col gap-8">
            <div>
              <span className="font-label text-label-md text-bright-green uppercase tracking-wider">Contact details</span>
              <h2 className="mt-2 font-display text-display-lg-mobile md:text-[36px] md:leading-[42px] font-bold text-deep-green text-balance">Let&apos;s talk</h2>
              <p className="mt-4 font-body text-body-lg text-light-on-surface-variant max-w-prose">Reach out for distribution partnerships, brand inquiries, or general questions.</p>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-deep-green shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
                </div>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">Office</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{site.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-deep-green shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">call</span>
                </div>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">Phone</p>
                  <a href={site.phoneHref} className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">{site.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-deep-green shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">mail</span>
                </div>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">Email</p>
                  <a href={`mailto:${site.email}`} className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">{site.email}</a>
                </div>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low aspect-[4/3]">
              <iframe
                title="Binco office location"
                src="https://www.google.com/maps?q=Bole+Road+Addis+Ababa&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="mb-6">
              <span className="font-label text-label-md text-red-accent uppercase tracking-wider">Send a message</span>
              <h2 className="mt-2 font-display text-display-lg-mobile md:text-[36px] md:leading-[42px] font-bold text-deep-green">How can we help?</h2>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
